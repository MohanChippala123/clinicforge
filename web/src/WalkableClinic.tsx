import {CaseNotes} from './CaseNotes';
import {frameBudget} from './frameBudget';
import {ClinicMap, mapPath} from './ClinicMap';
import {clinicStats} from './clinicStats';
import {ClinicSettings, loadPreferences, storageKey, type Preferences} from './ClinicSettings';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { interiorProbes } from './interiorProbes';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const authoredClinicAsset = new URL('./assets/preclinic-authored.glb', import.meta.url).href;
const clinicAsset = new URL('./assets/clinic-interior.glb', import.meta.url).href;
const patientModels: Record<string,string> = {
  'Jordan Ellis': new URL('./assets/jordan-seated.glb', import.meta.url).href,
  'Sam Rivera': new URL('./assets/sam-seated.glb', import.meta.url).href,
  'Dev Shah': new URL('./assets/dev-seated.glb', import.meta.url).href,
};
const alexAsset = new URL('./assets/alex-seated.glb', import.meta.url).href;
const roomAsset = new URL('./assets/consultation-room.glb', import.meta.url).href;
import { refineFurniture } from './furnitureFinish';
import { applyHighMaterials } from './highMaterials';
import { clinicProps, consultationPlant } from './clinicProps';
import { enhancePatient, loadPatientShading, refinePatient, fitSeatedPose } from './patientFinish';
import { refineWindows } from './clinicWindows';
import { refineFinishes } from './clinicFinishes';
import { refineDetails, terminalDisplay } from './clinicDetails';
import { prepareClockGlass, loadRoomProbes, prepareClinicRendering, skipUnlitShading } from './clinicRendering';
import authoredLighting from './assets/preclinic-authored.json';
import { clinicFootprints } from './authoredClinicFootprints';
import { makeClinicArchitecture } from './clinicArchitecture';
import { makeConsultationSuite } from './consultationSuite';
import { makeServiceRooms } from './clinicEquipment';
import { detailTexture } from './clinicDetailTextures';
import { makeSeatedPatient } from './seatedPatient';
import { NoticeToast } from './interactionMotion';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clinicSurface } from './clinicSurfaces';
import { clinicRooms, type RoomId } from './roomCatalog';

type Destination = typeof clinicRooms[number];
const stations = [
  {id:'consult', x:-5, z:4.71, base:.795, front:-1, asset:'Consultation computer display', title:'Patient interview'},
  {id:'exam', x:5.64, z:1, base:.973, front:1, asset:'', title:'Examination'},
  {id:'lab', x:-5.12, z:-3.42, base:.795, front:1, asset:'Diagnostics computer display', title:'Tests and results'},
  {id:'plan', x:5.1, z:-3.49, base:.795, front:1, asset:'Planning computer display', title:'Assessment and plan'},
] as const;
const operatingRange = 2.85;


