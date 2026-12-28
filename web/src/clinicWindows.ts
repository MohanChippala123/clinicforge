import * as T from 'three';

// The three privacy panes have separate, flat image inserts in front of
// the glass. Reuse the consultation garden panorama already decoded by glTF.
export function refineWindows(root: T.Object3D, high:T.Uniform<boolean>): void {
  const garden = root.getObjectByName('Mesh_261');
  if (!(garden instanceof T.Mesh) || !(garden.material instanceof T.MeshBasicMaterial)) return;
  const source = garden.material.map?.image as ImageBitmap | undefined;
  if (!source?.width) return;

  // Adapt the garden to indoor exposure, lifting deep tree shadows with
  // reflected sky light while retaining the original panorama resolution.
  garden.material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      diffuseColor.rgb = 1.0 - exp(-2.35 * diffuseColor.rgb) + vec3(.048,.071,.085);
    `);
  };
  garden.material.needsUpdate = true;

  const panes = ['Mesh_243', 'Mesh_244', 'Mesh_245'];
  for (const [index, name] of panes.entries()) {
    const pane = root.getObjectByName(name);
    if (!(pane instanceof T.Mesh) || !(pane.material instanceof T.MeshBasicMaterial)) continue;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const context = canvas.getContext('2d');
    if (!context) continue;

    // Blur once at load. The lower band scatters more light for privacy.
    const width = Math.min(source.width, source.height * 1.6) * [.64,.86,.52][index];
    const height = width / 1.6;
    const left = (source.width - width) * [.13, .52, .85][index];
    context.filter = ['blur(3px) brightness(1.65) saturate(.72)','blur(5px) brightness(1.8) saturate(.58)','blur(2px) brightness(1.6) saturate(.84)'][index];
    context.drawImage(source, left, (source.height - height) * [.18,.56,.85][index], width, height, -25, -16, 562, 352);
    context.filter = 'none';
    const frost = context.createLinearGradient(0, 0, 0, canvas.height);
    frost.addColorStop(0, 'rgba(237,248,255,.48)');
    frost.addColorStop(.42, 'rgba(225,240,244,.16)');
    frost.addColorStop(.82, 'rgba(217,232,230,.76)');
    frost.addColorStop(1, 'rgba(206,219,216,.88)');
    context.fillStyle = frost;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.flipY = true;
    const material = pane.material.clone();
    material.map = map;
    material.toneMapped = false;
    // Reproject the garden onto a plane beyond the wall. Keep frost and
    // the reflected ceiling panels fixed to the interior side of the glass.
    material.onBeforeCompile=shader=>{
      shader.uniforms.highWindow=high;
      shader.uniforms.gardenView={value:garden.material.map};
      shader.uniforms.cropOffset={value:new T.Vector2([.15,.48,.77][index],.55)};
      shader.vertexShader='varying vec3 windowWorld;\n'+shader.vertexShader.replace(
        '#include <project_vertex>', '#include <project_vertex>\nwindowWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='uniform bool highWindow; uniform sampler2D gardenView; uniform vec2 cropOffset; varying vec3 windowWorld;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        if(highWindow){
          vec3 sight=normalize(windowWorld-cameraPosition);
          float side=sign(windowWorld.x);
          vec2 angle=sight.zy/max(.32,abs(sight.x));
          vec2 uv=cropOffset+vec2(-side,1.)*(.075*angle+.21*(vMapUv-.5));
          vec3 view=texture2D(gardenView,clamp(uv,.01,.99),1.8).rgb;
          float clearBand=smoothstep(.24,.73,vMapUv.y);
          vec3 outdoor=1.-exp(-view*3.7)+vec3(.115,.16,.18);
          diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,.15+.69*clearBand);
          vec2 ceiling=windowWorld.zy+angle*2.65;
          vec2 edge=abs(ceiling-vec2(sign(windowWorld.z)*4.7,2.96));
          float panel=(1.-smoothstep(.52,.62,edge.x))*(1.-smoothstep(.04,.12,edge.y));
          diffuseColor.rgb+=vec3(.13,.135,.13)*panel+.09*pow(1.-abs(sight.x),3.);
        }`);
    };
    pane.material = material;
  }
}
