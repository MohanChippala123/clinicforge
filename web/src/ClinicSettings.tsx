import {useRef} from 'react';
import './clinicSettings.css';

export const defaults = {adaptive:false,stats:false,culling:true,scale:100, fps:0, fov:64, sensitivity:100, invert:false, map:true, reticle:true, still:false, stick:true};
export type Preferences = typeof defaults;
export const storageKey = 'preclinic.simulation.v1';

export function loadPreferences(): Preferences {
  try {
    const p = JSON.parse(localStorage.getItem(storageKey) || '{}');
    const valid = (n:number,min:number,max:number) => Number.isInteger(n) && n>=min && n<=max;
    return {
      adaptive:p.adaptive===true,stats:p.stats===true,culling:p.culling!==false,
      scale:p.scale===65?65:p.scale===125?125:defaults.scale,
      fps:[30,60].includes(p.fps)?p.fps:0,
      fov:valid(p.fov,50,90)?p.fov:64,
      sensitivity:valid(p.sensitivity,25,200)?p.sensitivity:100,
      invert:p.invert===true,map:p.map!==false,reticle:p.reticle!==false,still:p.still===true,stick:p.stick!==false
    };
  } catch {return defaults;}
}

export function ClinicSettings({value,change,clearKeys,saved}:{
  value:Preferences; change:(p:Preferences)=>void; clearKeys:()=>void; saved:boolean;
}) {
  const panel=useRef<HTMLDialogElement>(null);
  const set=(patch:Partial<Preferences>)=>change({...value,...patch});
  const slider=(key:'fov'|'sensitivity',name:string,min:number,max:number,unit:string)=>
    <label className="sim-range"><span>{name}</span><output>{value[key]}{unit}</output>
      <input aria-label={name} type="range" min={min} max={max} step={key==='fov'?1:5}
        value={value[key]} onChange={e=>set({[key]:e.target.valueAsNumber})}/></label>;
  const toggle=(key:'adaptive'|'stats'|'map'|'reticle'|'invert'|'still'|'stick',name:string)=>
    <label className="sim-option">{name}<input type="checkbox" role="switch" checked={value[key]}
      onChange={e=>set({[key]:e.target.checked})}/></label>;
  return <>
    <button className="walk-fullscreen sim-trigger" type="button" aria-label="Settings" aria-haspopup="dialog"
      onClick={()=>{clearKeys();panel.current?.showModal()}}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M3 7h4m6 0h8M3 17h9m6 0h3"/><circle cx="10" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>
      </svg><span>Settings</span>
    </button>
    <dialog ref={panel} className="sim-settings" aria-labelledby="sim-title" onKeyDown={e=>e.stopPropagation()}>
      <div className="sim-heading"><h2 id="sim-title">Simulation settings</h2>
        <button type="button" aria-label="Close settings" onClick={()=>panel.current?.close()}>×</button></div>
      <div className="sim-body">
        <fieldset><legend>Graphics</legend>
          <div className="sim-modes" role="group" aria-label="Graphics quality">
            {([[65,'Low'],[100,'Medium'],[125,'High']] as const).map(([scale,title])=>
              <button type="button" key={scale} aria-pressed={value.scale===scale} onClick={()=>set({scale})}>{title}</button>)}
          </div>
          <p aria-live="polite">{value.scale===125?'Sharper edges, soft floor reflections and richer daylight. Uses more GPU power.':value.scale===65?'Lower 3D resolution for smoother movement. Interface text stays sharp.':'Medium is the default. Choose Low if your computer struggles or High for more detail.'}</p>
          <label className="sim-option">Frame limit<select value={value.fps} onChange={e=>set({fps:Number(e.target.value)})}>
            <option value="0">Display refresh</option><option value="60">60 FPS</option><option value="30">30 FPS</option></select></label>
          {toggle('adaptive','Adaptive resolution')}
          {value.adaptive && <p>Adjusts 3D resolution from 70% to 100% to smooth slow frames. Lighting and textures stay the same.</p>}
          {toggle('stats','Performance overlay (F3)')}
          <label className="sim-option">Frustum culling
            <input type="checkbox" role="switch" disabled={value.scale===125}
              checked={value.scale!==125 && value.culling}
              onChange={e=>set({culling:e.target.checked})}/>
          </label>
          <p>{value.scale===125?'Culling stays off on High.':'Skip rooms and objects outside your view. Applies to Low and Medium.'}</p>
          {slider('fov','Field of view',50,90,'°')}
        </fieldset>
        <fieldset><legend>Camera &amp; controls</legend>
          {slider('sensitivity','Look sensitivity',25,200,'%')}
          {toggle('invert','Invert vertical drag')}
          <div className="touch-choice">{toggle('stick','Use thumbstick instead of arrows')}</div>
          {toggle('still','Reduce patient motion')}
        </fieldset>
        <fieldset><legend>On-screen guides</legend>
          {toggle('map','Minimap')}{toggle('reticle','Center crosshair')}
        </fieldset>
        <p role="status">{saved?'Changes apply immediately and save on this device.':'Storage unavailable. Changes apply for this visit.'}</p>
      </div>
      <div className="sim-footer"><button type="button" onClick={()=>change(defaults)}>Restore defaults</button>
        <button type="button" onClick={()=>panel.current?.close()}>Done</button></div>
    </dialog>
  </>;
}