export default function WalkableClinic({ encounterId, asPatient=false, returnVisit=false, patient, onTask, onBack, onChart, chartOpen, toolOpen, guided, progress, children }: {
  encounterId: string;
  asPatient?:boolean;
  returnVisit?:boolean;
  patient: string;
  onTask: (room: RoomId) => void;
  onBack: () => void;
  onChart: () => void;
  chartOpen: boolean;
  toolOpen: boolean;
  guided: boolean;
  progress: {interview:boolean; exam:boolean; tests:boolean; plan:boolean};
  children: ReactNode;
}) {
  const statsPanel=useRef<HTMLDivElement>(null);
  const viewport=useRef<HTMLDivElement>(null);
  const shell=useRef<HTMLElement>(null);
  const [prefs,setPrefs]=useState(loadPreferences);
  const [graphicsTip,setGraphicsTip]=useState<string|null>(null);
  const dismissTip=useCallback(()=>setGraphicsTip(null),[]);
  const [saved,setSaved]=useState(true);
  const currentPrefs=useRef(prefs);
  const refreshView=useRef<(()=>void)|undefined>(undefined);
  const changePrefs=(next:Preferences)=>{
    currentPrefs.current=next;
    setPrefs(next);
    refreshView.current?.();
    try { localStorage.setItem(storageKey,JSON.stringify(next)); setSaved(true); }
    catch { setSaved(false); }
  };
  const routeArrow=useRef<HTMLSpanElement>(null);
  const routeGoal=useRef<RoomId | undefined>(undefined);
  const playerMarker=useRef<SVGGElement>(null);
  const mapRoute=useRef<SVGPolylineElement>(null);
  const [fullScreen, setFullScreen]=useState(false);
  const [expanded, setExpanded]=useState(false);
  const thumb=useRef<HTMLDivElement>(null);
  const stick=useRef({id:-1,x:0,y:0,cx:0,cy:0,radius:1});
  function releaseStick(event?:React.PointerEvent){
    const axis=stick.current;
    if(event && axis.id!==event.pointerId)return;
    axis.id=-1;axis.x=axis.y=0;
    thumb.current?.style.removeProperty('transform');
  }
  function moveStick(event:React.PointerEvent<HTMLDivElement>){
    const axis=stick.current;
    if(axis.id!==event.pointerId)return;
    const x=(event.clientX-axis.cx)/axis.radius, y=(event.clientY-axis.cy)/axis.radius;
    const distance=Math.hypot(x,y);
    const strength=Math.max(0,Math.min(1,(distance-.12)/.88));
    axis.x=x*strength/(distance||1);
    axis.y=y*strength/(distance||1);
    if(thumb.current)thumb.current.style.transform='translate('+axis.x*axis.radius+'px,'+axis.y*axis.radius+'px)';
  }
  function startStick(event:React.PointerEvent<HTMLDivElement>){
    if(stick.current.id!==-1||event.button!==0)return;
    const rect=event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(stick.current,{id:event.pointerId,cx:rect.left+rect.width/2,cy:rect.top+rect.height/2,radius:rect.width*.31});
    moveStick(event);
  }
  const travel=useRef<((room:RoomId)=>void) | null>(null);
  const keys=useRef(new Set<string>());
  const activate=useRef(onTask);
  const nearby=useRef<Destination | undefined>(undefined);
  const [target,setTarget]=useState<Destination>();
  const [location, setLocation] = useState<RoomId | 'corridor'>('corridor');
  const [failed,setFailed]=useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [activeMonitor, setActiveMonitor] = useState<Destination>();
  const terminalRef = useRef<HTMLDivElement>(null);
  const activeRoom = useRef<RoomId | undefined>(undefined);
  const focusGame = () => viewport.current?.querySelector('canvas')?.focus({preventScroll:true});

  async function toggleFullscreen() {
    if (expanded) { setExpanded(false); return; }
    if (document.fullscreenElement === shell.current) {
      await document.exitFullscreen();
      return;
    }
    try {
      if (!shell.current?.requestFullscreen) throw new Error('Fullscreen unavailable');
      await shell.current.requestFullscreen();
    } catch {
      setExpanded(true);
    }
    focusGame();
  }

  activate.current = room => {
    if(asPatient)return;
    activeRoom.current = room;
    setActiveMonitor(clinicRooms.find(item => item.id === room));
    onTask(room);
  };
  const returnToFloor = () => {
    onBack();
    requestAnimationFrame(focusGame);
  };
  const wasToolOpen = useRef(toolOpen);
  useEffect(()=>{
    const vv=window.visualViewport;
    if(!toolOpen||!vv)return;
    const fit=()=>{
      const host=terminalRef.current?.parentElement;
      host?.style.setProperty('--visible-height',vv.height+'px');
      host?.style.setProperty('--visible-top',vv.offsetTop+'px');
      host?.toggleAttribute('data-typing',vv.height<window.innerHeight*.78);
    };
    fit();
    vv.addEventListener('resize',fit);
    vv.addEventListener('scroll',fit);
    return ()=>{vv.removeEventListener('resize',fit);vv.removeEventListener('scroll',fit);};
  },[toolOpen]);
  useEffect(() => {
    if (toolOpen && !wasToolOpen.current) {
      keys.current.clear();releaseStick();
      terminalRef.current?.focus({preventScroll:true});
    }
    if (!toolOpen) activeRoom.current = undefined;
    wasToolOpen.current = toolOpen;
  }, [toolOpen]);

  useEffect(() => {
    const sync = () => setFullScreen(document.fullscreenElement === shell.current);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onEscape);
    };
  }, [expanded]);

  useEffect(() => {
    const host=viewport.current;
    if(!host || failed) return;
    const patientAsset=patientModels[patient] ?? alexAsset;
    let renderer: T.WebGLRenderer;
    try { renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:"high-performance"}); }
    catch { setFailed(true); return; }
    const canvas=renderer.domElement;
    canvas.tabIndex=0;
    canvas.setAttribute('aria-label','Walkable clinic. Use W A S D to move, arrow keys to look, and E to interact.');
    host.append(canvas);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    const windowDepth=new T.Uniform<T.DataTexture|null>(null);
    let depthRequest: AbortController | undefined;
    async function loadWindowDepth(signal: AbortSignal) {
      const response=await fetch(new URL('./assets/window-depth.bin.gz',import.meta.url),{signal});
      if (!response.ok || !response.body) return;
      const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
      const bytes=await new Response(stream).arrayBuffer();
      if (signal.aborted || bytes.byteLength!==512*512*4*2) return;
      const map=new T.DataTexture(new Uint16Array(bytes),512,512,T.RGBAFormat,T.HalfFloatType);
      map.needsUpdate=true;
      textures.push(map);
      windowDepth.value=map;
      needsDraw=true;
    }
    const detailedLight=new T.Uniform(currentPrefs.current.scale===125);
    const scene=new T.Scene();
    let highProps:T.Group | undefined;
    let prepareProps: ((group:T.Group) => void) | undefined;
    let plant:T.Group | undefined;
    scene.background=new T.Color(0xe3ebe6);
    let reflectionProbe: T.WebGLRenderTarget | undefined;
    let animatedRoots: T.Object3D[] = [];
    let cullRooms: ReturnType<typeof prepareClinicRendering> | undefined;
    const camera=new T.PerspectiveCamera(64,1,.07,55);
    const terminalCamera = new T.PerspectiveCamera(51,1,.035,15);
    camera.rotation.order='YXZ';
    if(asPatient)camera.position.set(-5.9,1.24,2.5);
    else camera.position.set(0,1.62,7);
    const ambient = new T.HemisphereLight(0xf3f8ff,0xb4a494,1.55);
    scene.add(ambient);
    const light=new T.DirectionalLight(0xfff1d8,2.1);
    light.position.set(4, 7, 4);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    Object.assign(light.shadow.camera, {left:-10,right:10,bottom:-10,top:10,far:23});
    light.shadow.normalBias = .035;
    light.shadow.bias = -.0002;
    scene.add(light);
    const walls: {x:number;z:number;w:number;d:number}[]=[];
    const textures: T.Texture[]=[];
    const palette=[0xc9d6c9,0xc8d9dd,0xcad3df,0xded0bb];
    const white=0xf5f0e7, dark=0x36515a, wood=0xb98d63;
    const shape=(geo:T.BufferGeometry,x:number,y:number,z:number,c:number) => {
      const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.83}));
      mesh.position.set(x,y,z);
      mesh.receiveShadow=true;
      scene.add(mesh);return mesh;
    };
    const detailMaps = {
      oak:detailTexture('oak'), fabric:detailTexture('fabric'),
      document:detailTexture('document'),
    };
    textures.push(...Object.values(detailMaps));
    const applySurface = (mesh: T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>, map: keyof typeof detailMaps) => {
      mesh.material.color.setHex(0xffffff);
      mesh.material.map=detailMaps[map];
      return mesh;
    };
    const box=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>shape(new T.BoxGeometry(w,h,d),x,y,z,c);
    const padded = (x:number,y:number,z:number,w:number,h:number,d:number,c:number) => {
      const mesh = shape(new RoundedBoxGeometry(w,h,d,3,Math.min(.12,h/3)),x,y,z,c);
      mesh.castShadow = true;
      return mesh;
    };
    const surface = (x:number,y:number,z:number,w:number,d:number,kind:'tile'|'vinyl'|'ceiling',ceiling=false) => {
      const map=clinicSurface(kind);
      textures.push(map);
      map.repeat.set(w/(kind==='ceiling'?1.1:.75),d/(kind==='ceiling'?1.1:.75));
      const floor = new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map,roughness:.78}));
      floor.position.set(x,y,z);
      floor.rotation.x=ceiling?Math.PI/2:-Math.PI/2;
      floor.receiveShadow=true;
      scene.add(floor);
    };
    const oval=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>{
      const mesh=shape(new T.SphereGeometry(1,16,12),x,y,z,c);mesh.scale.set(w,h,d);mesh.castShadow=true;return mesh;
    };
    const wall=(x:number,z:number,w:number,d:number,c=white)=>{
      box(x,1.5,z,w,3,d,c);walls.push({x,z,w,d});
    };
    const label=(text:string,x:number,y:number,z:number,rotation=0,keepWithBlender=true)=>{
      const surface=document.createElement('canvas');surface.width=768;surface.height=128;
      const ctx=surface.getContext('2d');
      if(!ctx) return;
      ctx.fillStyle='#203f43';ctx.fillRect(0,0,768,128);
      ctx.fillStyle='#fffdf2';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 51px system-ui';
      ctx.fillText(text,384,65,729);
      const texture=new T.CanvasTexture(surface);texture.colorSpace=T.SRGBColorSpace;textures.push(texture);
      const mesh=new T.Mesh(new T.PlaneGeometry(2.45,.41),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));
      mesh.position.set(x,y,z);mesh.rotation.y=rotation;scene.add(mesh);if(keepWithBlender)runtimeObjects.add(mesh);
    };
    const bench=(x:number,z:number,w:number,d:number,h:number,c:number)=>{
      const top=padded(x,h,z,w,.13,d,c);
      if(c===wood)applySurface(top,'oak');
      for(const a of [-1,1]) for(const b of [-1,1])box(x+a*(w/2-.13),h/2,z+b*(d/2-.13),.12,h,.12,dark);
      walls.push({x,z,w,d});
    };

    const runtimeObjects = new Set<T.Object3D>();
    const beforeArchitecture = new Set(scene.children);
    surface(0,-.006,0,15.15,16.2,'tile');
    surface(0,3.02,0,15.15,16.2,'ceiling',true);
    const fixture=(x:number,z:number,w:number,d:number)=>{
      box(x,2.96,z,w,.085,d,0xd5d9d8);
      const diffuser=box(x,2.906,z,w-.08,.011,d-.06,0xffffff);
      diffuser.material.emissive.setHex(0xf2f7ff);
      diffuser.material.emissiveIntensity=.7;
    };
    const corridorFills: T.PointLight[] = [];
    for(const z of [-6,-2,2,6]) {
      fixture(0,z,1.05,1.65);
      const bounce = new T.PointLight(0xf3f9ff, 3.8, 4.6, 2);
      bounce.position.set(0, 2.58, z);
      corridorFills.push(bounce);
      scene.add(bounce);
    }
    for(const x of [-4.6,4.6]) for(const z of [-3.8,3.8]) fixture(x,z,1.5,1.05);
    for(const x of [-1.54,1.54]) box(x,.003,0,.052,.004,15.8,0x5c837b);
    const trim=(x:number,z:number,w:number,d:number)=>box(x,.105,z,w,.205,d,0x9ca9a3);
    trim(0,-7.88,15,.06);
    trim(0,7.88,15,.06);
    trim(-7.42,0,.07,15.8);
    trim(7.42,0,.07,15.8);
    wall(-7.55,0,.2,16.2);wall(7.55,0,.2,16.2);
    wall(0,-8,15.1,.2);wall(0,8,15.1,.2);
    for(const sign of [-1,1]){
      const x=sign*1.65;
      for(const [z,d] of [[-6.08,3.84],[0,3.8],[6.08,3.84]]) {
        wall(x,z,.18,d);
        trim(x-sign*.11,z,.06,d);
        box(x-sign*.102,1.04,z,.045,.095,d-.12,0x9bada5);
      }
      wall(sign*4.58,0,5.78,.22);
      for(const z of [-3.05,3.05]){
        box(x,2.8,z,.21,.42,2.43,dark);
        for(const edge of [-1,1])box(x,1.4,z+edge*1.22,.25,2.8,.13,dark);
      }
    }
    label('OUTPATIENT CLINIC',0,2.31,-7.87,0,false);
    label('Diagnostics  /  Planning',0,1.79,-7.87,0,false);
    const planter = (x: number,z: number) => {
      const pot = shape(new T.CylinderGeometry(.22,.17,.32,18),x,.18,z,0xada293);
      pot.castShadow = true;
      const dirt = shape(new T.CircleGeometry(.193,18),x,.342,z,0x51453c);
      dirt.rotation.x=-Math.PI/2;
      for(let i=0;i<7;i++){
        const angle=i*2.4;
        const leaf=oval(x+Math.cos(angle)*.15,.46+i*.035,z+Math.sin(angle)*.14,.07,.24,.12,i%2?0x406b49:0x618153);
        leaf.rotation.z=Math.cos(angle)*.67;
        leaf.rotation.x=Math.sin(angle)*.47;
      }
      walls.push({x,z,w:.42,d:.42});
    };
    const shellColliderCount = walls.length;
    planter(1.27,-7.48);
    planter(-1.25,7.49);
    box(-1.48,1.38,5.65,.12,.23,.27,0xc4ced0);
    box(1.46,1.43,-5.58,.14,.45,.24,0xa44036);

    // Wall fixtures and door casings add depth without narrowing walkable paths.
    for(const sign of [-1,1])for(const z of [-3.05,3.05]){
      const x=sign*1.52;
      box(x,2.56,z,.052,.07,2.52,0xb6c4c2);
      for(const edge of [-1,1])box(x,1.34,z+edge*1.235,.05,2.65,.048,0xb6c4c2);
    }
    for(const z of [-6.8,6.75]){
      box(1.48,1.65,z,.085,.46,.64,0xdde5e3);
      box(1.42,1.65,z,.025,.38,.54,0x5c7a7d);
    }
    const cabinet=(x:number,z:number,w:number,d:number,front:1|-1,top=.9975)=>{
      box(x,.49,z,w,.87,d,0xd0d9d4);
      applySurface(box(x,top-.0325,z,w+.04,.065,d+.035,wood),'oak');
      const frontZ=z+front*(d/2+.014);
      for(const dx of [-w*.25,w*.25]){
        box(x+dx,.49,frontZ,w*.47,.76,.024,0xe2e8e4);
        const handle=padded(x+dx,.73,frontZ+front*.027,.135,.027,.035,0x73898b);
        handle.material.metalness=.45;
      }
      walls.push({x,z,w,d});
    };
    const bottle=(x:number,y:number,z:number,color:number)=>{
      shape(new T.CylinderGeometry(.054,.058,.17,16),x,y+.085,z,color);
      shape(new T.CylinderGeometry(.028,.034,.053,14),x,y+.191,z,0xdde9e5);
      box(x,y+.21,z+.027,.073,.025,.029,0xdde9e5);
    };

    let disposed = false;
    let blenderClinicLoaded = false;
    let fallbackExam: T.Object3D | undefined;
    const disposeMeshes = (root: T.Object3D) => {
      const geometries = new Set<T.BufferGeometry>();
      const materials = new Set<T.Material>();
      const maps = new Set<T.Texture>();
      root.traverse(object => {
        if (!(object instanceof T.Mesh)) return;
        geometries.add(object.geometry);
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
          materials.add(material);
          for (const value of Object.values(material)) if (value instanceof T.Texture) maps.add(value);
        }
      });
      geometries.forEach(geometry => geometry.dispose());
      maps.forEach(map => {
        if (!textures.includes(map)) map.dispose();
      });
      materials.forEach(material => material.dispose());
    };
    let importedPatient: T.Mesh | undefined;
    let patientMixer: T.AnimationMixer | undefined;
    let patientHead: T.Object3D | undefined;
    let patientTurn = 0;
    const headTurnAxis = new T.Vector3();
    const headParentRotation = new T.Quaternion();
    const headTurnRotation = new T.Quaternion();
    let seatedPatient: ReturnType<typeof makeSeatedPatient> | undefined;
    const roomFills = new Map<RoomId, T.PointLight>();
    let fallbackReadingLight: T.PointLight | undefined;
    stations.forEach(({id,x,z:stationZ,base,front},i)=>{
      const z = Math.sign(stationZ)*3.1;
      const room=clinicRooms.find(item=>item.id===id)!;
      const sign=Math.sign(x);
      surface(sign*4.6,.008,z,5.7,5.92,'vinyl');
      trim(sign*4.6,z > 0 ? .15 : -.15,5.72,.05);
      const panelX=sign*7.29;
      box(panelX,1.73,z+1.58,.045,1.04,1.75,0xd7dddc);
      box(panelX-sign*.031,1.73,z+1.58,.024,.91,1.62,id==='lab'?0xc4d4de:0xe5edf1);
      for(let slat=0;slat<6;slat++)box(panelX-sign*.046,1.38+slat*.135,z+1.58,.024,.025,1.6,0xc1c9c9);

      box(sign*7.39,1.5,z,.08,2.95,5.65,palette[i]);
      label(room.name,sign*1.46,2.8,z,-sign*Math.PI/2,false);
      label(room.name,sign*7.31,2.38,z,-sign*Math.PI/2,false);
      const roomLight = new T.PointLight(id==='consult'||id==='plan'?0xffebd1:0xe4f6ff,16,7,2);
      roomLight.position.set(sign*4.3,2.79,z-.45);
      roomFills.set(id,roomLight);
      scene.add(roomLight);
      if(id==='consult'){
        const px=-5.97,pz=z-.5;
        const seat = Math.PI / 3.3;
        bench(px,pz,1.05,1.05,.54,0x538d78);
        const back = padded(px-.36,.94,pz-.25,1,.83,.16,0x538d78);
        back.rotation.y=seat;
        applySurface(back,'fabric');
        seatedPatient = makeSeatedPatient();
        seatedPatient.figure.position.set(px,0,pz);
        seatedPatient.figure.rotation.y=seat;
        scene.add(seatedPatient.figure);runtimeObjects.add(seatedPatient.figure);
        const readingLamp = new T.PointLight(0xffe4c8,8,4,2);
        readingLamp.position.set(-4.85,2.35,pz+1);
        fallbackReadingLight = readingLamp;
        scene.add(readingLamp);
        // Individual curtain folds soften the window wall.
        for(let fold=0;fold<13;fold++){
          const curtain=oval(-7.12,1.65,z+1.01+fold*.11,.075,1.07,.085,fold%2 ? 0xa5ad98 : 0x929d87);
          curtain.castShadow=false;
        }

        bench(x,stationZ,1.55,.88,base-.065,wood);
        applySurface(box(x-.51,base+.009,stationZ-.22,.31,.018,.24,white),'document');
        cabinet(-6.55,z-1.84,1.08,.57,1);
        bottle(-6.8,1,z-1.83,0xa5c6bf);

      } else if(id==='exam'){
        cabinet(x,stationZ,1.02,.56,front,base);
        new GLTFLoader().load(roomAsset, gltf => {
          if (disposed) {
            gltf.scene.traverse(item => { if (item instanceof T.Mesh) item.geometry.dispose(); });
            return;
          }
          gltf.scene.position.set(4.58,0,z);
          gltf.scene.scale.setScalar(.8);
          gltf.scene.traverse(item => { if (item instanceof T.Mesh) { item.castShadow=true;item.receiveShadow=true; } });
          if (blenderClinicLoaded) { disposeMeshes(gltf.scene); return; }
          fallbackExam = gltf.scene;
          scene.add(gltf.scene);
          renderer.shadowMap.needsUpdate=true;
          needsDraw=true;
        }, undefined, () => console.warn('Blender room furnishings unavailable.'));
      } else {
        bench(x,stationZ,2.14,.89,base-.065,id==='lab'?white:wood);
        cabinet(sign*6.45,z-2.18,1.35,.6,1);
        const keyboard=padded(x,base+.015,stationZ+front*.29,.47,.03,.17,0x34434b);
        keyboard.material.roughness=.77;
        if(id==='lab'){
          bottle(-6.55,1,z-2.12,0xdfcf9d);
          const analyzerX=x-.70;
          const analyzer=padded(analyzerX,base+.21,stationZ-.05,.56,.42,.38,0xe4e8e4);
          analyzer.material.roughness=.42;
          box(analyzerX,base+.255,stationZ+.145,.36,.08,.016,0x51646b);
          box(analyzerX,base+.145,stationZ+.145,.28,.024,.019,0x6a8285);
          for(let tube=0;tube<5;tube++) {
            box(x+.44+tube*.11,base+.125,stationZ,.064,.25,.068,tube%2?0x9e657d:0x477d80);
          }
        } else {
          const paperX=x+.65;
          for(let sheet=0;sheet<3;sheet++){
            box(paperX,base+.012+sheet*.019,stationZ+.10,.40,.024,.29,sheet%2?white:0xc8a365);
          }
          applySurface(box(paperX,base+.051,stationZ+.10,.378,.004,.27,white),'document');
        }
      }
    });

    const originalArchitecture = scene.children.filter(object =>
      !beforeArchitecture.has(object) && !runtimeObjects.has(object) && !(object instanceof T.Light));
    const monitorScreens = new Map<T.Mesh, RoomId>();
    const monitorMaterials = {
      polymer: new T.MeshStandardMaterial({color:0x2b3234, roughness:.71}),
      bezel: new T.MeshStandardMaterial({color:0x141b1d, roughness:.44}),
      accent: new T.MeshStandardMaterial({color:0x505b5d, metalness:.48, roughness:.51}),
      recess: new T.MeshStandardMaterial({color:0x111718, roughness:.86}),
      indicator: new T.MeshBasicMaterial({color:0x94c8a5}),
    };
    for (const station of stations) {
      const display = new T.Group();
      display.position.set(station.x, station.base, station.z);
      display.rotation.y = station.front === 1 ? 0 : Math.PI;
      const enclosure = (width: number, height: number, depth: number, radius: number,
        x: number, y: number, z: number, material: T.Material) => {
        const piece = new T.Mesh(new RoundedBoxGeometry(width, height, depth, 2, radius), material);
        piece.position.set(x, y, z);
        piece.castShadow = true;
        piece.receiveShadow = true;
        display.add(piece);
        return piece;
      };
      // Edge shell, inset glass, shallow electronics hump and vent slots.
      enclosure(.591,.344,.046,.012,0,.344,0,monitorMaterials.polymer);
      enclosure(.580,.334,.010,.005,0,.344,.020,monitorMaterials.bezel);
      enclosure(.385,.224,.060,.024,0,.327,-.030,monitorMaterials.polymer);
      for (let i = 0; i < 9; i++) {
        enclosure(.020,.003,.002,.001,(i - 4) * .028,.402,-.061,monitorMaterials.recess);
      }
      enclosure(.105,.100,.018,.008,0,.305,-.061,monitorMaterials.accent);
      enclosure(.061,.263,.041,.010,0,.143,-.067,monitorMaterials.accent).rotation.x = .10;
      enclosure(.285,.017,.178,.008,0,.010,-.036,monitorMaterials.polymer);
      enclosure(.285,.004,.169,.002,0,.016,-.034,monitorMaterials.accent);
      enclosure(.035,.013,.004,.002,0,.195,-.062,monitorMaterials.recess);
      enclosure(.012,.004,.002,.001,.253,.186,.026,monitorMaterials.indicator);

      const screenCanvas = document.createElement('canvas');
      screenCanvas.width = 512;
      screenCanvas.height = 288;
      const context = screenCanvas.getContext('2d')!;
      context.fillStyle = '#132a27';
      context.fillRect(0,0,512,288);
      context.fillStyle = '#e0c481';
      context.fillRect(32,36,44,3);
      context.font = '600 19px monospace';
      context.fillText('PreClinic', 32, 75);
      context.fillStyle = '#f5f6ec';
      context.font = '600 34px system-ui';
      context.fillText(station.title, 32, 150);
      context.fillStyle = '#bdc9ba';
      context.font = '19px monospace';
      context.fillText('OPEN TERMINAL  →', 32, 226);
      const map = new T.CanvasTexture(screenCanvas);
      map.colorSpace = T.SRGBColorSpace;
      textures.push(map);
      const screen = new T.Mesh(new T.PlaneGeometry(.55,.30),
        new T.MeshBasicMaterial({map, toneMapped:false}));
      screen.position.set(0,.351,.026);
      display.add(screen);
      monitorScreens.set(screen, station.id);
      scene.add(display);
    }
    const loadDefaultClinic = () => new GLTFLoader().load(clinicAsset, ({scene: clinic}) => {
      if (disposed) { disposeMeshes(clinic); return; }
      blenderClinicLoaded = true;
      for (const object of originalArchitecture) object.visible = false;
      renderer.toneMappingExposure = 1.03;
      const probeGenerator = new T.PMREMGenerator(renderer);
      const probeRoom = new RoomEnvironment();
      reflectionProbe = probeGenerator.fromScene(probeRoom, .06, .1, 40, {size:64});
      probeRoom.dispose();
      probeGenerator.dispose();
      scene.environment = reflectionProbe.texture;
      scene.environmentIntensity = .48;
      ambient.color.setHex(0xeaf2ff);
      ambient.groundColor.setHex(0xb5a795);
      ambient.intensity = .47;
      // The detailed shell is lit by its fixtures and windows. A small
      // directional fill keeps faces legible on the shaded side.
      light.color.setHex(0xe4edff);
      light.intensity = .12;
      light.castShadow = false;
      fallbackReadingLight?.removeFromParent();
      for (const [index, fill] of corridorFills.entries()) {
        const side = index % 2 ? 1 : -1;
        fill.position.set(side*.76,2.28,-6+index*4);
        fill.color.setHex(0xffefdb);
        fill.intensity = 6.2;
        fill.distance = 3.35;
      }
      for (const [id, fill] of roomFills) {
        fill.color.setHex(id === 'consult' || id === 'plan' ? 0xfff3e1 : 0xf3f8ff);
        fill.intensity = id === 'consult' ? 6.5 : 12.5;
        fill.distance = 5.1;
      }
      if (fallbackExam) fallbackExam.visible = false;
      clinic.scale.z = -1;
      const findProp = (name: string) => clinic.getObjectByName(T.PropertyBinding.sanitizeNodeName(name));
      // Hide legacy plaques and the imported finishes at the west opening.
      clinic.traverse(object => {
        const name = object.name.replaceAll('_',' ');
        if (/^(Room number plaque|Plaque inset)/i.test(name)) object.visible = false;
        if (/^(Artwork frame|Artwork print|Artwork field|Window reveal|Window sill|Window mullion|Translucent glazing)/i.test(name) &&
            object.position.x < 0 && object.position.z < 0) object.visible = false;
      });
      const consultationReplacements = [
        'Outer wall', 'Consultation upholstery chair', 'Consultation steel writing desk',
        'Ceiling light housing.002', 'Diffuser.002', 'Ceiling light housing.003', 'Diffuser.003',
      ].map(findProp);
      for (const prop of consultationReplacements) if (prop) prop.visible = false;
      const consultDocuments = findProp('Consultation desk documents');
      // Clear the keyboard while keeping the entire stack inside the worktop.
      if (consultDocuments) consultDocuments.position.x += .20;
      const microscope = findProp('Diagnostics benchtop microscope');
      if (microscope) microscope.position.x += .25;
      for (const [name, x] of [['Desk leg.002', -6.02], ['Desk leg.003', -4.62]] as const) {
        const leg = findProp(name);
        if (leg) leg.position.x = x;
      }
      const rackParts = ['Tube rack', 'Specimen tube', 'Tube cap'];
      for (let i = 1; i <= 5; i++) {
        const suffix = '.' + String(i).padStart(3, '0');
        rackParts.push('Specimen tube' + suffix, 'Tube cap' + suffix);
      }
      for (const name of rackParts) {
        const prop = findProp(name);
        if (prop) {
          prop.position.x -= .39;
          prop.position.y -= .022;
        }
      }
      // The examination cabinet doors face the operator, on the same side as the display.
      for (const name of ['Cabinet door.002', 'Cabinet door.003', 'Handle.002', 'Handle.003']) {
        const part = findProp(name);
        if (part) {
          part.position.z = -2 - part.position.z;
          part.scale.z *= -1;
        }
      }
      clinic.updateMatrixWorld(true);

      // Impact-resistant cladding below the handrails and on the room dividers.
      // Use the authored wall bounds so finishes stop at each door opening.
      const wallGrain = clinicSurface('wall');
      wallGrain.repeat.set(2, 1);
      textures.push(wallGrain);
      const wallFinishes = [0x92aea4, 0x9cabb7, 0xc4ad91].map(color =>
        new T.MeshStandardMaterial({color, roughness:.64, bumpMap:wallGrain, bumpScale:.016}));
      const joint = new T.MeshStandardMaterial({color:0x697d75, roughness:.77});
      const cladding = new T.Group();
      const shellPiece = (material: T.Material, width: number, height: number, depth: number,
        x: number, y: number, z: number, radius = 0) => {
        const geometry = radius
          ? new RoundedBoxGeometry(width,height,depth,2,Math.min(radius,width*.45,height*.45,depth*.45))
          : new T.BoxGeometry(width,height,depth);
        const mesh = new T.Mesh(geometry,material);
        mesh.position.set(x,y,z);
        mesh.receiveShadow = true;
        cladding.add(mesh);
      };
      for (const [name, count] of [['Corridor wall', 6], ['Room partition', 2]] as const) {
        for (let index = 0; index < count; index++) {
          const wall = findProp(name + (index ? '.' + String(index).padStart(3,'0') : ''));
          if (!wall) continue;
          const bounds = new T.Box3().setFromObject(wall);
          const size = bounds.getSize(new T.Vector3());
          const center = bounds.getCenter(new T.Vector3());
          const alongZ = name === 'Corridor wall';
          const length = (alongZ ? size.z : size.x) - .12;
          const segments = Math.max(1, Math.ceil(length / 1.15));
          for (const face of [-1,1]) {
            const x = center.x + (alongZ ? face * (size.x / 2 + .014) : 0);
            const z = center.z + (alongZ ? 0 : face * (size.z / 2 + .014));
            shellPiece(joint, alongZ ? .031 : length, .845, alongZ ? length : .031,x,.525,z);
            for (let part = 0; part < segments; part++) {
              const width = length / segments;
              const shift = -length / 2 + width * (part + .5);
              shellPiece(wallFinishes[alongZ ? 0 : index + 1],
                alongZ ? .037 : width - .008,.824,alongZ ? width - .008 : .037,
                x + (alongZ ? 0 : shift),.528,z + (alongZ ? shift : 0));
            }
          }
        }
      }
      scene.add(cladding);

      // Layered door portals and a continuous recessed lighting run replace
      // the corridor's exposed square fittings. Keep the original clearances.
      const charcoal = new T.MeshStandardMaterial({color:0x344c4b,roughness:.49,metalness:.22});
      const aluminum = new T.MeshStandardMaterial({color:0x82908a,roughness:.39,metalness:.36});
      const soffit = new T.MeshStandardMaterial({color:0xd7ded7,roughness:.8});
      const luminous = new T.MeshBasicMaterial({color:0xf7ecdb});
      for (const side of [-1,1]) {
        shellPiece(soffit,.68,.09,15.74,side*1.19,2.945,0);
        shellPiece(charcoal,.065,.027,15.74,side*.83,2.914,0);
        for (const z of [-6,-2,2,6]) {
          shellPiece(aluminum,.105,.032,3.86,side*.76,2.953,z);
          shellPiece(luminous,.065,.009,3.84,side*.76,2.933,z);
        }
        for (const z of [-3.05,3.05]) {
          const outline = new T.Shape();
          outline.moveTo(-1.29,.02);
          outline.lineTo(-1.29,2.53);
          outline.quadraticCurveTo(-1.29,2.71,-1.11,2.71);
          outline.lineTo(1.11,2.71);
          outline.quadraticCurveTo(1.29,2.71,1.29,2.53);
          outline.lineTo(1.29,.02);
          outline.lineTo(1.18,.02);
          outline.lineTo(1.18,2.53);
          outline.quadraticCurveTo(1.18,2.60,1.11,2.60);
          outline.lineTo(-1.11,2.60);
          outline.quadraticCurveTo(-1.18,2.60,-1.18,2.53);
          outline.lineTo(-1.18,.02);
          outline.closePath();
          const portal = new T.Mesh(new T.ExtrudeGeometry(outline,{
            depth:.105,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:8,
          }),charcoal);
          portal.rotation.y = Math.PI/2;
          portal.position.set(side*1.51-.052,0,z);
          portal.receiveShadow = true;
          cladding.add(portal);
        }
      }
      const ceilingTile = new T.MeshStandardMaterial({color:0xbac6bd,roughness:.94});
      for (let bay = 0; bay < 13; bay++) {
        shellPiece(ceilingTile,1.45,.022,1.186,0,2.985,-7.32+bay*1.22);
      }
      for (let index = 4; index <= 7; index++) {
        const suffix = '.' + String(index).padStart(3,'0');
        for (const name of ['Ceiling light housing', 'Diffuser']) {
          const fixture = findProp(name + suffix);
          if (fixture) fixture.visible = false;
        }
      }
      const rubber = new T.MeshStandardMaterial({color:0x626c67,roughness:.85});
      for (const side of [-1,1]) shellPiece(rubber,.10,.007,15.76,side*1.46,.023,0);

      const oakLoader = new T.TextureLoader();
      const oak = new T.MeshStandardMaterial({color:0xe4caac,roughness:.52});
      const grain = oakLoader.load(new URL('./assets/oak_veneer_01_diff_1k.jpg',import.meta.url).href,
        () => { if (!disposed) needsDraw = true; });
      grain.colorSpace = T.SRGBColorSpace;
      oak.map = grain;
      oak.normalMap = oakLoader.load(new URL('./assets/oak_veneer_01_nor_gl_1k.jpg',import.meta.url).href,
        () => { if (!disposed) needsDraw = true; });
      oak.normalScale.set(.33,.33);
      textures.push(grain,oak.normalMap);
      const recess = new T.MeshStandardMaterial({color:0x392d24,roughness:.8});
      const millwork = (x:number, z:number, width:number) => {
        shellPiece(recess,width,2.8,.024,x,1.5,z);
        const bays = Math.round(width/.38);
        for (let bay=0; bay<bays; bay++) {
          shellPiece(oak,width/bays-.007,2.8,.035,x-width/2+(bay+.5)*width/bays,1.5,z);
        }
      };
      millwork(0,-7.94,2.93);
      millwork(-5.47,.158,2.53);
      millwork(5.42,-.158,2.53);
      const solidSurface = new T.MeshStandardMaterial({color:0xe7e9e2,roughness:.38});
      const originalStorage = findProp('Consultation slatted storage');
      if (originalStorage) originalStorage.visible = false;
      const consultStorage = {x:-5.48,z:.42,w:2.24,d:.50};
      shellPiece(charcoal,consultStorage.w-.13,.14,consultStorage.d-.09,consultStorage.x,.07,consultStorage.z);
      shellPiece(charcoal,consultStorage.w,.71,consultStorage.d,consultStorage.x,.495,consultStorage.z,.032);
      shellPiece(solidSurface,consultStorage.w+.04,.044,consultStorage.d+.035,consultStorage.x,.872,consultStorage.z,.015);
      for (const offset of [-.83,-.275,.275,.83]) {
        shellPiece(oak,.545,.69,.032,consultStorage.x+offset,.493,.685,.010);
        shellPiece(aluminum,.145,.026,.036,consultStorage.x+offset,.763,.717,.011);
      }
      // Shallow service rail and equipment housings on the exam partition.
      // Everything is wall-mounted, outside the walking path and cabinet swing.
      const examBacking = new T.MeshStandardMaterial({color:0x8cabb4,roughness:.66});
      shellPiece(examBacking,2.77,.82,.028,5.15,1.71,.153);
      shellPiece(aluminum,2.53,.065,.07,5.15,1.53,.194);
      for (const x of [4.21,5.89]) {
        shellPiece(solidSurface,.22,.19,.085,x,1.72,.222);
        shellPiece(charcoal,.132,.046,.012,x,1.7,.27);
      }
      shellPiece(solidSurface,.31,.36,.13,4.75,1.75,.236);
      shellPiece(charcoal,.21,.045,.025,4.75,1.64,.307);
      const pane = document.createElement('canvas');
      pane.width = pane.height = 128;
      const paneContext = pane.getContext('2d');
      if (paneContext) {
        const daylight = paneContext.createLinearGradient(12,0,92,128);
        daylight.addColorStop(0,'#e6eef2');
        daylight.addColorStop(.48,'#c7d4d7');
        daylight.addColorStop(1,'#adbcb6');
        paneContext.fillStyle = daylight;
        paneContext.fillRect(0,0,128,128);
        // Frosted panes transmit the blurred silhouettes of the landscaping.
        for (const [x,y,radius] of [[15,96,47],[107,110,52],[64,132,55]]) {
          const foliage = paneContext.createRadialGradient(x,y,0,x,y,radius);
          foliage.addColorStop(0,'rgba(91,111,97,.31)');
          foliage.addColorStop(1,'rgba(91,111,97,0)');
          paneContext.fillStyle = foliage;
          paneContext.fillRect(0,0,128,128);
        }
        const paneMap = new T.CanvasTexture(pane);
        paneMap.colorSpace = T.SRGBColorSpace;
        textures.push(paneMap);
        const privacyGlass = new T.MeshBasicMaterial({map:paneMap,toneMapped:false});
        for (const side of [-1,1]) for (const z of [-4.7,4.7]) {
          if (side < 0 && z > 0) continue;
          const glass = new T.Mesh(new T.PlaneGeometry(1.91,1.2),privacyGlass);
          glass.rotation.y = -side * Math.PI/2;
          glass.position.set(side*7.329,1.9,z);
          cladding.add(glass);
          const fill = new T.PointLight(0xe1ecf6,5.5,4.6,2);
          fill.position.set(side*6.28,1.73,z);
          cladding.add(fill);
        }
      }

      // Runtime contact shadows add depth without an extra shadow map for
      // every fixture. Use them beneath furniture from the clinic GLB.
      const contactCanvas = document.createElement('canvas');
      contactCanvas.width = contactCanvas.height = 128;
      const context = contactCanvas.getContext('2d');
      const contact = context ? new T.CanvasTexture(contactCanvas) : null;
      if (context && contact) {
        const gradient = context.createRadialGradient(64,64,3,64,64,64);
        gradient.addColorStop(0,'rgba(31,35,34,.42)');
        gradient.addColorStop(.55,'rgba(31,35,34,.22)');
        gradient.addColorStop(1,'rgba(31,35,34,0)');
        context.fillStyle = gradient;
        context.fillRect(0,0,128,128);
        textures.push(contact);
      }
      const contactMaterial = contact && new T.MeshBasicMaterial({
        map:contact, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1,
      });
      const unmarkedCountertops = /^(Worktop|Counter)\d*$/;
      walls.splice(shellColliderCount);
      const architecture = makeClinicArchitecture(textures);
      const consultation = makeConsultationSuite(oak, detailMaps.fabric, textures,
        () => { if (!disposed) needsDraw = true; });
      const serviceRooms = makeServiceRooms(textures, oak);
      for (const name of ['Ceiling light housing.011', 'Diffuser.011']) {
        const replacedFixture = findProp(name);
        if (replacedFixture) replacedFixture.visible = false;
      }
      scene.add(architecture.group, consultation.group, serviceRooms.group);
      if (contactMaterial) {
        // Ground the chair, desk and table on the raised consultation floor.
        for (const { x,z,w,d } of consultation.footprints) {
          const contactShadow = new T.Mesh(new T.PlaneGeometry(w+.43,d+.43),contactMaterial);
          contactShadow.rotation.x = -Math.PI / 2;
          contactShadow.position.set(x,.026,z);
          consultation.group.add(contactShadow);
        }
      }
      walls.push(consultStorage, ...architecture.footprints, ...consultation.footprints, ...serviceRooms.footprints);
      clinic.traverse(object => {
        if (object === originalStorage || consultationReplacements.includes(object)) return;
        if (object.userData.clinicPatient) {
          object.traverse(part => {
            if (!(part instanceof T.Mesh)) return;
            part.castShadow = true;
            part.receiveShadow = true;
            if (part.morphTargetInfluences) importedPatient = part;
          });
        }
        if (object.userData.clinicCollider || unmarkedCountertops.test(object.name)) {
          const bounds = new T.Box3().setFromObject(object);
          const center = bounds.getCenter(new T.Vector3());
          const extent = bounds.getSize(new T.Vector3());
          if (center.x < -2 && center.z > 0) object.traverse(part => {
            if (part instanceof T.Mesh) { part.castShadow = true; part.receiveShadow = true; }
          });
          walls.push({x:center.x,z:center.z,w:extent.x,d:extent.z});
          if (contactMaterial) {
            const shadow = new T.Mesh(new T.PlaneGeometry(extent.x+.36,extent.z+.36),contactMaterial);
            shadow.rotation.x = -Math.PI / 2;
            shadow.position.set(center.x,Math.abs(center.x)<1.57?.018:.003,center.z);
            scene.add(shadow);
          }
        }
      });
      // Retain the lightweight avatar if a future asset is missing the morphs.
      if (seatedPatient) seatedPatient.figure.visible = !importedPatient;
      const previousPatient = findProp('Alex Morgan');
      new GLTFLoader().load(patientAsset, ({scene: character, animations}) => {
        if (disposed) { disposeMeshes(character); return; }
        const idle = animations.find(clip => clip.name === 'Seated idle');
        if (!idle) { disposeMeshes(character); return; }
        character.position.set(-5.99,0,2.50);
        character.rotation.y = Math.PI / 2;
        character.traverse(object => {
          if (object instanceof T.SkinnedMesh) object.frustumCulled = false;
          if (object instanceof T.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });
        skipUnlitShading(character);
        patientHead = character.getObjectByName('Head');
        patientMixer = new T.AnimationMixer(character);
        patientMixer.clipAction(idle).play();
        patientMixer.update(0);
        if (previousPatient) previousPatient.visible = false;
        if (seatedPatient) seatedPatient.figure.visible = false;
        scene.add(character);
        renderer.shadowMap.needsUpdate = true;
        needsDraw = true;
      }, undefined, error => console.warn('Seated character unavailable; using the clinic patient.', error));
      for (const station of stations) {
        const model = station.asset && findProp(station.asset);
        if (model) model.visible = false;
      }
      // Keep the lab and planning keyboards on the operator's side of the displays.
      for (const suffix of ['001', '002']) {
        for (const part of ['Keyboard', 'Low profile key']) {
          const object = findProp(part + '.' + suffix);
          if (object) object.position.z -= .52;
        }
      }
      const consultationKey = new T.SpotLight(0xfff0d7,62,8,.67,.54,2);
      consultationKey.position.set(-8.58,3.18,4.42);
      consultationKey.target.position.set(-5.56,.64,2.93);
      consultationKey.castShadow = true;
      consultationKey.shadow.mapSize.set(1024,1024);
      consultationKey.shadow.camera.layers.enableAll();
      consultationKey.shadow.camera.near = .18;
      consultationKey.shadow.camera.far = 8;
      consultationKey.shadow.normalBias = .018;
      consultationKey.shadow.bias = -.00018;
      consultationKey.shadow.radius = 3.2;
      consultationKey.shadow.intensity = .85;
      scene.add(consultationKey,consultationKey.target);
      clinic.traverse(object => {
        if (object instanceof T.Mesh && /floor|vinyl|partition|wall/i.test(object.name)) object.receiveShadow = true;
      });
      scene.add(clinic);
      cullRooms = prepareClinicRendering(scene, monitorScreens);
      skipUnlitShading(scene);
      renderer.shadowMap.needsUpdate = true;
      needsDraw = true;
    }, undefined, error => console.warn('Blender clinic unavailable; using built-in clinic.', error));

    let authoredPending = true;
    const contactMap = new T.TextureLoader().load(
      new URL('./assets/clinic-contact.png', import.meta.url).href,
      () => { if (!disposed) needsDraw = true; },
      undefined,
      () => console.warn('Contact map unavailable'),
    );
    textures.push(contactMap);
    // The clinic contains Alex. Load just the selected replacement alongside it.
    const loader=new GLTFLoader();
    const shading=loadPatientShading(patient);
    const selected=!asPatient && patientModels[patient] ? loader.loadAsync(patientAsset).catch(error=>{
      console.warn('Patient unavailable',error);
      return null;
    }) : Promise.resolve(null);
    loader.load(authoredClinicAsset, async ({scene: authored, animations}) => {
      const [replacement,bake]=await Promise.all([selected,shading]);
      if (disposed) { disposeMeshes(authored); if(replacement) disposeMeshes(replacement.scene); return; }
      if(replacement) {
        const original=authored.getObjectByName('Armature');
        const anchor=original?.parent;
        if(original && anchor) {
          original.removeFromParent();
          disposeMeshes(original);
          anchor.add(replacement.scene);
          animations=replacement.animations;
          authored.updateMatrixWorld(true);
        }
      }
      authoredPending = false;
      blenderClinicLoaded = true;
      for (const object of originalArchitecture) object.visible = false;
      if (fallbackExam) fallbackExam.visible = false;
      if (seatedPatient) seatedPatient.figure.visible = false;
      for (const screen of monitorScreens.keys()) {
        // Retain the raycast surface at the authored terminal position.
        if (screen.parent) screen.parent.visible = false;
      }
      for (const fixture of scene.children.slice()) {
        if (fixture instanceof T.Light && fixture !== ambient && fixture !== light) fixture.removeFromParent();
      }
      light.intensity = .12;
      light.castShadow = false;
      light.color.setHex(0xe4edff);
      ambient.intensity = .44;
      ambient.color.setHex(0xe8f0ff);
      ambient.groundColor.setHex(0xb4a594);
      renderer.toneMappingExposure = 1.08;
      const generator = new T.PMREMGenerator(renderer);
      const studio = new RoomEnvironment();
      reflectionProbe = generator.fromScene(studio,.06,.1,40,{size:64});
      scene.environment = reflectionProbe.texture;
      scene.environmentIntensity = .38;
      studio.dispose();
      generator.dispose();
      for (const fixture of authoredLighting.lights) {
        // Punctual substitutes retain the Blender fixtures' positions and
        // colors within the browser renderer's lighting budget.
        const fill = new T.PointLight(new T.Color().fromArray(fixture.color),fixture.intensity * (fixture.name.toLowerCase().includes('window') ? 1.36 : 1.08),fixture.radius);
        fill.name = fixture.name;
        fill.position.fromArray(fixture.position);
        scene.add(fill);
      }
      authored.traverse(object => {
        if (object instanceof T.SkinnedMesh) object.frustumCulled = false;
        if (object instanceof T.Mesh) {
          object.castShadow = !object.material || !(object.material instanceof T.MeshBasicMaterial);
          object.receiveShadow = true;
        }
        if (object instanceof T.Mesh && object.material instanceof T.MeshStandardMaterial) {
          const material = object.material;
          if (material.map) material.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          if (material.name === 'Scanned terrazzo tile') material.roughness = .84;
          if (material.name === 'Scanned oak veneer') material.roughness = .64;
          if (material.name === 'Scanned painted plaster') material.roughness = .88;
        }
        if (object instanceof T.SpotLight && object.userData.preclinicShadow) {
          object.castShadow = true;
          object.shadow.mapSize.set(2048,2048);
          object.shadow.radius = 4;
          object.shadow.camera.near = .2;
          object.shadow.camera.far = 12;
          object.shadow.camera.layers.enableAll();
          object.shadow.bias = -.00018;
          object.shadow.normalBias = .009;
        }
      });
      refinePatient(replacement?.scene ?? authored,!!replacement,bake);
      // The seated clip stays inside the chair footprint. Give the moving
      // head and limbs clearance while culling the rig outside the view.
      const seated = authored.getObjectByProperty('isSkinnedMesh',true);
      if (seated instanceof T.SkinnedMesh) {
        seated.updateWorldMatrix(true, true);
        seated.boundingSphere = new T.Sphere(new T.Vector3(-5.99, .85, 2.5), 1.45)
          .applyMatrix4(seated.matrixWorld.clone().invert());
        seated.frustumCulled = true;
      }
      // Draw nearby opaque surfaces first so depth testing rejects hidden
      // fragments before evaluating the physical materials.
      renderer.setOpaqueSort((a, b) => a.groupOrder - b.groupOrder ||
        a.renderOrder - b.renderOrder || a.z - b.z || a.id - b.id);
      refineWindows(authored,detailedLight);
      refineFinishes(authored);
      refineFurniture(authored);
      refineDetails(authored, () => { if (!disposed) needsDraw = true; });
      for (const [index, station] of stations.entries()) {
        const screen = authored.getObjectByName(['Mesh_18', 'Mesh_37', 'Mesh_56', 'Mesh_75'][index]);
        if (screen instanceof T.Mesh && screen.material instanceof T.MeshBasicMaterial) {
          const map = terminalDisplay(station.title, patient);
          screen.material.map?.dispose();
          screen.material.map = map;
          screen.material.toneMapped = false;
        }
      }
      walls.splice(0,walls.length,...clinicFootprints,...authoredLighting.fixtures);
      const idle = animations.find(clip => /seated idle/i.test(clip.name));
      if (idle) {

        patientHead = authored.getObjectByName('Head');
        patientMixer = new T.AnimationMixer(authored);
        patientMixer.timeScale = patient==='Dev Shah' ? .82 : patient==='Jordan Ellis' ? 1.12 : patient==='Sam Rivera' ? .91 : 1;
        patientMixer.clipAction(idle).play();
        patientMixer.update(0);
        // Fit against the seated keyframe, not the GLB bind pose.
        fitSeatedPose(authored,idle,patient);
        patientMixer.setTime(0);
        const animated = new Set<T.Object3D>();
        for (const track of idle.tracks) {
          const {nodeName} = T.PropertyBinding.parseTrackName(track.name);
          const target = T.PropertyBinding.findNode(authored,nodeName);
          if (target instanceof T.Object3D) animated.add(target);
        }
        animatedRoots = [...animated].filter(object => {
          for (let parent = object.parent; parent; parent = parent.parent) {
            if (animated.has(parent)) return false;
          }
          return true;
        });
      }
      if(asPatient){
        const rig=replacement?.scene ?? authored.getObjectByName('Armature');
        if(rig)rig.visible=false;
        authored.traverse(obj=>{if(obj instanceof T.SkinnedMesh)obj.visible=false});
      }
      scene.add(authored);
      plant=consultationPlant(authored);
      plant.visible=false;
      scene.add(plant);
      cullRooms = prepareClinicRendering(scene,monitorScreens);
      // The authored room and lights are static. Update only the animated
      // rig after setup, rather than walking the entire clinic each frame.
      scene.updateMatrixWorld(true);
      scene.matrixWorldAutoUpdate = false;
      const probes = loadRoomProbes(() => { needsDraw = true; });
      const shadows = loadRoomProbes(() => { needsDraw = true; }, true);
      textures.push(probes, shadows);
      skipUnlitShading(scene, contactMap, probes, shadows, detailedLight, windowDepth);
      prepareProps = group => {
        skipUnlitShading(group, contactMap, probes, shadows, detailedLight, windowDepth);
        interiors.register(group);
      };

      applyHighMaterials(scene,detailedLight);
      enhancePatient(replacement?.scene ?? authored,detailedLight);
      prepareClockGlass(scene);
      interiors.register(scene);
      renderer.shadowMap.needsUpdate = true;
      needsDraw = true;
    }, undefined, error => {
      if (disposed) return;
      authoredPending = false;
      needsDraw = true;
      void selected.then(model=>{ if(model) disposeMeshes(model.scene); });
      console.warn('Authored clinic unavailable; loading the previous clinic.',error);
      loadDefaultClinic();
    });

    // Cover the full seated rig, including head turns and extended feet.
    // Keep animation time advancing offscreen so turning back stays seamless.
    // This envelope includes head turns, the seated pose and all idle clips.
    const idleBounds = new T.Box3(new T.Vector3(-6.55,-.12,1.98),new T.Vector3(-5.14,1.78,3.02));
    const projectedIdle = new T.Box3();
    const frameSize = new T.Vector2();
    const retained = renderer.getContext().getContextAttributes()?.preserveDrawingBuffer;
    const patientBounds = new T.Box3(new T.Vector3(-6.95,-.35,1.42), new T.Vector3(-4.64,2.18,3.58));
    const patientView = new T.Frustum();
    const patientProjection = new T.Matrix4();
    let patientInView = true;
    let yaw=asPatient?-1.70:0,pitch=0,last=0;
    let seatedView=asPatient;
    const exitToCorridor=()=>onTask('consult');
    let currentLocation: RoomId | 'corridor' = 'corridor';
    let drag: {id:number;x:number;y:number;travel:number} | undefined;
    const ray = new T.Raycaster();
    ray.layers.enableAll();
    const cursor = new T.Vector2();
    const screens = [...monitorScreens.keys()];
    // The seated rigs share the chair position. Use broad volumes for taps
    // instead of skinning every vertex for each pointer movement.
    const patientHits = [
      new T.Box3(new T.Vector3(-6.17,.55,2.19),new T.Vector3(-5.72,1.15,2.81)),
      new T.Box3(new T.Vector3(-6.14,1.10,2.32),new T.Vector3(-5.76,1.54,2.68)),
      new T.Box3(new T.Vector3(-6.04,.24,2.25),new T.Vector3(-5.43,.72,2.75)),
    ];
    const couch = new T.Box3(new T.Vector3(4.59,.24,4.06),new T.Vector3(6.71,.89,4.9));
    const headrest = new T.Box3(new T.Vector3(4.64,.84,4.15),new T.Vector3(5.17,1.14,4.81));
    const hitPoint=new T.Vector3();
    const monitorAt = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      cursor.set((event.clientX-rect.left)/rect.width*2-1, 1-(event.clientY-rect.top)/rect.height*2);
      camera.updateMatrixWorld();
      ray.setFromCamera(cursor,camera);
      if(currentLocation==='consult' && patientHits.some(box=>
        ray.ray.intersectBox(box,hitPoint) && hitPoint.distanceTo(camera.position)<=operatingRange
      )) return 'consult' as const;
      if (currentLocation==='exam' && [couch,headrest].some(box=>
        ray.ray.intersectBox(box,hitPoint) && hitPoint.distanceTo(camera.position)<=operatingRange
      )) return 'exam' as const;
      const hit = ray.intersectObjects(screens,false)[0];
      const id = hit && monitorScreens.get(hit.object as T.Mesh);
      return hit && id === currentLocation && hit.distance <= operatingRange ? id : undefined;
    };
    const pointerDown = (event: PointerEvent) => {
      if (drag || wasToolOpen.current || event.button !== 0) return;
      canvas.focus({preventScroll:true});
      drag = {id:event.pointerId,x:event.clientX,y:event.clientY,travel:0};
      canvas.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event: PointerEvent) => {
      if (drag) {
        if(drag.id!==event.pointerId)return;
        const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
        drag.travel += Math.hypot(dx,dy);
        if (drag.travel >= 5) {
          const look=.004*currentPrefs.current.sensitivity/100;
          yaw -= dx*look;
          pitch = T.MathUtils.clamp(pitch-dy*look*(currentPrefs.current.invert?-1:1),-1.1,1.1);
        }
        drag.x = event.clientX;
        drag.y = event.clientY;
      } else {
        canvas.style.cursor = monitorAt(event) ? 'pointer' : 'grab';
      }
    };
    const pointerEnd = (event: PointerEvent) => {
      if (drag?.id!==event.pointerId)return;
      if (drag.travel < 5) {
        const id = monitorAt(event);
        if (id) activate.current(id);
      }
      drag = undefined;
    };
    const cancelDrag = (event:PointerEvent) => { if(drag?.id===event.pointerId)drag=undefined; };
    const activeKeys=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','e'];
    const keyDown=(event:KeyboardEvent)=>{
      const key=event.key.toLowerCase();
      if(wasToolOpen.current || !activeKeys.includes(key))return;
      event.preventDefault();keys.current.add(key);
      if(key==='e'&&!event.repeat&&nearby.current)activate.current(nearby.current.id);
    };
    const keyUp=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase());
    const clear=()=>keys.current.clear();
    const resetInput=()=>{clear();releaseStick();drag=undefined;};
    window.addEventListener('resize',resetInput);
    document.addEventListener('visibilitychange',resetInput);
    const lost=(event:Event)=>{event.preventDefault();setFailed(true);};
    canvas.addEventListener('keydown',keyDown);canvas.addEventListener('keyup',keyUp);
    canvas.addEventListener('blur',clear);window.addEventListener('blur',resetInput);
    canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);
    canvas.addEventListener('pointerup',pointerEnd);canvas.addEventListener('pointercancel',cancelDrag);
    canvas.addEventListener('webglcontextlost',lost);
    const shortcut=(event:KeyboardEvent)=>{
      if(event.key!=='F3' || event.ctrlKey || event.altKey || event.metaKey || wasToolOpen.current)return;
      event.preventDefault();
      if(!event.repeat)changePrefs({...currentPrefs.current,stats:!currentPrefs.current.stats});
    };
    window.addEventListener('keydown',shortcut);
    let stats:ReturnType<typeof clinicStats>|undefined;
    let needsDraw=true;
    const interiors=interiorProbes(()=>{needsDraw=true;});
    const budgeter=frameBudget();
    const sizeDrawingBuffer = () => {
      const width = host.clientWidth;
      const height = Math.max(1,host.clientHeight);
      const scale=currentPrefs.current.scale;
      detailedLight.value=scale===125;
      const high=detailedLight.value;
      const budget=high?3_686_400:2_073_600;
      const pixels=Math.sqrt(budget/Math.max(1,width*height));
      const ratio=budgeter.scale*(high?Math.min(2,window.devicePixelRatio*1.25,pixels)
        :Math.min(window.devicePixelRatio,1.5,pixels)*scale/100);
      if(canvas.width!==Math.floor(width*ratio)||canvas.height!==Math.floor(height*ratio))
        renderer.setDrawingBufferSize(width,height,ratio);
    };
    const updateView=()=>{
      const width = host.clientWidth;
      const height = Math.max(1,host.clientHeight);
      camera.aspect=width/height;
      // Keep nearby room signs in frame when the viewport narrows in portrait.
      const minimumHorizontalFov = T.MathUtils.degToRad(52);
      const portraitFov = T.MathUtils.radToDeg(2 * Math.atan(Math.tan(minimumHorizontalFov / 2) / camera.aspect));
      camera.fov = Math.max(currentPrefs.current.fov, Math.min(portraitFov,78));
      terminalCamera.aspect=camera.aspect;
      terminalCamera.updateProjectionMatrix();
      camera.updateProjectionMatrix();
      budgeter.reset();
      sizeDrawingBuffer();
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      needsDraw=true;
    };
    refreshView.current=updateView;
    const resize=new ResizeObserver(updateView);
    resize.observe(host);
    const canMove=(x:number,z:number)=>!walls.some(w=>Math.abs(x-w.x)<w.w/2+.26 && Math.abs(z-w.z)<w.d/2+.26);
    travel.current = room => {
      // Approach the keyboard side, leaving room to step around the chair.
      const [x,defaultZ] = {consult:detailedLight.value?[-4.39,3.24]:[-4,3.6],exam:[3.85,3.12],lab:[-4,-3],plan:[4,-3]}[room];
      const z = room==='lab' || room==='plan'
        ? [-1.55,-1.85,-2.15].find(candidate=>canMove(x,candidate)) ?? defaultZ
        : defaultZ;
      const target = room==='consult' ? {x:-5.99,z:2.5} : room==='exam' ? {x:5.65,z:4.36} : stations.find(s=>s.id===room)!;
      keys.current.clear();
      releaseStick();
      camera.position.set(x,1.62,z);
      yaw=Math.atan2(x-target.x,z-target.z);
      pitch=room==='consult' ? (detailedLight.value ? -.31 : -.24) : room==='exam' ? -.34 : -.28;
      needsDraw=true;
      canvas.focus({preventScroll:true});
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pathX=NaN, pathZ=NaN, pathGoal:RoomId|undefined;
    let markerX = NaN, markerZ = NaN, markerYaw = NaN, previousPitch = NaN;
    let previousMonitor: RoomId | undefined;
    let drewFirstFrame = false;
    let due=0;
    renderer.setAnimationLoop((time)=>{
      const settings=currentPrefs.current;
      if(settings.stats && statsPanel.current){
        stats ??= clinicStats(renderer,statsPanel.current);
        stats.tick(time);
      } else if(stats){
        stats.dispose();
        stats=undefined;
      }
      if(settings.fps){
        const interval=1000/settings.fps;
        if(time+.5<due)return;
        due=(time-due>=interval ? time : due)+interval;
      } else due=0;
      const still=settings.still || reduceMotion.matches;
      const dt=Math.min(.25,(time-(last||time))/1000);last=time;
      const has=(key:string)=>Number(!wasToolOpen.current && keys.current.has(key));
      yaw+=(has('arrowleft')-has('arrowright'))*dt*1.65*settings.sensitivity/100;
      pitch=T.MathUtils.clamp(pitch+(has('arrowup')-has('arrowdown'))*dt*1.3*settings.sensitivity/100,-1.1,1.1);
      camera.rotation.set(pitch,yaw,0);
      const forward=has('w')-has('s')-stick.current.y, right=has('d')-has('a')+stick.current.x;
      const speed=dt*3.1/Math.max(1,Math.hypot(forward,right));
      const dx=(Math.cos(yaw)*right-Math.sin(yaw)*forward)*speed;
      const dz=(-Math.cos(yaw)*forward-Math.sin(yaw)*right)*speed;
      const p=camera.position;
      if (dx || dz) {
        if(seatedView){
          seatedView=false;
          p.set(-4.39,1.62,3.1);
          canvas.focus({preventScroll:true});
        }
        // Keep collision steps short even when the browser drops frames.
        const steps = Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.08));
        const stepX = dx/steps;
        const stepZ = dz/steps;
        for (let step = 0; step < steps; step++) {
          if(canMove(p.x+stepX,p.z))p.x+=stepX;
          if(canMove(p.x,p.z+stepZ))p.z+=stepZ;
        }
      }
      if (p.x !== markerX || p.z !== markerZ || yaw !== markerYaw) {
        markerX=p.x; markerZ=p.z; markerYaw=yaw; needsDraw=true;
        playerMarker.current?.setAttribute('transform',`translate(${p.x} ${p.z}) rotate(${-yaw*180/Math.PI})`);
      }
      if (mapRoute.current && (p.x!==pathX || p.z!==pathZ || pathGoal!==routeGoal.current)) {
        pathX=p.x; pathZ=p.z; pathGoal=routeGoal.current;
        mapRoute.current.setAttribute('points',mapPath(pathX,pathZ,pathGoal));
      }
      const region = Math.abs(p.x) > 1.85
        ? stations.find(item => Math.sign(item.x) === Math.sign(p.x) && Math.sign(item.z) === Math.sign(p.z))?.id ?? 'corridor'
        : 'corridor';
      if(asPatient && !seatedView && Math.abs(p.x)<1.28){exitToCorridor();return}
      if(region !== currentLocation){ currentLocation=region;setLocation(region); }
      // Route through the corridor and the correct doorway before aiming at a station.
      const arrow=routeArrow.current;
      if(arrow && routeGoal.current){
        const goal=stations.find(s=>s.id===routeGoal.current)!;
        const doorZ=Math.sign(goal.z)*3.05;
        let x:number=goal.x, z:number=goal.z;
        if(region!=='corridor' && region!==goal.id){
          x=0; z=Math.sign(p.z)*3.05;
          if(Math.abs(p.z-z)>.75) x=Math.sign(p.x)*3;
        } else if(region==='corridor'){
          if(Math.abs(p.z-doorZ)>.75){x=0;z=doorZ;}
          else {x=Math.sign(goal.x)*3; z=doorZ;}
        }
        const angle=Math.atan2(x-p.x,p.z-z)+yaw;
        // Only the compass icon consumes this angle, never the interaction text.
        const direction=angle.toFixed(3)+'rad';
        if(arrow.style.getPropertyValue('--route-angle')!==direction)
          arrow.style.setProperty('--route-angle',direction);
      }
      const station=stations.find(s=>s.id===region && Math.hypot(s.x-p.x,s.z-p.z)<operatingRange-.13);
      const byPatient=region==='consult' && Math.hypot(p.x+5.99,p.z-2.50)<operatingRange;
      const byCouch=region==='exam' && couch.distanceToPoint(p)<operatingRange;
      const next=asPatient?undefined:clinicRooms.find(r=>r.id===(byPatient?'consult':byCouch?'exam':station?.id));
      if(next!==nearby.current){nearby.current=next;setTarget(next);}
      if (pitch!==previousPitch) { previousPitch=pitch; needsDraw=true; }
      const idleFrame = retained && detailedLight.value && !needsDraw && !previousMonitor && drewFirstFrame;
      const animatePatient = !asPatient && !wasToolOpen.current && region === 'consult';
      if (patientMixer && animatePatient) {
        if (!still) {
          patientMixer.update(dt);
          if (patientHead?.parent) {
            const distance = Math.hypot(p.x + 5.99, p.z - 2.50);
            const target = p.x > -5.95 && distance < 3.5
              ? T.MathUtils.clamp(-Math.atan2(p.z - 2.50, p.x + 5.99), -.31, .31)
              : 0;
            patientTurn = T.MathUtils.damp(patientTurn, target, 2.8, dt);
            patientHead.parent.getWorldQuaternion(headParentRotation).invert();
            headTurnAxis.set(0,1,0).applyQuaternion(headParentRotation);
            patientHead.quaternion.premultiply(headTurnRotation.setFromAxisAngle(headTurnAxis, patientTurn));
          }
          animatedRoots.forEach(root => root.updateMatrixWorld(true));
          if (patientInView) needsDraw = true;
        } else if (patientTurn) {
          patientTurn = 0;
          patientMixer.setTime(0);
          animatedRoots.forEach(root => root.updateMatrixWorld(true));
          needsDraw = true;
        }
      } else if (importedPatient && animatePatient) {
        const weights = importedPatient.morphTargetInfluences!;
        const names = importedPatient.morphTargetDictionary!;
        if (still) {
          if (weights.some(Boolean)) { weights.fill(0); needsDraw = true; }
        } else {
          const turn = T.MathUtils.clamp(Math.atan2(p.z - 2.5, p.x + 5.84) * 2.6, -1, 1);
          const blend = Math.min(1, dt * 2.8);
          weights[names.Breath] = (1 + Math.sin(time * .0019)) / 2;
          weights[names['Look left']] = T.MathUtils.lerp(weights[names['Look left']], Math.max(0, turn), blend);
          weights[names['Look right']] = T.MathUtils.lerp(weights[names['Look right']], Math.max(0, -turn), blend);
          needsDraw = true;
        }
      } else if (seatedPatient && animatePatient && !still) {
        const {figure, torso, face, eyes} = seatedPatient;
        const blinkTime = (time / 1000) % 5.3;
        const openness = blinkTime < .15 ? .12 + .88 * Math.abs(blinkTime - .075) / .075 : 1;
        eyes.forEach(eye => { eye.scale.y = openness; });
        torso.scale.y=1+Math.sin(time*.0024)*.012;
        face.position.y=1.48+Math.sin(time*.0024)*.005;
        const direction=Math.atan2(p.x-figure.position.x,p.z-figure.position.z)-figure.rotation.y;
        const headTurn=T.MathUtils.clamp(Math.atan2(Math.sin(direction),Math.cos(direction)),-.31,.31);
        face.rotation.y=T.MathUtils.lerp(face.rotation.y,headTurn,Math.min(1,dt*3));
        needsDraw=true;
      }
      const openStation = wasToolOpen.current && stations.find(item => item.id === activeRoom.current);
      const monitor = openStation ? openStation.id : undefined;
      if (monitor !== previousMonitor) {
        needsDraw = true;
        previousMonitor = monitor;
        if (openStation) {
          terminalCamera.position.set(openStation.x,openStation.base+.34,openStation.z+openStation.front*.88);
          terminalCamera.lookAt(openStation.x,openStation.base+.33,openStation.z);
        }
      }
      if (needsDraw && !authoredPending) {
        if (reflectionProbe && plant) interiors.setHigh(detailedLight.value);
        const viewCamera = openStation ? terminalCamera : camera;
        if (detailedLight.value && !depthRequest) {
          depthRequest=new AbortController();
          void loadWindowDepth(depthRequest.signal).catch(() => { /* Keep analytic light offline. */ });
        }
        if (detailedLight.value && plant && !highProps) {
          plant.visible=true;
          highProps=clinicProps(plant);
          scene.add(highProps);
          highProps.updateMatrixWorld(true);
          prepareProps?.(highProps);
        }
        if(highProps) highProps.visible=detailedLight.value;
        const enabled=settings.scale!==125 && settings.culling && !!cullRooms;
        const culled=cullRooms?.(viewCamera, enabled) ?? 0;
        if (patientMixer && animatePatient) {
          camera.updateMatrixWorld();
          patientProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
          patientInView = patientView.setFromProjectionMatrix(patientProjection).intersectsBox(patientBounds);
        }
        const needsDrawForResize=settings.adaptive && budgeter.sample(time,settings.fps);
        if (needsDrawForResize) {
          sizeDrawingBuffer();
          needsDraw=true;
        }
        const sampled=stats?.begin(time) ?? false;
        // Keep the previous color buffer outside the animated area. Redraw
        // all geometry inside it, including foreground occluders and depth.
        let partial=false;
        if (!needsDrawForResize && idleFrame && animatePatient && patientMixer && !still && !openStation) {
          const {min,max}=projectedIdle.copy(idleBounds).applyMatrix4(patientProjection);
          if (min.z > -1 && max.z < 1) {
            const {x:w,y:h}=renderer.getSize(frameSize);
            const left=Math.max(0,Math.floor((1+min.x)*w/2)-6);
            const bottom=Math.max(0,Math.floor((1+min.y)*h/2)-6);
            const right=Math.min(w,Math.ceil((1+max.x)*w/2)+6);
            const top=Math.min(h,Math.ceil((1+max.y)*h/2)+6);
            if (right>left && top>bottom && (right-left)*(top-bottom)<w*h*.85) {
              renderer.setScissor(left,bottom,right-left,top-bottom);
              renderer.setScissorTest(true);
              partial=true;
            }
          }
        }
        renderer.render(scene, viewCamera);
        if (partial) renderer.setScissorTest(false);
        stats?.end(sampled,culled,enabled);
        needsDraw = false;
        if (!drewFirstFrame) {
          drewFirstFrame = true;
          setSceneReady(true);
          if(asPatient)canvas.focus({preventScroll:true});
          const tipKey='preclinic.graphics-tip.v1';
          try {
            if(!asPatient&&!sessionStorage.getItem(tipKey)){
              setGraphicsTip('Choose Graphics in Settings. Low runs faster. High adds detail.');
              sessionStorage.setItem(tipKey,'seen');
            }
          } catch { /* Private browsing may disable storage. */ }
        }
      }
    });
    return ()=>{
      window.removeEventListener('keydown',shortcut);
      depthRequest?.abort();
      stats?.dispose();
      travel.current=null;
      disposed=true;
      refreshView.current=undefined;
      renderer.setAnimationLoop(null);resize.disconnect();window.removeEventListener('blur',resetInput);
      window.removeEventListener('resize',resetInput);
      document.removeEventListener('visibilitychange',resetInput);
      canvas.removeEventListener('webglcontextlost',lost);clear();nearby.current=undefined;
      disposeMeshes(scene);
      patientMixer?.stopAllAction();
      interiors.dispose();
      reflectionProbe?.dispose();
      textures.forEach(texture=>texture.dispose());renderer.dispose();renderer.forceContextLoss();canvas.remove();
    };
  },[patient,failed,asPatient]);

  const hold=(key:string)=>({
    onPointerDown:(event:React.PointerEvent<HTMLButtonElement>)=>{event.currentTarget.setPointerCapture(event.pointerId);keys.current.add(key);},
    onPointerUp:()=>keys.current.delete(key),
    onPointerCancel:()=>keys.current.delete(key),
    onLostPointerCapture:()=>keys.current.delete(key),
    onKeyDown:(event:React.KeyboardEvent)=>{if(event.key===' '||event.key==='Enter')keys.current.add(key);},
    onKeyUp:()=>keys.current.delete(key),
    onBlur:()=>keys.current.delete(key),
  });

  const destination = !guided ? undefined : !progress.interview ? 'consult' : !progress.exam ? 'exam' : !progress.tests ? 'lab' : !progress.plan ? 'plan' : undefined;
  useEffect(()=>{routeGoal.current=destination;},[destination]);
  const roomHint = destination && {
    consult:'Meet '+patient.split(' ')[0]+' in Consultation',
    exam:'Collect a finding in the Examination Bay',
    lab:'Review a result in the Diagnostics Lab',
    plan:returnVisit?'Defend your handoff in Care Planning':'Write your assessment in Care Planning'
  }[destination];
  const locationName = location === 'corridor' ? 'Corridor' : clinicRooms.find(room => room.id === location)?.name;
  const compact=!expanded && !fullScreen && !failed && !toolOpen;
  const checklist=<ul className="simulation-checklist" aria-label="Visit progress">
      {([['interview','Interview'],['exam','Examination'],['tests','Tests'],['plan','Assessment']] as const).map(([id,label],i)=>
        <li key={id} className={progress[id]?'done':destination===['consult','exam','lab','plan'][i]?'up-next':''}><span aria-hidden="true">{progress[id]?'✓':i+1}</span> {label}<span className="sr-only">{progress[id]?' recorded':' not recorded'}</span></li>)}
    </ul>;
  const guideBody=<>
      {compact && checklist}
      {!failed ? <div className="floor-tutorial">
        <p><span className="walk-keyboard-hint"><strong>Move</strong> with WASD. Drag to look around. Press <kbd>E</kbd> near a patient or station.</span><span className="walk-touch-hint"><strong>Move</strong> with {prefs.stick?'the thumbstick':'the arrows'}. Swipe to look around, then tap the action button.</span></p>
        {guided && <p>{prefs.map?'Gold marks your position. The highlighted room is your next stop. ':''}Turn until the arrow points up, or choose a room below.</p>}
        {returnVisit ? <p>Pin one clue in each of the first three rooms. Compare all three in Care Planning. You can replace a clue at its station.</p> :
          <p>Open the patient chart at any station to review findings. Choose Leave monitor to keep exploring.</p>}
      </div> : <p>Choose a station below to use its clinical tools.</p>}
      <ol className="guide-directory">{clinicRooms.map(room => <li key={room.id} aria-current={destination===room.id?'step':undefined}><strong>{room.name}</strong><p>{returnVisit?({consult:'Find out what has changed since the first visit.',exam:'Check whether the observations support the story.',lab:'Verify the source and timing of the results.',plan:'Compare the three clues and revise your plan.'})[room.id]:room.guidance}</p>
        {!failed && <button className="room-jump" disabled={!sceneReady} aria-label={'Go to '+room.name} onClick={event=>{
          event.currentTarget.closest('details')?.removeAttribute('open');
          travel.current?.(room.id);
        }}>Go to room →</button>}</li>)}</ol>
  </>;
  return <section data-windowed={compact || undefined} ref={shell} data-stick={prefs.stick && !failed} className={'walk-clinic' + (expanded ? ' walk-expanded' : '')} aria-label="Walkable clinic">
    <NoticeToast message={graphicsTip} onClose={dismissTip}/>
    <header className="walk-header"><div className="room-title"><h2><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>{locationName} <span className="walk-patient-title">· {patient}</span></h2>{failed ? <p>Choose a clinical station below.</p> : <p><span className="walk-keyboard-hint">WASD to walk · Drag to look</span><span className="walk-touch-hint">{prefs.stick?'Drag stick':'Hold arrows'} to walk · Swipe to look</span></p>}</div>
      <div className="walk-header-actions">
      {!failed && <ClinicSettings value={prefs} change={changePrefs} saved={saved} clearKeys={()=>{keys.current.clear();releaseStick();dismissTip()}}/>}
      {!failed && <button type="button" className="walk-fullscreen" title={fullScreen||expanded?'Exit fullscreen':'Fullscreen'} onClick={() => void toggleFullscreen()}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"><path d={fullScreen||expanded?'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'}/></svg>
        <span className="sr-only">{fullScreen || expanded ? 'Exit fullscreen' : 'Fullscreen'}</span>
      </button>}</div>
    </header>
    {!asPatient && !compact && checklist}
    {!asPatient && !toolOpen && <details className="clinic-guide" onKeyDown={e=>{
      if(e.key==='Escape' && e.currentTarget.open){
        e.stopPropagation();
        e.currentTarget.open=false;
        e.currentTarget.querySelector('summary')?.focus();
      }
    }}>
      <summary title={guided?'How to play':'Room guide'} aria-label={guided?'How to play':'Room guide'}>{guided?'How to play':'Room guide'}</summary>
      {compact ? <div className="window-guide-body">{guideBody}</div> : guideBody}
    </details>}
    <div className={'simulation-stage'+(toolOpen?' has-tool':'')+(failed?' is-fallback':'')}>
    {!asPatient && !toolOpen && <CaseNotes id={encounterId} patient={patient} restore={focusGame}/>}
    {failed && asPatient ? <div className="simulation-fallback"><p>You leave the consultation room. Continue to read your message.</p></div> : failed ? <div className="simulation-fallback"><p role="status">The 3D view is unavailable on this device.</p>
      {clinicRooms.map(room=><button className="walk-fullscreen" key={room.id} onClick={()=>activate.current(room.id)}>{room.name}</button>)}
    </div> : <>
      <div className="walk-screen" inert={toolOpen}><div className="walk-viewport" ref={viewport}/><div style={{display:prefs.reticle?undefined:"none"}} className="walk-reticle" aria-hidden="true">+</div>
        <div ref={statsPanel} className="clinic-stats" hidden={!prefs.stats || toolOpen} aria-label="Rendering statistics"/>
        <ClinicMap hidden={asPatient||!prefs.map} location={location} goal={destination} marker={playerMarker}
          line={mapRoute} ready={sceneReady} jump={room=>travel.current?.(room)}/>
        {prefs.stick && !toolOpen && <div className="walk-stick" aria-hidden="true"
          onPointerDown={startStick} onPointerMove={moveStick} onPointerUp={releaseStick}
          onPointerCancel={releaseStick} onLostPointerCapture={releaseStick}>
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m44 14 6-6 6 6M44 86l6 6 6-6M14 44l-6 6 6 6M86 44l6 6-6 6"/>
          </svg><div ref={thumb}/>
        </div>}
        <div className="walk-prompt" data-action={sceneReady && !!target && (!destination || destination===location) || undefined} aria-live="polite">{!sceneReady ? 'Loading the clinic…' : asPatient ? 'Walk through the doorway to read your message.' : guided && destination && (location!==destination || !target) ? <>
          <span key="route-arrow" className="route-arrow" ref={routeArrow} aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></span>
          <span>{location==='corridor'?roomHint:location!==destination?'Via corridor · '+roomHint:location==='consult'?'Approach the patient or desk':location==='exam'?'Approach the exam couch or desk':'Approach the computer'}</span>
        </> : target ? <><span className="walk-keyboard-hint">{target.id==='consult' ? 'Select '+patient.split(' ')[0]+' or press E to interview' : 'Press E to open '+target.name}</span><span className="walk-touch-hint">{target.id==='consult' ? 'Tap '+patient.split(' ')[0]+' to interview' : target.id==='exam' ? 'Tap Examine' : 'Tap Use monitor'}</span></> : guided && progress.plan ? 'Return to Care Planning to review and submit your draft.' : 'Approach a monitor in any room.'}</div>
      </div>
    </>}
    {toolOpen && <div className="terminal-view">
      <CaseNotes id={encounterId} patient={patient} restore={()=>terminalRef.current?.focus({preventScroll:true})}/>
      <div className="clinical-terminal" ref={terminalRef} tabIndex={-1} role="dialog"
        aria-label="Clinical terminal" onKeyDown={event => {
          if (event.key === 'Escape') {
            event.stopPropagation();
            returnToFloor();
          }
        }}>
        <header className="clinical-terminal-bar">
          <span>{activeMonitor?.name ?? 'Clinic'} <small>· Terminal</small></span>
          <div>
            <button type="button" onClick={() => {
              if (chartOpen && activeMonitor) activate.current(activeMonitor.id);
              else onChart();
            }}>{chartOpen ? 'Station tools' : 'Patient chart'}</button>
            <button type="button" onClick={returnToFloor}>{failed ? 'Close terminal' : 'Leave monitor'}</button>
          </div>
        </header>
        {children}
      </div>
    </div>}
    </div>
    {!failed && <div className="walk-controls" aria-label="Movement controls" hidden={toolOpen}>
        <div className="walk-move" role="group" aria-label="Walk">
          <button type="button" aria-label="Forward" {...hold('w')}>↑</button>
          <button type="button" aria-label="Step left" {...hold('a')}>←</button>
          <button type="button" aria-label="Back" {...hold('s')}>↓</button>
          <button type="button" aria-label="Step right" {...hold('d')}>→</button>
        </div>
        <div className="walk-look" role="group" aria-label="Turn">
          <button type="button" aria-label="Turn left" {...hold('arrowleft')}>↶</button>
          <button type="button" aria-label="Turn right" {...hold('arrowright')}>↷</button>
        </div>
        {!asPatient && target && <button type="button" className="primary" aria-label={target.id==='consult'?'Interview':target.id==='exam'?'Examine':'Use monitor'} aria-keyshortcuts="E" onClick={()=>activate.current(target.id)}>{target?.id==='consult'?'Interview':target.id==='exam'?'Examine':'Use monitor'}</button>}
      </div>}
  </section>;
}
