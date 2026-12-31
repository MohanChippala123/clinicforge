import{i as e,n as t,r as n,t as r}from"./index-kWqeQ2qn.js";var i=e(),a=n();function o({id:e,patient:t,restore:n}){let r=`preclinic.notes.`+e,[o,s]=(0,i.useState)(!1),[c,l]=(0,i.useState)(!0),[u,d]=(0,i.useState)(()=>{try{return sessionStorage.getItem(r)||``}catch{return``}}),f=()=>{s(!1),n()};return(0,a.jsxs)(`aside`,{className:`case-notes`,"aria-label":`Case notes`,onKeyDown:e=>{e.key===`Escape`&&o&&(e.preventDefault(),e.stopPropagation(),f())},children:[(0,a.jsxs)(`button`,{type:`button`,className:`notes-tab`,"aria-label":`Case notes`,"aria-expanded":o,onClick:()=>o?f():s(!0),title:`Case notes`,children:[(0,a.jsxs)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,"aria-hidden":`true`,children:[(0,a.jsx)(`rect`,{x:`5`,y:`3`,width:`15`,height:`18`,rx:`2`}),(0,a.jsx)(`path`,{d:`M3 8h4M3 12h4M3 16h4M10 8h7M10 12h6`})]}),`Notes`]}),o&&(0,a.jsxs)(`div`,{className:`notes-sheet`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`strong`,{children:t}),(0,a.jsx)(`button`,{type:`button`,onClick:f,"aria-label":`Close notes`,children:`×`})]}),(0,a.jsx)(`textarea`,{"aria-label":`My case notes`,autoFocus:!0,value:u,placeholder:`What stood out?
What might explain it?
What should I check next?`,onChange:e=>{let t=e.target.value;d(t);try{t?sessionStorage.setItem(r,t):sessionStorage.removeItem(r),l(!0)}catch{l(!1)}}}),(0,a.jsx)(`small`,{children:c?`This tab only · Not graded`:`Storage unavailable · Copy before leaving`})]})]})}function s(){let e=0,t=0,n=0,r=0;return{get scale(){return 1-r*.1},reset(){e=t=n=r=0},sample(i,a){let o=i-e;if(e=i,o<=0||o>250)return t=n=0,!1;if(t+=o,n++,t<2e3||n<10)return!1;let s=t/n,c=1e3/(a||60);t=n=0;let l=r;return s>c*1.25&&r<3?r++:s<=c*1.03&&r>0&&r--,l!==r}}}var c={lab:[-1,-1,`Lab`],plan:[1,-1,`Plan`],consult:[-1,1,`Consult`],exam:[1,1,`Exam`]};function l(e,t,n){if(!n)return``;let[r,i]=c[n],a=i*3.05;if(e*r>1.85&&t*i>0)return``;let o=[[e,t]];if(Math.abs(e)>1.85){let n=Math.sign(t)*3.05;o.push([Math.sign(e)*2.6,n],[0,n])}else Math.abs(t-a)>1.1&&o.push([0,t]);return o.push([0,a],[r*3.1,a]),o.map(e=>e.join(`,`)).join(` `)}function u({location:e,goal:t,marker:n,line:i,ready:o,jump:s,hidden:l}){return(0,a.jsxs)(`nav`,{className:`clinic-floorplan`,"aria-label":`Clinic map`,hidden:l,children:[(0,a.jsxs)(`svg`,{viewBox:`-9 -9 18 18`,"aria-hidden":`true`,children:[(0,a.jsx)(`rect`,{x:`-7.55`,y:`-8`,width:`15.1`,height:`16`,rx:`.32`,fill:`#23443f`}),r.map(({id:n})=>{let[r,i]=c[n];return(0,a.jsxs)(`g`,{transform:`scale(${r} ${i})`,children:[(0,a.jsx)(`path`,{d:`M1.65 0H7.55V8H1.65Z`,fill:n===t?`#286457`:n===e?`#40615b`:`#294942`}),(0,a.jsx)(`path`,{d:`M1.65 1.9V0H7.55V8H1.65V4.16`,fill:`none`,stroke:n===t?`#91f4c7`:`#86a8a0`,strokeWidth:`.18`,strokeLinejoin:`round`}),n===t&&(0,a.jsx)(`circle`,{cx:`3.1`,cy:`3.05`,r:`.61`,fill:`#b3ffdb`,stroke:`#102e28`,strokeWidth:`.23`})]},n)}),(0,a.jsx)(`polyline`,{ref:i,fill:`none`,stroke:`#adfbd3`,strokeWidth:`.27`,strokeDasharray:`.29 .55`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),(0,a.jsx)(`svg`,{className:`clinic-heading`,viewBox:`-9 -9 18 18`,"aria-hidden":`true`,children:(0,a.jsxs)(`g`,{ref:n,children:[(0,a.jsx)(`path`,{d:`M0 0L-1.55 -2.55Q0 -3.32 1.55 -2.55Z`,fill:`#ffcf7055`}),(0,a.jsx)(`path`,{d:`M0 -1.12L.86 .89L0 .55L-.86 .89Z`,fill:`#ffcb62`,stroke:`#0c2722`,strokeWidth:`.24`,strokeLinejoin:`round`})]})}),r.map(({id:n,name:r})=>{let[i,l,u]=c[n];return(0,a.jsx)(`button`,{type:`button`,disabled:!o,"aria-current":e===n?`location`:void 0,title:`Go to `+r,"aria-label":`Travel to `+r+(t===n?`, next task`:``),className:(i<0?`west`:`east`)+(l<0?` north`:` south`)+(t===n?` next`:``),onClick:()=>s(n),children:(0,a.jsx)(`span`,{children:u})},n)})]})}function d(e,t){let n=e.getContext(),r=n.getExtension(`EXT_disjoint_timer_query_webgl2`),i=null,a=r?`…`:`N/A`,o=performance.now(),s=0,c=`…`,l=-1/0,u=0,d=0,f=0,p=!1,m=0,h=0,g=0,_=!1,v;function y(){if(!v){let e=n.getExtension(`WEBGL_debug_renderer_info`);v=(e?String(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):``).match(/SwiftShader|llvmpipe|NVIDIA|Intel|AMD|Radeon|Apple|Adreno|Mali|PowerVR/i)?.[0]||`WebGL 2`}let e=u+` draws   `+d.toLocaleString(`en-US`)+` tris
Culling `+(p?`ON`:`OFF`)+`   `+f+` culled`,i=r&&a!==`N/A`?`   GPU `+a:``;t.textContent=c+` FPS`+i+`
`+e+`
`+n.drawingBufferWidth+` × `+n.drawingBufferHeight+`   `+v+`
Slowest frame  `+(g?g.toFixed(1)+` ms`:`—`)}function b(e){r&&i&&(n.getParameter(r.GPU_DISJOINT_EXT)?(n.deleteQuery(i),i=null,a=`N/A`,_=!0):n.getQueryParameter(i,n.QUERY_RESULT_AVAILABLE)&&(a=(n.getQueryParameter(i,n.QUERY_RESULT)/1e6).toFixed(1)+` ms`,n.deleteQuery(i),i=null,_=!0)),e-o>=500&&(c=s?String(Math.round(s*1e3/(e-o))):`Idle · 0`,g=h,h=0,o=e,s=0,_=!0),_&&=(y(),!1)}return{tick:b,begin(e){return m&&e-m<500&&(h=Math.max(h,e-m)),m=e,!r||i||e-l<500||(l=e,i=n.createQuery(),!i)?!1:(n.beginQuery(r.TIME_ELAPSED_EXT,i),!0)},end(t,i,a){r&&t&&n.endQuery(r.TIME_ELAPSED_EXT),s++,u=e.info.render.calls,d=e.info.render.triangles,f=i,p=a,v||y()},dispose(){i&&n.deleteQuery(i)}}}var f={adaptive:!1,stats:!1,culling:!0,scale:100,fps:0,fov:64,sensitivity:100,invert:!1,map:!0,reticle:!0,still:!1,stick:!0},p=`preclinic.simulation.v1`;function m(){try{let e=JSON.parse(localStorage.getItem(`preclinic.simulation.v1`)||`{}`),t=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;return{adaptive:e.adaptive===!0,stats:e.stats===!0,culling:e.culling!==!1,scale:e.scale===65?65:e.scale===125?125:f.scale,fps:[30,60].includes(e.fps)?e.fps:0,fov:t(e.fov,50,90)?e.fov:64,sensitivity:t(e.sensitivity,25,200)?e.sensitivity:100,invert:e.invert===!0,map:e.map!==!1,reticle:e.reticle!==!1,still:e.still===!0,stick:e.stick!==!1}}catch{return f}}function h({value:e,change:t,clearKeys:n,saved:r}){let o=(0,i.useRef)(null),s=n=>t({...e,...n}),c=(t,n,r,i,o)=>(0,a.jsxs)(`label`,{className:`sim-range`,children:[(0,a.jsx)(`span`,{children:n}),(0,a.jsxs)(`output`,{children:[e[t],o]}),(0,a.jsx)(`input`,{"aria-label":n,type:`range`,min:r,max:i,step:t===`fov`?1:5,value:e[t],onChange:e=>s({[t]:e.target.valueAsNumber})})]}),l=(t,n)=>(0,a.jsxs)(`label`,{className:`sim-option`,children:[n,(0,a.jsx)(`input`,{type:`checkbox`,role:`switch`,checked:e[t],onChange:e=>s({[t]:e.target.checked})})]});return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`button`,{className:`walk-fullscreen sim-trigger`,type:`button`,title:`Settings`,"aria-label":`Settings`,"aria-haspopup":`dialog`,onClick:()=>{n(),o.current?.showModal()},children:[(0,a.jsxs)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,a.jsx)(`path`,{d:`M3 7h4m6 0h8M3 17h9m6 0h3`}),(0,a.jsx)(`circle`,{cx:`10`,cy:`7`,r:`3`}),(0,a.jsx)(`circle`,{cx:`15`,cy:`17`,r:`3`})]}),(0,a.jsx)(`span`,{children:`Settings`})]}),(0,a.jsxs)(`dialog`,{ref:o,className:`sim-settings`,"aria-labelledby":`sim-title`,onKeyDown:e=>e.stopPropagation(),children:[(0,a.jsxs)(`div`,{className:`sim-heading`,children:[(0,a.jsx)(`h2`,{id:`sim-title`,children:`Simulation settings`}),(0,a.jsx)(`button`,{type:`button`,"aria-label":`Close settings`,onClick:()=>o.current?.close(),children:`×`})]}),(0,a.jsxs)(`div`,{className:`sim-body`,children:[(0,a.jsxs)(`fieldset`,{children:[(0,a.jsx)(`legend`,{children:`Graphics`}),(0,a.jsx)(`div`,{className:`sim-modes`,role:`group`,"aria-label":`Graphics quality`,children:[[65,`Low`],[100,`Medium`],[125,`High`]].map(([t,n])=>(0,a.jsx)(`button`,{type:`button`,"aria-pressed":e.scale===t,onClick:()=>s({scale:t}),children:n},t))}),(0,a.jsx)(`p`,{"aria-live":`polite`,children:e.scale===125?`Sharper edges, richer daylight and soft reflections. Uses more GPU power.`:e.scale===65?`Smoother movement at lower resolution. Text stays sharp.`:`Balanced detail and performance. Choose Low if movement feels slow.`}),(0,a.jsxs)(`label`,{className:`sim-option`,children:[`Frame limit`,(0,a.jsxs)(`select`,{value:e.fps,onChange:e=>s({fps:Number(e.target.value)}),children:[(0,a.jsx)(`option`,{value:`0`,children:`Display refresh`}),(0,a.jsx)(`option`,{value:`60`,children:`60 FPS`}),(0,a.jsx)(`option`,{value:`30`,children:`30 FPS`})]})]}),l(`adaptive`,`Adaptive resolution`),e.adaptive&&(0,a.jsx)(`p`,{children:`Scales the scene between 70% and 100% to steady the frame rate.`}),l(`stats`,`Performance overlay (F3)`),(0,a.jsxs)(`label`,{className:`sim-option`,children:[`Frustum culling`,(0,a.jsx)(`input`,{type:`checkbox`,role:`switch`,disabled:e.scale===125,checked:e.scale!==125&&e.culling,onChange:e=>s({culling:e.target.checked})})]}),(0,a.jsx)(`p`,{children:e.scale===125?`Culling stays off on High.`:`Skip objects outside your view to reduce GPU load.`})]}),(0,a.jsxs)(`fieldset`,{children:[(0,a.jsx)(`legend`,{children:`Camera & controls`}),c(`fov`,`Field of view`,50,90,`°`),c(`sensitivity`,`Look sensitivity`,25,200,`%`),l(`invert`,`Invert vertical drag`),(0,a.jsx)(`div`,{className:`touch-choice`,children:l(`stick`,`Use thumbstick instead of arrows`)}),l(`still`,`Reduce patient motion`)]}),(0,a.jsxs)(`fieldset`,{children:[(0,a.jsx)(`legend`,{children:`On-screen guides`}),l(`map`,`Minimap`),l(`reticle`,`Center crosshair`)]}),(0,a.jsx)(`p`,{role:`status`,children:r?`Saved on this device.`:`Storage unavailable. Changes apply for this visit.`})]}),(0,a.jsxs)(`div`,{className:`sim-footer`,children:[(0,a.jsx)(`button`,{type:`button`,onClick:()=>t(f),children:`Restore defaults`}),(0,a.jsx)(`button`,{type:`button`,onClick:()=>o.current?.close(),children:`Done`})]})]})]})}var g=`attached`,_=1e3,v=1001,y=1002,b=1003,x=1004,S=1005,C=1006,w=1007,T=1008,E=1009,D=1010,O=1011,k=1012,A=1013,j=1014,M=1015,N=1016,ee=1017,P=1018,te=1020,ne=35902,re=35899,ie=1021,ae=1022,F=1023,oe=1026,se=1027,I=1028,ce=1029,le=1030,L=1031,ue=1033,de=33776,fe=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,De=37809,Oe=37810,ke=37811,Ae=37812,je=37813,R=37814,Me=37815,Ne=37816,Pe=37817,z=37818,Fe=37819,B=37820,V=37821,Ie=36492,Le=36494,Re=36495,ze=36283,Be=36284,Ve=36285,He=36286,Ue=2201,We=2202,Ge=2300,Ke=2301,qe=2302,Je=2303,Ye=2400,Xe=2401,Ze=2402,Qe=2500,$e=2501,et=3200,tt=`srgb`,nt=`srgb-linear`,rt=`linear`,it=`srgb`,at=7680,ot=35044,st=2e3;function ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ut(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function dt(){let e=ut(`canvas`);return e.style.display=`block`,e}var ft={};function pt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ht(...e){let t=e.join(` `);t in ft||(ft[t]=!0,H(...e))}function gt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _t={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bt=1234567,xt=Math.PI/180,St=180/Math.PI;function Ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yt[e&255]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+`-`+yt[t&255]+yt[t>>8&255]+`-`+yt[t>>16&15|64]+yt[t>>24&255]+`-`+yt[n&63|128]+yt[n>>8&255]+`-`+yt[n>>16&255]+yt[n>>24&255]+yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Et(e,t,n){return e===t?0:(n-e)/(t-e)}function Dt(e,t,n){return(1-n)*e+n*t}function Ot(e,t,n,r){return Dt(e,t,1-Math.exp(-n*r))}function kt(e,t=1){return t-Math.abs(wt(e,t*2)-t)}function At(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function jt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Nt(e,t){return e+Math.random()*(t-e)}function Pt(e){return e*(.5-Math.random())}function Ft(e){e!==void 0&&(bt=e);let t=bt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function It(e){return e*xt}function Lt(e){return e*St}function Rt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function zt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Vt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ht(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ut(e,t){if(t.constructor===Float32Array)return e;let n=Ht(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Wt(e,t){if(t.constructor===Float32Array)return e;let n=Ht(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Gt={DEG2RAD:xt,RAD2DEG:St,generateUUID:Ct,clamp:W,euclideanModulo:wt,mapLinear:Tt,inverseLerp:Et,lerp:Dt,damp:Ot,pingpong:kt,smoothstep:At,smootherstep:jt,randInt:Mt,randFloat:Nt,randFloatSpread:Pt,seededRandom:Ft,degToRad:It,radToDeg:Lt,isPowerOfTwo:Rt,ceilPowerOfTwo:zt,floorPowerOfTwo:Bt,setQuaternionFromProperEuler:Vt,normalize:Wt,denormalize:Ut},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qt.copy(this).projectOnVector(e),this.sub(qt)}reflect(e){return this.sub(qt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qt=new K,Jt=new Kt,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ht(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Yt.makeScale(e,t)),this}rotate(e){return ht(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Yt.makeRotation(-e)),this}translate(e,t){return ht(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Yt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yt=new q,Xt=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zt=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qt(){let e={enabled:!0,workingColorSpace:nt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=en(e.r),e.g=en(e.g),e.b=en(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tn(e.r),e.g=tn(e.g),e.b=tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?rt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[nt]:{primaries:t,whitePoint:r,transfer:rt,toXYZ:Xt,fromXYZ:Zt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:t,whitePoint:r,transfer:it,toXYZ:Xt,fromXYZ:Zt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),e}var $t=Qt();function en(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nn,rn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nn===void 0&&(nn=ut(`canvas`)),nn.width=e.width,nn.height=e.height;let t=nn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ut(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=en(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(en(t[e]/255)*255):t[e]=en(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},an=0,on=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=Ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sn(r[t].image)):e.push(sn(r[t]))}else e=sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var cn=0,ln=new K,un=class e extends vt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=v,i=v,a=C,o=T,s=F,c=E,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cn++}),this.uuid=Ct(),this.name=``,this.source=new on(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ln).x}get height(){return this.source.getSize(ln).y}get depth(){return this.source.getSize(ln).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _:e.x-=Math.floor(e.x);break;case v:e.x=e.x<0?0:1;break;case y:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _:e.y-=Math.floor(e.y);break;case v:e.y=e.y<0?0:1;break;case y:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null,un.DEFAULT_MAPPING=300,un.DEFAULT_ANISOTROPY=1;var dn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fn=class extends vt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:C,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new un({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:C,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new on(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pn=class extends fn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=b,this.minFilter=b,this.wrapR=v,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=b,this.minFilter=b,this.wrapR=v,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gn.setFromMatrixColumn(e,0).length(),i=1/gn.setFromMatrixColumn(e,1).length(),a=1/gn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vn,e,yn)}lookAt(e,t,n){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),bn.crossVectors(n,Sn),bn.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),bn.crossVectors(n,Sn)),bn.normalize(),xn.crossVectors(Sn,bn),r[0]=bn.x,r[4]=xn.x,r[8]=Sn.x,r[1]=bn.y,r[5]=xn.y,r[9]=Sn.y,r[2]=bn.z,r[6]=xn.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gn.set(r[0],r[1],r[2]).length(),o=gn.set(r[4],r[5],r[6]).length(),s=gn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_n.copy(this);let c=1/a,l=1/o,u=1/s;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=l,_n.elements[5]*=l,_n.elements[6]*=l,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gn=new K,_n=new J,vn=new K(0,0,0),yn=new K(1,1,1),bn=new K,xn=new K,Sn=new K,Cn=new J,wn=new Kt,Tn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wn.setFromEuler(this),this.setFromQuaternion(wn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER=`XYZ`;var En=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Dn=0,On=new K,kn=new Kt,An=new J,jn=new K,Mn=new K,Nn=new K,Pn=new Kt,Fn=new K(1,0,0),In=new K(0,1,0),Ln=new K(0,0,1),Rn={type:`added`},zn={type:`removed`},Bn={type:`childadded`,child:null},Vn={type:`childremoved`,child:null},Hn=class e extends vt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dn++}),this.uuid=Ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Tn,r=new Kt,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new q}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new En,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kn.setFromAxisAngle(e,t),this.quaternion.multiply(kn),this}rotateOnWorldAxis(e,t){return kn.setFromAxisAngle(e,t),this.quaternion.premultiply(kn),this}rotateX(e){return this.rotateOnAxis(Fn,e)}rotateY(e){return this.rotateOnAxis(In,e)}rotateZ(e){return this.rotateOnAxis(Ln,e)}translateOnAxis(e,t){return On.copy(e).applyQuaternion(this.quaternion),this.position.add(On.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fn,e)}translateY(e){return this.translateOnAxis(In,e)}translateZ(e){return this.translateOnAxis(Ln,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jn.copy(e):jn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Mn,jn,this.up):An.lookAt(jn,Mn,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),kn.setFromRotationMatrix(An),this.quaternion.premultiply(kn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,e,Nn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,Pn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Hn.DEFAULT_UP=new K(0,1,0),Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends Hn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Wn={type:`move`},Gn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},qn={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function Yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=$t.workingColorSpace){return this.r=e,this.g=t,this.b=n,$t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=$t.workingColorSpace){if(e=wt(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Yn(i,r,e+1/3),this.g=Yn(i,r,e),this.b=Yn(i,r,e-1/3)}return $t.colorSpaceToWorking(this,r),this}setStyle(e,t=tt){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=Kn[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}copyLinearToSRGB(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return $t.workingToColorSpace(Xn.copy(this),e),Math.round(W(Xn.r*255,0,255))*65536+Math.round(W(Xn.g*255,0,255))*256+Math.round(W(Xn.b*255,0,255))}getHexString(e=tt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$t.workingColorSpace){$t.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,r=Xn.g,i=Xn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=$t.workingColorSpace){return $t.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=tt){$t.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,r=Xn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Jn);let n=Dt(qn.h,Jn.h,t),r=Dt(qn.s,Jn.s,t),i=Dt(qn.l,Jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Y;Y.NAMES=Kn;var Zn=class extends Hn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new K,$n=new K,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new dn,lr=new dn,ur=new dn,dr=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Qn.subVectors(r,t),$n.subVectors(n,t),er.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot($n),s=Qn.dot(er),c=$n.dot($n),l=$n.dot(er),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tr)!==null&&tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tr.x),s.addScaledVector(a,tr.y),s.addScaledVector(o,tr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cr.setScalar(0),lr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(e,t),lr.fromBufferAttribute(e,n),ur.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cr,i.x),a.addScaledVector(lr,i.y),a.addScaledVector(ur,i.z),a}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),$n.subVectors(e,t),Qn.cross($n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Qn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nr.subVectors(r,n),rr.subVectors(i,n),ar.subVectors(e,n);let s=nr.dot(ar),c=rr.dot(ar);if(s<=0&&c<=0)return t.copy(n);or.subVectors(e,r);let l=nr.dot(or),u=rr.dot(or);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nr,a);sr.subVectors(e,i);let f=nr.dot(sr),p=rr.dot(sr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ir.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ir,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mr):mr.fromBufferAttribute(r,t),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Cr.subVectors(this.max,Sr),gr.subVectors(e.a,Sr),_r.subVectors(e.b,Sr),vr.subVectors(e.c,Sr),yr.subVectors(_r,gr),br.subVectors(vr,_r),xr.subVectors(gr,vr);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-xr.z,xr.y,yr.z,0,-yr.x,br.z,0,-br.x,xr.z,0,-xr.x,-yr.y,yr.x,0,-br.y,br.x,0,-xr.y,xr.x,0];return!Er(t,gr,_r,vr,Cr)||(t=[1,0,0,0,1,0,0,0,1],!Er(t,gr,_r,vr,Cr))?!1:(wr.crossVectors(yr,br),t=[wr.x,wr.y,wr.z],Er(t,gr,_r,vr,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new K,new K,new K,new K,new K,new K,new K,new K],mr=new K,hr=new fr,gr=new K,_r=new K,vr=new K,yr=new K,br=new K,xr=new K,Sr=new K,Cr=new K,wr=new K,Tr=new K;function Er(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tr.fromArray(e,a);let o=i.x*Math.abs(Tr.x)+i.y*Math.abs(Tr.y)+i.z*Math.abs(Tr.z),s=t.dot(Tr),c=n.dot(Tr),l=r.dot(Tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Dr=Or();function Or(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function kr(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),Dr.floatView[0]=e;let t=Dr.uint32View[0],n=t>>23&511;return Dr.baseTable[n]+((t&8388607)>>Dr.shiftTable[n])}function Ar(e){let t=e>>10;return Dr.uint32View[0]=Dr.mantissaTable[Dr.offsetTable[t]+(e&1023)]+Dr.exponentTable[t],Dr.floatView[0]}var jr=class{static toHalfFloat(e){return kr(e)}static fromHalfFloat(e){return Ar(e)}},Mr=new K,Nr=new G,Pr=0,Fr=class extends vt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ot,this.updateRanges=[],this.gpuType=M,this.version=0,this._normalizationScale=e===void 0?void 0:Ht(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Wt(e,this.array):Math.round(e*t)}},Ir=class extends Fr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lr=class extends Fr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Rr=class extends Fr{constructor(e,t,n){super(new Float32Array(e),t,n)}},zr=new fr,Br=new K,Vr=new K,Hr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?zr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Br,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Vr)),this.expandByPoint(Br.copy(e.center).sub(Vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ur=0,Wr=new J,Gr=new Hn,Kr=new K,qr=new fr,Jr=new fr,Yr=new K,Xr=class e extends vt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ur++}),this.uuid=Ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ct(e)?Lr:Ir)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wr.makeRotationFromQuaternion(e),this.applyMatrix4(Wr),this}rotateX(e){return Wr.makeRotationX(e),this.applyMatrix4(Wr),this}rotateY(e){return Wr.makeRotationY(e),this.applyMatrix4(Wr),this}rotateZ(e){return Wr.makeRotationZ(e),this.applyMatrix4(Wr),this}translate(e,t,n){return Wr.makeTranslation(e,t,n),this.applyMatrix4(Wr),this}scale(e,t,n){return Wr.makeScale(e,t,n),this.applyMatrix4(Wr),this}lookAt(e){return Gr.lookAt(e),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Rr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qr.setFromBufferAttribute(n),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,qr.min),this.boundingBox.expandByPoint(Yr),Yr.addVectors(this.boundingBox.max,qr.max),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(qr.min),this.boundingBox.expandByPoint(qr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(qr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Yr.addVectors(qr.min,Jr.min),qr.expandByPoint(Yr),Yr.addVectors(qr.max,Jr.max),qr.expandByPoint(Yr)):(qr.expandByPoint(Jr.min),qr.expandByPoint(Jr.max))}qr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Yr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Yr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Yr.fromBufferAttribute(a,t),o&&(Kr.fromBufferAttribute(e,t),Yr.add(Kr)),r=Math.max(r,n.distanceToSquared(Yr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Fr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Fr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yr.fromBufferAttribute(e,t),Yr.normalize(),e.setXYZ(t,Yr.x,Yr.y,Yr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Fr(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ot,this.updateRanges=[],this.version=0,this.uuid=Ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ct()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var $r=new K,ei=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ht(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix4(e),this.setXYZ(t,$r.x,$r.y,$r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyNormalMatrix(e),this.setXYZ(t,$r.x,$r.y,$r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.transformDirection(e),this.setXYZ(t,$r.x,$r.y,$r.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){pt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Fr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Wt(e,this.data.array):Math.round(e*t)}},ti=new K,ni=new K,ri=new q,ii=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ti.subVectors(n,t).cross(ni.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ti),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ri.getNormalMatrix(e),r=this.coplanarPoint(ti).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ai=0,oi=class extends vt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=Ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=at,this.stencilZFail=at,this.stencilZPass=at,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ii().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},si=new K,ci=new K,li=new K,ui=new K,di=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ci.copy(e).add(t).multiplyScalar(.5),li.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ci);let i=e.distanceTo(t)*.5,a=-this.direction.dot(li),o=ui.dot(this.direction),s=-ui.dot(li),c=ui.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ci).addScaledVector(li,d),f}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,F=j-ee*N,oe=M-P*N,se=F*ae-oe*ie,I=ne*oe-re*F,ce=ie*re-ae*ne;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let L=te*(se*D+I*A+ce*N);return(le>0?L<0:L>0)?null:this.at(L/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pi=new J,mi=new di,hi=new Hr,gi=new K,_i=new K,vi=new K,yi=new K,bi=new K,xi=new K,Si=new K,Ci=new K,X=class extends Hn{constructor(e=new Xr,t=new fi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(bi.fromBufferAttribute(s,e),a?xi.addScaledVector(bi,r):xi.addScaledVector(bi.sub(t),r))}t.add(xi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(i),mi.copy(e.ray).recast(e.near),hi.containsPoint(mi.origin)===!1&&(mi.intersectSphere(hi,gi)===null||mi.origin.distanceToSquared(gi)>(e.far-e.near)**2)||(pi.copy(i).invert(),mi.copy(e.ray).applyMatrix4(pi),(n.boundingBox===null||mi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ci.copy(s),Ci.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ci);return l<n.near||l>n.far?null:{distance:l,point:Ci.clone(),object:e}}function Ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_i),e.getVertexPosition(c,vi),e.getVertexPosition(l,yi);let u=wi(e,t,n,r,_i,vi,yi,Si);if(u){let e=new K;dr.getBarycoord(Si,_i,vi,yi,e),i&&(u.uv=dr.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=dr.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=dr.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};dr.getNormal(_i,vi,yi,t.normal),u.face=t,u.barycoord=e}return u}var Ei=new dn,Di=new dn,Oi=new dn,ki=new dn,Ai=new J,ji=new K,Mi=new Hr,Ni=new J,Pi=new di,Fi=class extends X{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=g,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ji),this.boundingBox.expandByPoint(ji)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ji),this.boundingSphere.expandByPoint(ji)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mi.copy(this.boundingSphere),Mi.applyMatrix4(r),e.ray.intersectsSphere(Mi)!==!1&&(Ni.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Ni),(this.boundingBox===null||Pi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Pi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Di.fromBufferAttribute(r.attributes.skinIndex,e),Oi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ei.copy(t),t.set(0,0,0,0)):(Ei.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ei.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Oi.getComponent(e);if(r!==0){let i=Di.getComponent(e);Ai.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ki.copy(Ei).applyMatrix4(Ai),r)}}return t.isVector4&&(t.w=Ei.w),t.applyMatrix4(this.bindMatrixInverse)}},Ii=class extends Hn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Li=class extends un{constructor(e=null,t=1,n=1,r,i,a,o,s,c=b,l=b,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ri=new J,zi=new J,Bi=class e{constructor(e=[],t=[]){this.uuid=Ct(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:zi;Ri.multiplyMatrices(i,t[r]),Ri.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Li(t,e,e,F,M);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new Ii),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Vi=class extends Fr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hi=new J,Ui=new J,Wi=[],Gi=new fr,Ki=new J,qi=new X,Ji=new Hr,Yi=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ki)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),Gi.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Gi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),Ji.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(Ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),e.ray.intersectsSphere(Ji)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Hi),Ui.multiplyMatrices(n,Hi),qi.matrixWorld=Ui,qi.raycast(e,Wi);for(let e=0,n=Wi.length;e<n;e++){let n=Wi[e];n.instanceId=i,n.object=this,t.push(n)}Wi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(r*this.count),r,this.count,I,M));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xi=new Hr,Zi=new G(.5,.5),Qi=new K,$i=class{constructor(e=new ii,t=new ii,n=new ii,r=new ii,i=new ii,a=new ii){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=st,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476+Zi.distanceTo(e.center),Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Qi.x=r.normal.x>0?e.max.x:e.min.x,Qi.y=r.normal.y>0?e.max.y:e.min.y,Qi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ea=new J,ta=class e{constructor(){this.coordinateSystem=st,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ea.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new $i),n[e].setFromProjectionMatrix(ea,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},na=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ra=new K,ia=new K,aa=new J,oa=new di,sa=new Hr,ca=new K,la=new K,ua=class extends Hn{constructor(e=new Xr,t=new na){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ra.fromBufferAttribute(t,e-1),ia.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ra.distanceTo(ia);e.setAttribute(`lineDistance`,new Rr(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=i,e.ray.intersectsSphere(sa)===!1)return;aa.copy(r).invert(),oa.copy(e.ray).applyMatrix4(aa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=da(this,e,oa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=da(this,e,oa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=da(this,e,oa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=da(this,e,oa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function da(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ra.fromBufferAttribute(s,i),ia.fromBufferAttribute(s,a),n.distanceSqToSegment(ra,ia,ca,la)>r)return;ca.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ca);if(!(c<t.near||c>t.far))return{distance:c,point:la.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fa=new K,pa=new K,ma=class extends ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+fa.distanceTo(pa);e.setAttribute(`lineDistance`,new Rr(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ha=class extends ua{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ga=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_a=new J,va=new di,ya=new Hr,ba=new K,xa=class extends Hn{constructor(e=new Xr,t=new ga){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ya.radius+=i,e.ray.intersectsSphere(ya)===!1)return;_a.copy(r).invert(),va.copy(e.ray).applyMatrix4(_a);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ba.fromBufferAttribute(l,n),Sa(ba,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ba.fromBufferAttribute(l,a),Sa(ba,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sa(e,t,n,r,i,a,o){let s=va.distanceSqToPoint(e);if(s<n){let n=new K;va.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends un{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends un{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ta=class extends un{constructor(e,t,n=j,r,i,a,o=b,s=b,c,l=oe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new on(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends Ta{constructor(e,t=j,n=301,r,i,a=b,o=b,s,c=oe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oa=class e extends Xr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Rr(c,3)),this.setAttribute(`normal`,new Rr(l,3)),this.setAttribute(`uv`,new Rr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ka=class e extends Xr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Rr(a,3)),this.setAttribute(`normal`,new Rr(o,3)),this.setAttribute(`uv`,new Rr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Aa=class e extends Xr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Rr(u,3)),this.setAttribute(`normal`,new Rr(d,3)),this.setAttribute(`uv`,new Rr(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ma=class extends ja{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends Ma{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Pa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Fa=new K,Ia=new K,La=new Pa,Ra=new Pa,za=new Pa,Ba=class extends ja{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ia.subVectors(r[0],r[1]).add(r[0]),c=Ia);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Fa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Fa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),La.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ra.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),za.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(La.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ra.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),za.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(La.calc(s),Ra.calc(s),za.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Va(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ha(e,t){let n=1-e;return n*n*t}function Ua(e,t){return 2*(1-e)*e*t}function Wa(e,t){return e*e*t}function Ga(e,t,n,r){return Ha(e,t)+Ua(e,n)+Wa(e,r)}function Ka(e,t){let n=1-e;return n*n*n*t}function qa(e,t){let n=1-e;return 3*n*n*e*t}function Ja(e,t){return 3*(1-e)*e*e*t}function Ya(e,t){return e*e*e*t}function Xa(e,t,n,r,i){return Ka(e,t)+qa(e,n)+Ja(e,r)+Ya(e,i)}var Za=class extends ja{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,r.x,i.x,a.x,o.x),Xa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends ja{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,r.x,i.x,a.x,o.x),Xa(e,r.y,i.y,a.y,o.y),Xa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends ja{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends ja{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends ja{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ga(e,r.x,i.x,a.x),Ga(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ja{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ga(e,r.x,i.x,a.x),Ga(e,r.y,i.y,a.y),Ga(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends ja{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Va(o,s.x,c.x,l.x,u.x),Va(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},io=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:Ba,CubicBezierCurve:Za,CubicBezierCurve3:Qa,EllipseCurve:Ma,LineCurve:$a,LineCurve3:eo,QuadraticBezierCurve:to,QuadraticBezierCurve3:no,SplineCurve:ro}),ao=class extends ja{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new io[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},oo=class extends ao{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $a(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new to(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Za(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ro([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ma(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},so=class extends oo{constructor(e){super(e),this.uuid=Ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new oo().fromJSON(n))}return this}};function co(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=_o(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fo(a,o,n,s,c,l,0),o}function lo(e,t,n,r,i){let a;if(i===Vo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ro(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ro(i/r|0,e[i],e[i+1],a);return a&&Ao(a,a.next)&&(zo(a),a=a.next),a}function uo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ao(n,n.next)||ko(n.prev,n,n.next)===0)){if(zo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&So(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mo(e,r,i,a):po(e))t.push(c.i,e.i,l.i),zo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ho(uo(e),t),fo(e,t,n,r,i,a,2)):o===2&&go(e,t,n,r,i,a):fo(uo(e),t,n,r,i,a,1);break}}}function po(e){let t=e.prev,n=e,r=e.next;if(ko(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Do(i,s,a,c,o,l,m.x,m.y)&&ko(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ko(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wo(p,m,t,n,r),v=wo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Do(s,u,c,d,l,f,y.x,y.y)&&ko(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Do(s,u,c,d,l,f,b.x,b.y)&&ko(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Do(s,u,c,d,l,f,y.x,y.y)&&ko(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Do(s,u,c,d,l,f,b.x,b.y)&&ko(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ho(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ao(r,i)&&jo(r,n,n.next,i)&&Fo(r,i)&&Fo(i,r)&&(t.push(r.i,n.i,i.i),zo(n),zo(n.next),n=e=i),n=n.next}while(n!==e);return uo(n)}function go(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Oo(o,e)){let s=Lo(o,e);o=uo(o,o.next),s=uo(s,s.next),fo(o,t,n,r,i,a,0),fo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _o(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=lo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(To(o))}i.sort(vo);for(let e=0;e<i.length;e++)n=yo(i[e],n);return n}function vo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function yo(e,t){let n=bo(e,t);if(!n)return t;let r=Lo(n,e);return uo(r,r.next),uo(n,n.next)}function bo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ao(e,n))return n;do{if(Ao(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Eo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Fo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xo(e,t){return ko(e.prev,e,t.prev)<0&&ko(t.next,e,e.next)<0}function So(e,t,n,r){let i=e;do i.z===0&&(i.z=wo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Co(i)}function Co(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function To(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Eo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Do(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Eo(e,t,n,r,i,a,o,s)}function Oo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Po(e,t)&&(Fo(e,t)&&Fo(t,e)&&Io(e,t)&&(ko(e.prev,e,t.prev)||ko(e,t.prev,t))||Ao(e,t)&&ko(e.prev,e,e.next)>0&&ko(t.prev,t,t.next)>0)}function ko(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ao(e,t){return e.x===t.x&&e.y===t.y}function jo(e,t,n,r){let i=No(ko(e,t,n)),a=No(ko(e,t,r)),o=No(ko(n,r,e)),s=No(ko(n,r,t));return!!(i!==a&&o!==s||i===0&&Mo(e,n,t)||a===0&&Mo(e,r,t)||o===0&&Mo(n,e,r)||s===0&&Mo(n,t,r))}function Mo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function No(e){return e>0?1:e<0?-1:0}function Po(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&jo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Fo(e,t){return ko(e.prev,e,e.next)<0?ko(e,t,e.next)>=0&&ko(e,e.prev,t)>=0:ko(e,t,e.prev)<0||ko(e,e.next,t)<0}function Io(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Lo(e,t){let n=Bo(e.i,e.x,e.y),r=Bo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ro(e,t,n,r){let i=Bo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function zo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Bo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ho=class{static triangulate(e,t,n=2){return co(e,t,n)}},Uo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Wo(e),Go(n,e);let a=e.length;t.forEach(Wo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Go(n,t[e]);let o=Ho.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Wo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Go(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ko=class e extends Xr{constructor(e=new so([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Rr(r,3)),this.setAttribute(`uv`,new Rr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?qo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Uo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Uo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=Uo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);F(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);F(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=Uo.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),F(x.x,x.y,x.z)):F(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),F(x.x,x.y,x.z)):F(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);F(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?F(i.x,i.y+g[s-1].y,g[s-1].x+n):F(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];oe(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function F(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Jo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new io[i.type]().fromJSON(i)),new e(r,t.options)}},qo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function Jo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Yo=class e extends Xr{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Rr(a,3)),this.setAttribute(`uv`,new Rr(o,2)),this.setAttribute(`normal`,new Rr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Xo=class e extends Xr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Rr(p,3)),this.setAttribute(`normal`,new Rr(m,3)),this.setAttribute(`uv`,new Rr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Zo=class e extends Xr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Rr(s,3)),this.setAttribute(`normal`,new Rr(c,3)),this.setAttribute(`uv`,new Rr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qo=class e extends Xr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Rr(p,3)),this.setAttribute(`normal`,new Rr(m,3)),this.setAttribute(`uv`,new Rr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},$o=class e extends Xr{constructor(e=new no(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Rr(u,3)),this.setAttribute(`normal`,new Rr(d,3)),this.setAttribute(`uv`,new Rr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function es(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ns(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ns(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ts(e){let t={};for(let n=0;n<e.length;n++){let r=es(e[n]);for(let e in r)t[e]=r[e]}return t}function ns(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function is(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var as={clone:es,merge:ts},os=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ss=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cs=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=os,this.fragmentShader=ss,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=rs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ls=class extends cs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Z=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},us=class extends Z{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ht(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ht(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ds=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fs=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=et,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ps=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function gs(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function _s(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function vs(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ys=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bs=class extends ys{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ye,endingEnd:Ye}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xe:i=e,o=2*t-n;break;case Ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Xe:a=e,s=2*n-t;break;case Ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xs=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ss=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cs=class extends ys{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Es(n,t,g,y,r);i[p]=ws(x,o,_,b,m)}return i}};function ws(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ts(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Es(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ws(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ts(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ds=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hs(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ge:t=this.InterpolantFactoryMethodDiscrete;break;case Ke:t=this.InterpolantFactoryMethodLinear;break;case qe:t=this.InterpolantFactoryMethodSmooth;break;case Je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ge;case this.InterpolantFactoryMethodLinear:return Ke;case this.InterpolantFactoryMethodSmooth:return qe;case this.InterpolantFactoryMethodBezier:return Je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hs(this.settings)&&(Os(this.settings.inTangents,e),Os(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hs(this.settings)&&(ks(this.settings.inTangents,e),ks(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&lt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Os(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ks(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ds.prototype.ValueTypeName=``,Ds.prototype.TimeBufferType=Float32Array,Ds.prototype.ValueBufferType=Float32Array,Ds.prototype.DefaultInterpolation=Ke;var As=class extends Ds{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName=`bool`,As.prototype.ValueBufferType=Array,As.prototype.DefaultInterpolation=Ge,As.prototype.InterpolantFactoryMethodLinear=void 0,As.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Ds{constructor(e,t,n,r){super(e,t,n,r)}};js.prototype.ValueTypeName=`color`;var Ms=class extends Ds{constructor(e,t,n,r){super(e,t,n,r)}};Ms.prototype.ValueTypeName=`number`;var Ns=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ps=class extends Ds{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ns(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName=`quaternion`,Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Ds{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName=`string`,Fs.prototype.ValueBufferType=Array,Fs.prototype.DefaultInterpolation=Ge,Fs.prototype.InterpolantFactoryMethodLinear=void 0,Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Ds{constructor(e,t,n,r){super(e,t,n,r)}};Is.prototype.ValueTypeName=`vector`;var Ls=class{constructor(e=``,t=-1,n=[],r=Qe){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ct(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(zs(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ds.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=gs(o);o=_s(o,1,c),s=_s(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Ms(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rs(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Ms;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Is;case`color`:return js;case`quaternion`:return Ps;case`bool`:case`boolean`:return As;case`string`:return Fs}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function zs(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Rs(e.type);if(e.times===void 0){let t=[],n=[];vs(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),hs(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Float32Array),outTangents:ms(e.settings.outTangents,Float32Array)}),n}var Bs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Vs(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Vs(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Vs(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Hs=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Us=class{constructor(e){this.manager=e===void 0?Hs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ws={},Gs=class extends Error{constructor(e,t){super(e),this.response=t}},Ks=class extends Us{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Bs.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ws[e]!==void 0){Ws[e].push({onLoad:t,onProgress:n,onError:r});return}Ws[e]=[],Ws[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&H(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ws[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Gs(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Bs.add(`file:${e}`,t);let n=Ws[e];delete Ws[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ws[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ws[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},qs=new WeakMap,Js=class extends Us{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Bs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=qs.get(a);e===void 0&&(e=[],qs.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ut(`img`);function s(){l(),t&&t(this);let n=qs.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}qs.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Bs.remove(`image:${e}`);let n=qs.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}qs.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bs.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ys=class extends Us{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Li,o=new Ks(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?U(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Li;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?v:t.wrapS,e.wrapT=t.wrapT===void 0?v:t.wrapT,e.magFilter=t.magFilter===void 0?C:t.magFilter,e.minFilter=t.minFilter===void 0?C:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=T),t.mipmapCount===1&&(e.minFilter=C),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Xs=class extends Us{constructor(e){super(e)}load(e,t,n,r){let i=new un,a=new Js(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Zs=class extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$s=new J,ec=new K,tc=new K,nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=E,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(ec),tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($s,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($s)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new K,ic=new Kt,ac=new K,oc=class extends Hn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=st,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ic,ac),ac.x===1&&ac.y===1&&ac.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ic,ac.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rc,ic,ac),ac.x===1&&ac.y===1&&ac.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ic,ac.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sc=new K,cc=new G,lc=new G,uc=class extends oc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=St*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return St*2*Math.atan(Math.tan(xt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sc.x,sc.y).multiplyScalar(-e/sc.z),sc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sc.x,sc.y).multiplyScalar(-e/sc.z)}getViewSize(e,t){return this.getViewBounds(e,cc,lc),t.subVectors(lc,cc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dc=class extends nc{constructor(){super(new uc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=St*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fc=class extends Zs{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pc=class extends nc{constructor(){super(new uc(90,1,.5,500)),this.isPointLightShadow=!0}},mc=class extends Zs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hc=class extends oc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends nc{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_c=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},yc=new WeakMap,bc=class extends Us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&H(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&H(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Bs.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{yc.has(a)===!0?(r&&r(yc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Bs.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),yc.set(s,t),Bs.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Bs.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xc=-90,Sc=1,Cc=class extends Hn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uc(xc,Sc,e,t);r.layers=this.layers,this.add(r);let i=new uc(xc,Sc,e,t);i.layers=this.layers,this.add(i);let a=new uc(xc,Sc,e,t);a.layers=this.layers,this.add(a);let o=new uc(xc,Sc,e,t);o.layers=this.layers,this.add(o);let s=new uc(xc,Sc,e,t);s.layers=this.layers,this.add(s);let c=new uc(xc,Sc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wc=class extends uc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Kt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Kt.multiplyQuaternionsFlat(e,a,e,t,e,n),Kt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Ec=`\\[\\]\\.:\\/`,Dc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Oc=`[^\\[\\]\\.:\\/]`,kc=`[^`+Ec.replace(`\\.`,``)+`]`,Ac=`((?:WC+[\\/:])*)`.replace(`WC`,Oc),jc=`(WCOD+)?`.replace(`WCOD`,kc),Mc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Oc),Nc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Oc),Pc=RegExp(`^`+Ac+jc+Mc+Nc+`$`),Fc=[`material`,`materials`,`bones`,`map`],Ic=class{constructor(e,t,n){let r=n||Lc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Dc,``)}static parseTrackName(e){let t=Pc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Fc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lc.Composite=Ic,Lc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lc.prototype.GetterByBindingType=[Lc.prototype._getValue_direct,Lc.prototype._getValue_array,Lc.prototype._getValue_arrayElement,Lc.prototype._getValue_toArray],Lc.prototype.SetterByBindingTypeAndVersioning=[[Lc.prototype._setValue_direct,Lc.prototype._setValue_direct_setNeedsUpdate,Lc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lc.prototype._setValue_array,Lc.prototype._setValue_array_setNeedsUpdate,Lc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lc.prototype._setValue_arrayElement,Lc.prototype._setValue_arrayElement_setNeedsUpdate,Lc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lc.prototype._setValue_fromArray,Lc.prototype._setValue_fromArray_setNeedsUpdate,Lc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:Ye,endingEnd:Ye};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ue,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case $e:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Qe:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===We;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Xe,r.endingEnd=Xe):(r.endingStart=e?this.zeroSlopeAtStart?Xe:Ye:Ze,r.endingEnd=t?this.zeroSlopeAtEnd?Xe:Ye:Ze)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},zc=new Float32Array(1),Bc=class extends vt{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Tc(Lc.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xs(new Float32Array(2),new Float32Array(2),1,zc),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?Ls.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?Qe:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Rc(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?Ls.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Vc=class e{constructor(e){this.value=e}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}},Hc=new J,Uc=class{constructor(e,t,n=0,r=1/0){this.ray=new di(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new En,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,n=[]){return Gc(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Gc(e[r],this,n,t);return n.sort(Wc),n}};function Wc(e,t){return e.distance-t.distance}function Gc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Gc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Kc(e,t,n,r){let i=qc(r);switch(n){case ie:return e*t;case I:case ce:return e*t/i.components*i.byteLength;case le:case L:return e*t*2/i.components*i.byteLength;case ae:return e*t*3/i.components*i.byteLength;case F:case ue:return e*t*4/i.components*i.byteLength;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case De:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case B:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case V:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ie:case Le:case Re:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ze:case Be:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ve:case He:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function qc(e){switch(e){case E:case D:return{byteLength:1,components:1};case k:case O:case N:return{byteLength:2,components:1};case ee:case P:return{byteLength:2,components:4};case j:case A:case M:return{byteLength:4,components:1};case ne:case re:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Jc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Yc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Xc={basic:{uniforms:ts([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:ts([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:ts([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:ts([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:ts([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:ts([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:ts([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:ts([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:ts([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:ts([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:ts([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:ts([$.common,$.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:ts([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Xc.physical={uniforms:ts([Xc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var Zc={r:0,b:0,g:0},Qc=new J,$c=new q;$c.set(-1,0,0,0,1,0,0,0,1);function el(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new Oa(1,1,1),new cs({name:`BackgroundCubeMaterial`,uniforms:es(Xc.backgroundCube.uniforms),vertexShader:Xc.backgroundCube.vertexShader,fragmentShader:Xc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($c),l.material.toneMapped=$t.getTransfer(i.colorSpace)!==it,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new Xo(2,2),new cs({name:`BackgroundMaterial`,uniforms:es(Xc.background.uniforms),vertexShader:Xc.background.vertexShader,fragmentShader:Xc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=$t.getTransfer(i.colorSpace)!==it,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Zc,is(e)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function tl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function nl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function il(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ii,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var al=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ca(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Oa(5,5,5),i=new cs({name:`CubemapFromEquirect`,uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=C),new Cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ol=256,sl=3,cl=20,ll=256,ul=16,dl=3,fl=new K,pl=new Y,ml=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cc(1,10,null),this._boxMesh=new X(new Oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pl));let h=new Cc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ol,Bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ol:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hl(e,!1,!1),n=Math.log2(e)-sl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_l(),this._integrationMaterial=vl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ul);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ll*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hl(e,t,n){return new al(e,{minFilter:T,generateMipmaps:t,type:N,colorSpace:nt,depthBuffer:n})}function gl(e,t,n){return new cs({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _l(){return gl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ll}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vl(){return gl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ul}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yl(){return gl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bl(){return gl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xl(){return gl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new al(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ml(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ml(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Cl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ht(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Lr:Ir)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Tl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function El(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Dl(e,t,n){let r=new WeakMap,i=new dn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mn(h,p,m,u);g.type=M,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ol(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var kl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Al(e,t,n,r,i,a){let o=new pn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Xr;u.setAttribute(`position`,new Rr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Rr([0,2,0,0,2,0],2));let d=new ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new hc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pn(t,n,{type:N,depthBuffer:!1,stencilBuffer:!1}),c=new pn(t,n,{type:N,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ta(t,n),a===!0&&(l.format=se,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},$t.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=kl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var jl=new un,Ml=new Ta(1,1),Nl=new Ea(1),Pl=new mn,Fl=new hn,Il=new Ca,Ll=[],Rl=[],zl=new Float32Array(16),Bl=new Float32Array(9),Vl=new Float32Array(4);function Hl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ll[i];if(a===void 0&&(a=new Float32Array(i),Ll[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ul(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Wl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Gl(e,t){let n=Rl[t];n===void 0&&(n=new Int32Array(t),Rl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Kl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ul(n,t))return;e.uniform2fv(this.addr,t),Wl(n,t)}}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ul(n,t))return;e.uniform3fv(this.addr,t),Wl(n,t)}}function Yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ul(n,t))return;e.uniform4fv(this.addr,t),Wl(n,t)}}function Xl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ul(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wl(n,t)}else{if(Ul(n,r))return;Vl.set(r),e.uniformMatrix2fv(this.addr,!1,Vl),Wl(n,r)}}function Zl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ul(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wl(n,t)}else{if(Ul(n,r))return;Bl.set(r),e.uniformMatrix3fv(this.addr,!1,Bl),Wl(n,r)}}function Ql(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ul(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wl(n,t)}else{if(Ul(n,r))return;zl.set(r),e.uniformMatrix4fv(this.addr,!1,zl),Wl(n,r)}}function $l(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ul(n,t))return;e.uniform2iv(this.addr,t),Wl(n,t)}}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ul(n,t))return;e.uniform3iv(this.addr,t),Wl(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ul(n,t))return;e.uniform4iv(this.addr,t),Wl(n,t)}}function ru(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function iu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ul(n,t))return;e.uniform2uiv(this.addr,t),Wl(n,t)}}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ul(n,t))return;e.uniform3uiv(this.addr,t),Wl(n,t)}}function ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ul(n,t))return;e.uniform4uiv(this.addr,t),Wl(n,t)}}function su(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?su(Ml):jl,n.setTexture2D(t||a,i)}function lu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Fl,i)}function uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?su(Nl):Il,n.setTextureCube(t||a,i)}function du(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Pl,i)}function fu(e){switch(e){case 5126:return Kl;case 35664:return ql;case 35665:return Jl;case 35666:return Yl;case 35674:return Xl;case 35675:return Zl;case 35676:return Ql;case 5124:case 35670:return $l;case 35667:case 35671:return eu;case 35668:case 35672:return tu;case 35669:case 35673:return nu;case 5125:return ru;case 36294:return iu;case 36295:return au;case 36296:return ou;case 35678:case 36198:case 36298:case 36306:case 35682:return cu;case 35679:case 36299:case 36307:return lu;case 35680:case 36300:case 36308:case 36293:return uu;case 36289:case 36303:case 36311:case 36292:return du}}function pu(e,t){e.uniform1fv(this.addr,t)}function mu(e,t){let n=Hl(t,this.size,2);e.uniform2fv(this.addr,n)}function hu(e,t){let n=Hl(t,this.size,3);e.uniform3fv(this.addr,n)}function gu(e,t){let n=Hl(t,this.size,4);e.uniform4fv(this.addr,n)}function _u(e,t){let n=Hl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vu(e,t){let n=Hl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yu(e,t){let n=Hl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bu(e,t){e.uniform1iv(this.addr,t)}function xu(e,t){e.uniform2iv(this.addr,t)}function Su(e,t){e.uniform3iv(this.addr,t)}function Cu(e,t){e.uniform4iv(this.addr,t)}function wu(e,t){e.uniform1uiv(this.addr,t)}function Tu(e,t){e.uniform2uiv(this.addr,t)}function Eu(e,t){e.uniform3uiv(this.addr,t)}function Du(e,t){e.uniform4uiv(this.addr,t)}function Ou(e,t,n){let r=this.cache,i=t.length,a=Gl(n,i);Ul(r,a)||(e.uniform1iv(this.addr,a),Wl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?su(Ml):jl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ku(e,t,n){let r=this.cache,i=t.length,a=Gl(n,i);Ul(r,a)||(e.uniform1iv(this.addr,a),Wl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Fl,a[e])}function Au(e,t,n){let r=this.cache,i=t.length,a=Gl(n,i);Ul(r,a)||(e.uniform1iv(this.addr,a),Wl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?su(Nl):Il;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ju(e,t,n){let r=this.cache,i=t.length,a=Gl(n,i);Ul(r,a)||(e.uniform1iv(this.addr,a),Wl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Pl,a[e])}function Mu(e){switch(e){case 5126:return pu;case 35664:return mu;case 35665:return hu;case 35666:return gu;case 35674:return _u;case 35675:return vu;case 35676:return yu;case 5124:case 35670:return bu;case 35667:case 35671:return xu;case 35668:case 35672:return Su;case 35669:case 35673:return Cu;case 5125:return wu;case 36294:return Tu;case 36295:return Eu;case 36296:return Du;case 35678:case 36198:case 36298:case 36306:case 35682:return Ou;case 35679:case 36299:case 36307:return ku;case 35680:case 36300:case 36308:case 36293:return Au;case 36289:case 36303:case 36311:case 36292:return ju}}var Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fu(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mu(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Lu(e,t){e.seq.push(t),e.map[t.id]=t}function Ru(e,t,n){let r=e.name,i=r.length;for(Iu.lastIndex=0;;){let a=Iu.exec(r),o=Iu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Lu(n,l===void 0?new Nu(s,e,t):new Pu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Fu(s),Lu(n,e)),n=e}}}var zu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ru(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vu=37297,Hu=0;function Uu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wu=new q;function Gu(e){$t._getMatrix(Wu,$t.workingColorSpace,e);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(e)){case rt:return[t,`LinearTransferOETF`];case it:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ku(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Uu(e.getShaderSource(t),r)}return i}function qu(e,t){let n=Gu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ju={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Yu(e,t){let n=Ju[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Xu=new K;function Zu(){return $t.getLuminanceCoefficients(Xu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Xu.x.toFixed(4)}, ${Xu.y.toFixed(4)}, ${Xu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Qu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(td).join(`
`)}function $u(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ed(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function td(e){return e!==``}function nd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var id=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(e){return e.replace(id,od)}function od(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ad(n)}var sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(e){return e.replace(sd,ld)}function ld(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ud(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function fd(e){return dd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var pd={302:`ENVMAP_MODE_REFRACTION`};function md(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:pd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var hd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:hd[e.combine]||`ENVMAP_BLENDING_NONE`}function _d(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=md(n),d=gd(n),f=Qu(n),p=$u(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(td).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(td).join(`
`),g.length>0&&(g+=`
`)):(h=[ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(td).join(`
`),g=[ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:Yu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,qu(`linearToOutputTexel`,n.outputColorSpace),Zu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(td).join(`
`)),o=ad(o),o=nd(o,n),o=rd(o,n),s=ad(s),s=nd(s,n),s=rd(s,n),o=cd(o),s=cd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Bu(i,i.VERTEX_SHADER,v),x=Bu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ku(i,b,`vertex`),n=Ku(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new zu(i,m),w=ed(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Vu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vd=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bd(e),t.set(e,n)),n}},bd=class{constructor(e){this.id=vd++,this.code=e,this.usedTimes=0}};function xd(e){return e===1030||e===37490||e===36285}function Sd(e,t,n,r,i,a){let o=new En,s=new yd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Xc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,P=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,L=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=L&&!!i.clearcoatMap,ve=L&&!!i.clearcoatNormalMap,ye=L&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:P,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?z.length-1:null,envMapSize:ne?z[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:F,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&xd(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:L,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(F||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&$t.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&$t.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Xc[t];n=as.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new _d(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Cd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function wd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Td(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ed(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||wd),r.length>1&&r.sort(t||Td),i.length>1&&i.sort(t||Td)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Dd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ed,e.set(t,[i])):n>=r.length?(i=new Ed,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Od(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function kd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ad=0;function jd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Md(e){let t=new Od,n=kd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new J,o=new J;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(jd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ad++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Nd(e){let t=new Md(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Pd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Nd(e),t.set(n,[a])):r>=i.length?(a=new Nd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Id=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ld=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Rd=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],zd=new J,Bd=new K,Vd=new K;function Hd(e,t,n){let r=new $i,i=new G,a=new G,o=new dn,s=new fs,c=new ps,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Fd,fragmentShader:Id}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xr;m.setAttribute(`position`,new Fr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new X(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pn(i.x,i.y,{format:le,type:N,minFilter:C,magFilter:C,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ta(i.x,i.y,M),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=oe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b}else l.isPointLight?(d.map=new al(i.x),d.map.depthTexture=new Ea(i.x,j)):(d.map=new pn(i.x,i.y),d.map.depthTexture=new Ta(i.x,i.y,j)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=oe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=C,d.map.depthTexture.magFilter=C):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Bd.setFromMatrixPosition(l.matrixWorld),e.position.copy(Bd),Vd.copy(e.position),Vd.add(Ld[t]),e.up.copy(Rd[t]),e.lookAt(Vd),e.updateMatrixWorld(),n.makeTranslation(-Bd.x,-Bd.y,-Bd.z),zd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(zd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pn(i.x,i.y,{format:le,type:N}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ud(e,t){function n(){let t=!1,n=new dn,r=null,i=new dn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_t[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=ee>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new dn().fromArray(re),F=new dn().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),I(e.CULL_FACE),pe(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function L(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ye(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function xe(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Se(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function z(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function B(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function V(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:L,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:R,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:B,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:z,reset:V}}function Wd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return g?new OffscreenCanvas(e,t):ut(`canvas`)}function D(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rt:$t.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),P(e),ae(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let I=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&Ee(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[_]:e.REPEAT,[v]:e.CLAMP_TO_EDGE,[y]:e.MIRRORED_REPEAT},de={[b]:e.NEAREST,[x]:e.NEAREST_MIPMAP_NEAREST,[S]:e.NEAREST_MIPMAP_LINEAR,[C]:e.LINEAR,[w]:e.LINEAR_MIPMAP_NEAREST,[T]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ce(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=$t.getPrimaries($t.workingColorSpace),r=o.colorSpace===``?null:$t.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=De(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=N(o,t);if(o.isDepthTexture)m=M(o.format===se,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&ge(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=Kc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=Kc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Oe(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Oe(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=$t.getPrimaries($t.workingColorSpace),r=o.colorSpace===``?null:$t.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=De(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);pe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===se,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Oe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&($t.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=I;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}m.clear(),d.clear()}}function Gd(e,t){function n(n,r=``){let i,a=$t.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Kd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cs({vertexShader:Kd,fragmentShader:qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new Xo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yd=class extends vt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Jd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new uc;T.viewport=new dn;let D=new uc;D.viewport=new dn;let O=[T,D],k=new wc,A=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Gn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Gn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Gn,b[e]=t),t.getHandSpace()};function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,P),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?se:oe,a=_.stencil?te:j);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pn(d.textureWidth,d.textureHeight,{format:F,type:E,depthTexture:new Ta(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pn(f.framebufferWidth,f.framebufferHeight,{format:F,type:E,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=T.near=t,k.far=D.far=T.far=n,(A!==k.near||M!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,M=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ne(k,i);for(let e=0;e<a.length;e++)ne(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),re(e,k,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=St*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ie=null;function ae(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new uc,o.layers.enable(n),o.viewport=new dn,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Da,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new Jc;I.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Xd=new J,Zd=new q;Zd.set(-1,0,0,0,1,0,0,0,1);function Qd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,is(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Xd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Zd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function $d(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ef=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tf=null;function nf(){return tf===null&&(tf=new Li(ef,16,16,le,N),tf.name=`DFG_LUT`,tf.minFilter=C,tf.magFilter=C,tf.wrapS=v,tf.wrapT=v,tf.generateMipmaps=!1,tf.needsUpdate=!0),tf}var rf=class{constructor(e={}){let{canvas:t=dt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=E}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ue,L,ce]),g=new Set([E,j,k,te,ee,P]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,A=null,M=null,ne=null,re=null;this._outputColorSpace=tt;let ie=0,ae=0,F=null,oe=-1,se=null,I=new dn,le=new dn,de=null,fe=new Y(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new dn(0,0,me,he),be=new dn(0,0,me,he),xe=!1,Se=new $i,Ce=new ta,we=!1,Te=!1,Ee=new J,De=new K,Oe=new dn,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return F===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,B,V,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),U(`WebGLRenderer: `+e.message),e}function $e(){Ne=new Cl(R),Ne.init(),Xe=new Gd(R,Ne),Pe=new rl(R,Ne,e,Xe),z=new Ud(R,Ne),Pe.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),M=R.createFramebuffer(),ne=R.createFramebuffer(),re=R.createFramebuffer(),Fe=new El(R),B=new Cd,V=new Wd(R,Ne,z,B,Pe,Xe,Fe),Ie=new Sl(D),Le=new Yc(R),Ze=new tl(R,Le),Re=new wl(R,Le,Fe,Ze),ze=new Ol(R,Re,Le,Ze,Fe),qe=new Dl(R,Pe,V),We=new il(B),Be=new Sd(D,Ie,Ne,Pe,Ze,We),Ve=new Qd(D,B),He=new Dd,Ue=new Pd(Ne),Ke=new el(D,Ie,z,ze,p,s),Ge=new Hd(D,ze,Pe),Qe=new $d(R,Fe,Pe,z),Je=new nl(R,Ne,Fe),Ye=new Tl(R,Ne,Fe),Fe.programs=Be.programs,D.capabilities=Pe,D.extensions=Ne,D.properties=B,D.renderLists=He,D.shadowMap=Ge,D.state=z,D.info=Fe}m!==1009&&(w=new Al(m,t.width,t.height,o,r,i));let et=new Yd(D,R);this.xr=et,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){et.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(I.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(le.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),Ke.dispose(),He.dispose(),Ue.dispose(),V.dispose(),B.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),Ze.dispose(),Qe.dispose(),Be.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,mt),et.removeEventListener(`sessionend`,ht),_t.stop()};function nt(e){e.preventDefault(),pt(`WebGLRenderer: Context Lost.`),O=!0}function rt(){pt(`WebGLRenderer: Context Restored.`),O=!1;let e=Fe.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;$e(),Fe.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function it(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){ct(e),B.remove(e)}function ct(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Le.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),we===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,W(e,t,r),e.side=0,e.needsUpdate=!0,W(e,t,r),e.side=2):W(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),x=Ue.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),A!==null&&A.updateLights(x.state.lightsArray),Te=this.localClippingEnabled,we=We.init(this.clippingPlanes,Te),we===!0&&We.setGlobalState(this.clippingPlanes,t),A!==null&&Ge.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),x=C.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function ft(e){ut&&ut(e)}function mt(){_t.stop()}function ht(){_t.start()}let _t=new Jc;_t.setAnimationLoop(ft),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){ut=e,et.setAnimationLoop(e),e===null?_t.stop():_t.start()},et.addEventListener(`sessionstart`,mt),et.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;A!==null&&A.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=w!==null&&(F===null||n)&&w.begin(D,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,F),x=Ue.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,st,t.reversedDepth),Te=this.localClippingEnabled,we=We.init(this.clippingPlanes,Te),b=He.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,D.sortObjects)}vt(e,t,0,D.sortObjects),b.finish(),A!==null&&A.updateLights(x.state.lightsArray),D.sortObjects===!0&&b.sort(_e,ve),Ae=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ae&&Ke.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ge.render(i,e,t),we===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Ae&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(b,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ae&&Ke.render(e),yt(b,e,t)}F!==null&&ae===0&&(V.updateMultisampleRenderTarget(F),V.updateRenderTargetMipmap(F)),r&&w.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),Ze.resetDefaultState(),oe=-1,se=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),we===!0&&We.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,A!==null&&A.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ze.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&b.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),we===!0&&We.setGlobalState(D.clippingPlanes,n),r&&z.viewport(I.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pn(1,1,{generateMipmaps:!0,type:e?N:E,minFilter:T,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(fe),pe=D.getClearAlpha(),pe<1&&D.setClearColor(0xffffff,.5),D.clear(),Ae&&Ke.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),we===!0&&We.setGlobalState(D.clippingPlanes,r),xt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),D.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function W(e,t,n){t.isScene!==!0&&(t=ke);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Be.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,D),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Et(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=W(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?D.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:$t.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(we===!0&&(Te===!0||e!==se)){let t=e===se&&r.id===oe;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?wt(r,t,i,s,h):W(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,w,v));let T=!1,E=!1,O=!1,k=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(T=!0,E=!0,O=!0),r.id!==oe&&(oe=r.id,E=!0),T||se!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,E=!0,O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,V),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,V),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&qe.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=nf()),E){if(k.setValue(R,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&Ot(j,O),a&&r.fog===!0&&Ve.refreshFogUniforms(j,a),Ve.refreshMaterialUniforms(j,r,ge,he,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}zu.upload(R,Tt(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zu.upload(R,Tt(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,w),Qe.bind(n,w)}}return w}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),le.copy(e.scissor),de=e.scissorTest,z.viewport(I),z.scissor(le),z.setScissorTest(de),oe=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),le.copy(e.scissor),de=e.scissorTest}else I.copy(ye).multiplyScalar(ge).floor(),le.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=M),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(I),z.scissor(le),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function At(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=F===null?null:B.get(F).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=F===null?null:B.get(F).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gt(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ne),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ie=0,ae=0,F=null,z.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return st}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(e),t.unpackColorSpace=$t._getUnpackColorSpace()}};function af(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Xr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=of(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=of(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function of(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Fr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function sf(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,lf(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>lf(e,c,l));return h.setIndex(u),h}function cf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function lf(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function uf(e){let t=new Map,n=new Map,r=e.clone();return df(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function df(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)df(e.children[r],t.children[r],n)}var ff=class extends Us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new yf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new jf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new Nf(e,hf.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Nf(e,hf.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Pf(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=vc.extractUrlBase(e);a=vc.resolveURL(t,this.path)}else a=vc.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ks(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ff){try{a[hf.KHR_BINARY_GLTF]=new Rf(e)}catch(e){r&&r(e);return}i=JSON.parse(a[hf.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new up(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case hf.KHR_MATERIALS_UNLIT:a[t]=new _f;break;case hf.KHR_DRACO_MESH_COMPRESSION:a[t]=new zf(i,this.dracoLoader);break;case hf.KHR_TEXTURE_TRANSFORM:a[t]=new Bf;break;case hf.KHR_MESH_QUANTIZATION:a[t]=new Vf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function pf(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function mf(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var hf={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},gf=class{constructor(e){this.parser=e,this.name=hf.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],nt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new _c(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new mc(s),o.distance=c;break;case`spot`:o=new fc(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),np(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},_f=class{constructor(){this.name=hf.KHR_MATERIALS_UNLIT}getMaterialType(){return fi}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],nt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,tt))}return Promise.all(r)}},vf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},yf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new G(e,e)}return Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_DISPERSION}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_SHEEN}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],nt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,tt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_VOLUME}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],nt),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_IOR}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_SPECULAR}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],nt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,tt)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=hf.EXT_MATERIALS_BUMP}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=hf.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return mf(this.parser,e,this.name)===null?null:us}extendMaterialParams(e,t){let n=mf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=hf.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},jf=class{constructor(e){this.parser=e,this.name=hf.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Mf=class{constructor(e){this.parser=e,this.name=hf.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Nf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Pf=class{constructor(e){this.name=hf.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Gf.TRIANGLES&&e.mode!==Gf.TRIANGLE_STRIP&&e.mode!==Gf.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new K,a=new Kt,s=new K(1,1,1),c=new Yi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Vi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Xr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Vi(t.array,t.itemSize,t.normalized))}Hn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ff=`glTF`,If=12,Lf={JSON:0x4e4f534a,BIN:5130562},Rf=class{constructor(e){this.name=hf.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,If),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ff)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-If,i=new DataView(e,If),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Lf.JSON){let r=new Uint8Array(e,If+a,t);this.content=n.decode(r)}else if(r===Lf.BIN){let n=If+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},zf=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=hf.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Xf[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Xf[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Kf[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,nt,n)})})}},Bf=class{constructor(){this.name=hf.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Vf=class{constructor(){this.name=hf.KHR_MESH_QUANTIZATION}},Hf=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Uf=new Kt,Wf=class extends Hf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Uf.fromArray(i).normalize().toArray(i),i}},Gf={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qf={9728:b,9729:C,9984:x,9985:w,9986:S,9987:T},Jf={33071:v,33648:y,10497:_},Yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xf={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Zf={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Qf={CUBICSPLINE:void 0,LINEAR:Ke,STEP:Ge},$f={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ep(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Z({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function tp(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function np(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function rp(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function ip(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ap(e){let t,n=e.extensions&&e.extensions[hf.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+op(n.attributes):e.indices+`:`+op(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+op(e.targets[n]);return t}function op(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function sp(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function cp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var lp=new J,up=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pf,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Xs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new bc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ks(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return tp(i,a,r),np(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[hf.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(vc.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Yf[r.type],t=Kf[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Fr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Yf[r.type],o=Kf[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Zr(f,u/s),t.cache.add(n,c)),p=new ei(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Fr(f,a,d);if(r.sparse!==void 0){let t=Yf.SCALAR,n=Kf[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Fr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=qf[n.magFilter]||1006,t.minFilter=qf[n.minFilter]||1008,t.wrapS=Jf[n.wrapS]||1e3,t.wrapT=Jf[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new un(e);t.needsUpdate=!0,n(t)}),t.load(vc.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),np(e,a),e.userData.mimeType=a.mimeType||cp(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[hf.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[hf.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[hf.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ga,oi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new na,oi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Z}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[hf.KHR_MATERIALS_UNLIT]){let e=r[hf.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],nt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,tt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||$f.OPAQUE;if(l===$f.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===$f.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==fi&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new G(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==fi&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==fi){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],nt)}return i.emissiveTexture!==void 0&&a!==fi&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,tt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),np(n,i),t.associations.set(n,{materials:e}),i.extensions&&tp(r,n,i),n})}createUniqueName(e){let t=Lc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[hf.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return fp(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ap(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[hf.KHR_DRACO_MESH_COMPRESSION]?i(o):fp(new Xr,o,t),o.mode===Gf.TRIANGLE_STRIP?e=e.then(e=>cf(e,1)):o.mode===Gf.TRIANGLE_FAN&&(e=e.then(e=>cf(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?ep(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Gf.TRIANGLES||u.mode===Gf.TRIANGLE_STRIP||u.mode===Gf.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Fi(l,f):new X(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Gf.LINES)d=new ma(l,f);else if(u.mode===Gf.LINE_STRIP)d=new ua(l,f);else if(u.mode===Gf.LINE_LOOP)d=new ha(l,f);else if(u.mode===Gf.POINTS)d=new xa(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ip(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),np(d,i),u.extensions&&tp(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&tp(r,c[0],i),c[0];let l=new Un;i.extensions&&tp(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new uc(Gt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new hc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),np(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new J;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Bi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ls(i,void 0,l);return np(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,lp)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ii:t.length>1?new Un:t.length===1?t[0]:new Hn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),np(o,i),i.extensions&&tp(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Un;n.name&&(i.name=r.createUniqueName(n.name)),np(i,n),n.extensions&&tp(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(uf(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof oi||e instanceof un)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Zf[i.path]===Zf.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Zf[i.path]){case Zf.weights:l=Ms;break;case Zf.rotation:l=Ps;break;case Zf.translation:case Zf.scale:l=Is;break;default:l=n.itemSize===1?Ms:Is}let u=r.interpolation===void 0?Ke:Qf[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Zf[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=sp(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ps?Wf:Hf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dp(e,t,n){let r=t.attributes,i=new fr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=sp(Kf[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=sp(Kf[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Hr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function fp(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Xf[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return $t.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$t.workingColorSpace}" not supported.`),np(e,t),dp(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:rp(e,t.targets,n)})}var pp=class extends Ys{constructor(e){super(e),this.type=N}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=jr.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=jr.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=jr.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=jr.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case M:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=M;break;case N:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=N;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:nt,minFilter:C,magFilter:C,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},mp={consult:[new URL(`/assets/consult-interior-D35VDhoc.hdr`,``+import.meta.url),-4.6,3.1],exam:[new URL(`/assets/exam-interior-BjDOW8vz.hdr`,``+import.meta.url),4.6,3.2],lab:[new URL(`/assets/lab-interior-D0K6AydN.hdr`,``+import.meta.url),-4.3,-3.9],plan:[new URL(`/assets/plan-interior-BM1hpyST.hdr`,``+import.meta.url),4.3,-3.9]};function hp(e){let t=new Map,n=new Map,r=!1,i=!1,a=new pp;function o(){for(let[e,r]of n){let n=r.room,a=i&&n&&t.get(n)||null;e.envMap!==a&&(e.envMap=a,e.envMapIntensity=a?.66:r.intensity,e.envMapRotation.y=a?Math.PI/2:r.rotation,a&&n?r.anchor.value.set(mp[n][1],1.48,mp[n][2]):r.anchor.value.set(0,0,0),e.needsUpdate=!0)}}function s(e){let t=new fr;e.traverseVisible(e=>{if(!(e instanceof X))return;e.geometry.boundingBox||e.geometry.computeBoundingBox(),t.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld);let r=t.max.x<-1.85,i=t.min.x>1.85,a=e instanceof Fi?`consult`:t.max.z<0?r?`lab`:i?`plan`:void 0:t.min.z>0?r?`consult`:i?`exam`:void 0:void 0;for(let t of Array.isArray(e.material)?e.material:[e.material]){if(!(t instanceof Z))continue;let e=n.get(t);if(e){e.room!==a&&(e.room=void 0);continue}if(t.envMap)continue;let r=new Vc(new K);n.set(t,{room:a,anchor:r,intensity:t.envMapIntensity,rotation:t.envMapRotation.y});let i=t.onBeforeCompile,o=t.customProgramCacheKey();t.customProgramCacheKey=()=>o,t.onBeforeCompile=function(e,t){i.call(this,e,t),e.uniforms.roomAnchor&&(e.uniforms.roomAnchor=r)}}}),o()}function c(n){if(n!==i&&(i=n,o(),i))for(let n of Object.keys(mp))t.has(n)||(t.set(n,null),a.load(mp[n][0].href,a=>{r?a.dispose():(a.mapping=303,t.set(n,a),i&&(o(),e()))},void 0,()=>t.delete(n)))}return{register:s,setHigh:c,dispose(){r=!0,n.clear(),t.forEach(e=>e?.dispose()),t.clear()}}}var gp=class extends Zn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Oa;e.deleteAttribute(`uv`);let t=new Z({side:1}),n=new Z,r=new mc(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new X(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Yi(e,n,6),o=new Hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new X(e,_p(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new X(e,_p(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new X(e,_p(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new X(e,_p(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new X(e,_p(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new X(e,_p(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _p(e){return new ds({color:0,emissive:0xffffff,emissiveIntensity:e})}var vp=new K;function yp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;vp.copy(t),vp[r]=0,vp.normalize();let l=.5*o/(o+s),u=1-vp.angleTo(e)/c;return Math.sign(vp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var bp=class e extends Oa{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=yp(m,c,`z`,`y`,i,n),f[a+1]=1-yp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-yp(m,c,`z`,`y`,i,n),f[a+1]=1-yp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-yp(m,c,`x`,`z`,i,e),f[a+1]=yp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-yp(m,c,`x`,`z`,i,e),f[a+1]=1-yp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-yp(m,c,`x`,`y`,i,e),f[a+1]=1-yp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=yp(m,c,`x`,`y`,i,e),f[a+1]=1-yp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function xp(){let e=document.createElement(`canvas`);e.width=1024,e.height=384;let t=e.getContext(`2d`);t.fillStyle=`#292f32`,t.fillRect(0,0,e.width,e.height),t.textAlign=`center`,t.textBaseline=`middle`;let n=[[`Esc`,...`1234567890-=`,`Back`],[`Tab`,...`QWERTYUIOP[]`,`\\`],[`Caps`,...`ASDFGHJKL;`,`Enter`],[`Shift`,...`ZXCVBNM,./`,`Shift`],[`Ctrl`,`Fn`,`Alt`,``,`Alt`,`Ctrl`,`←`,`↑`,`↓`,`→`]],r=[];n.forEach((n,i)=>{let a=n.map(e=>e===``?6:e.length>1&&i!==4?1.8:1),o=.436/a.reduce((e,t)=>e+t,0),s=-.218;n.forEach((n,c)=>{let l=a[c]*o,u=s+l/2,d=(i-2)*.029,f=(u/.45+.5)*e.width,p=(d/.16+.5)*e.height;t.fillStyle=i===4||n.length>1?`#343d41`:`#434c50`,t.fillRect(f-l*1100,p-32,l*2200,64),t.font=n.length>1?`500 17px Arial`:`500 24px Arial`,t.fillStyle=`#edf0ed`,t.fillText(n,f,p,l*1850);let m=new Oa(l-.003,.006,.026).translate(u,.003,d),{position:h,normal:g,uv:_}=m.attributes;for(let e=0;e<h.count;e++)g.getY(e)>.9?_.setXY(e,.5+h.getX(e)/.45,.5-h.getZ(e)/.16):_.setXY(e,0,0);r.push(m),s+=l})});let i=new wa(e);i.colorSpace=tt,i.anisotropy=4;let a=af(r);return r.forEach(e=>e.dispose()),new X(a,new Z({map:i,roughness:.68}))}function Sp(){let e=new Yo([[0,0],[.032,0],[.037,.003],[.041,.011],[.045,.098],[.044,.101],[.041,.102],[.039,.1],[.035,.016],[.032,.011],[0,.011]].map(([e,t])=>new G(e,t)),40),t=new $o(new Qa(new K(.041,.081,0),new K(.089,.092,0),new K(.085,.026,0),new K(.039,.023,0)),16,.006,8),n=af([e,t]);return e.dispose(),t.dispose(),n}function Cp(e){let t=xp(),n=new Map,r=new Map;e.traverse(e=>{if(e instanceof X&&e.material instanceof Z){if(e.name===`Keyboard`||e.name===`Keyboard001`){let n=t.clone();n.position.y=.0125,n.scale.z=-1,e.name===`Keyboard`&&(n.rotation.y=Math.PI),n.castShadow=n.receiveShadow=!0,e.add(n)}else if(e.name===`Water_glass`)e.geometry=Sp(),e.position.y=.797,e.rotation.y=-.48,e.material=new Z({color:0xd5dfd9,roughness:.23});else if(/^Pull\d*$/.test(e.name)){e.geometry.computeBoundingBox();let t=e.geometry.boundingBox.max.x-.008;if(!n.has(t)){let e=new Ba([new K(-t,0,.018),new K(-t,0,-.009),new K(-t+.01,0,-.016),new K(t-.01,0,-.016),new K(t,0,-.009),new K(t,0,.018)]);n.set(t,new $o(e,16,.006,8))}e.geometry=n.get(t)}else if(e.material.name===`Material_10`&&!e.material.map){let t=e.geometry;if(!r.has(t)){t.computeBoundingBox();let e=t.boundingBox.getSize(new K);r.set(t,new bp(e.x,e.y,e.z,1,.003))}e.geometry=r.get(t),e.geometry.clearGroups()}}});for(let t of[`Low_profile_key`,`Low_profile_key001`])e.getObjectByName(t)?.removeFromParent()}function wp(e){return e===`Scanned terrazzo tile`?1:/^(Scanned oak veneer|Timber dark|modern_wooden_cabinet)/.test(e)?2:/^(Linen roller shade|modern_arm_chair_01_pillow|Material_25$)/.test(e)?3:/^(Brushed steel|Anodised aluminium|metal_office_desk|metal_stool)/.test(e)?4:/^(Scanned painted plaster|Warm plaster|Cabinet enamel|Eucalyptus|Architectural trim)$/.test(e)?5:0}var Tp=`
uniform int clinicFinish;
uniform bool highFinish;
float finishHash(vec2 cell) {
  vec3 p = fract(cell.xyx * vec3(.1031,.1030,.0973));
  p += dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z)-.5;
}
float finishNoise(vec2 pos) {
  vec2 i=floor(pos), f=fract(pos);
  f=f*f*(3.-2.*f);
  return mix(mix(finishHash(i),finishHash(i+vec2(1.,0.)),f.x),
             mix(finishHash(i+vec2(0.,1.)),finishHash(i+1.),f.x),f.y);
}
`,Ep=`
if (highFinish) {
  // Project in metres rather than stretching the grain to each drawer.
  vec3 wp = cameraPosition - vViewPosition * mat3(viewMatrix);
  vec3 axis = abs(nonPerturbedNormal * mat3(viewMatrix));
  vec2 st = axis.y > max(axis.x,axis.z) ? wp.xz : vec2(axis.x > axis.z ? wp.z : wp.x,wp.y);
  vec2 footprint = fwidth(st);
  float pixel = max(footprint.x,footprint.y);
  float relief = 0.;
  if (clinicFinish == 1) {
    #ifdef USE_MAP
      // The scanned floor atlas has three joints per repeat. Carry each
      // joint into the specular lobe so it doesn't shine through the grout.
      vec2 tiles = vMapUv*3.;
      vec2 dist = .5-abs(fract(tiles)-.5);
      vec2 width = max(fwidth(tiles),vec2(.0001));
      vec2 seam = 1.-smoothstep(vec2(.0006),vec2(.0038)+width*.6,dist);
      seam *= min(vec2(1.),vec2(.005)/width);
      float grout = max(seam.x,seam.y);
      float variation = finishHash(floor(tiles));
      diffuseColor.rgb *= (1.+.053*variation)*(1.-.22*grout);
      roughnessFactor = mix(clamp(roughnessFactor*.89+.07*variation,.3,.94),.96,grout);
      relief = -.00036*grout;
    #endif
  } else if (clinicFinish == 2) {
    // Long pores and a slow change of grain across the veneer.
    float bend = finishNoise(st*vec2(3.,8.));
    float bands = finishNoise(vec2(st.x*4.,st.y*51.+bend*1.3));
    float pore = finishNoise(vec2(st.x*30.,st.y*330.+bend*6.))*(1.-smoothstep(.001,.005,pixel));
    diffuseColor.rgb *= 1.+vec3(.12,.15,.18)*bands+.12*pore;
    roughnessFactor = clamp(roughnessFactor*.9+.12*bands+.19*pore,.32,.87);
    relief = .00028*bands+.00013*pore;
  } else if (clinicFinish == 3) {
    // Fade out the thread pattern before it can alias as the camera turns.
    vec2 weave = sin(st*1580.)*(1.-smoothstep(vec2(.0008),vec2(.002),footprint));
    float thread = weave.x*weave.y;
    float fleck = finishNoise(st*100.)*(1.-smoothstep(.003,.01,pixel));
    float nap = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    diffuseColor.rgb *= 1.+.075*thread+.14*fleck+.18*nap;
    roughnessFactor = clamp(.82+.12*fleck,.7,.92);
    relief = .00008*thread+.00022*fleck;
  } else if (clinicFinish == 4) {
    float brush = finishNoise(st*vec2(14.,460.))*(1.-smoothstep(.0008,.004,footprint.y));
    roughnessFactor = clamp(roughnessFactor*.74+.18*brush,.24,.55);
    relief = .00008*brush;
  } else {
    float stipple = finishNoise(st*255.)*(1.-smoothstep(.001,.006,pixel));
    float wash = finishNoise(st*5.);
    roughnessFactor = clamp(roughnessFactor+.09*stipple+.07*wash,.29,1.);
    diffuseColor.rgb *= 1.+.046*wash+.066*stipple;
    relief = .00017*stipple;
  }
  // Convert the height slope to a view-space normal. Preserve the scan's
  // original normal map and avoid extra textures, passes or shadow casters.
  vec3 dx = -dFdx(vViewPosition), dy = -dFdy(vViewPosition);
  vec3 a = cross(dy,normal), b = cross(normal,dx);
  float det = dot(dx,a);
  vec3 slope = (dFdx(relief)*a+dFdy(relief)*b) * sign(det)/max(abs(det),1.e-9);
  normal = normalize(normal-clamp(slope,vec3(-.15),vec3(.15)));
}
`;function Dp(e,t){let n=new Set;e.traverseVisible(e=>{if(!(!(e instanceof X)||e instanceof Fi))for(let r of Array.isArray(e.material)?e.material:[e.material]){if(!(r instanceof Z)||n.has(r)||r.transparent)continue;let e=wp(r.name);if(!e)continue;n.add(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey();r.customProgramCacheKey=()=>a+`/surface-detail-v1`,r.onBeforeCompile=(n,a)=>{i.call(r,n,a),n.uniforms.highFinish=t,n.uniforms.clinicFinish={value:e},n.fragmentShader=Tp+n.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+Ep)},r.needsUpdate=!0}})}var Op=2307639,kp=0xd7e2de,Ap=8887195,jp=2586229,Mp=0xb78954;function Np(e){let t=[];function n(e,n,r){e.translate(...r),e.computeBoundingBox();let{min:i,max:a}=e.boundingBox,o=e.attributes.position,s=new Y(n),c=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){let t=.53+.4*(o.getY(e)-i.y)/Math.max(.001,a.y-i.y);c.set([s.r*t,s.g*t,s.b*t],3*e)}e.setAttribute(`color`,new Fr(c,3)),t.push(e.index?e.toNonIndexed():e)}function r(e,t,r,i=.004,a=0){n(new bp(...r,1,Math.min(i,Math.min(...r)*.46)).rotateY(a),e,t)}function i(e,t,r,i,a=i){let o=new K(...t),s=new K(...r).sub(o),c=new Aa(a,i,s.length(),i>.035?28:12);c.applyQuaternion(new Kt().setFromUnitVectors(new K(0,1,0),s.clone().normalize())),n(c,e,o.addScaledVector(s,.5).toArray())}function a(n){let r=new X(af(t),new Z({vertexColors:!0,roughness:.55}));r.name=n,e.add(r),t.length=0}let o=[4.365,.796,-3.82],s=[4.275,1.129,-3.82],c=[4.62,1.363,-3.69];i(Op,o,[4.365,.818,-3.82],.108,.095),i(Mp,[4.365,.818,-3.82],[4.365,.845,-3.82],.028);for(let e of[-.012,.012])i(Op,[4.365,.835,-3.82+e],[s[0],s[1],s[2]+e],.007),i(Op,[s[0],s[1],s[2]+e],[c[0],c[1],c[2]+e],.007);for(let[e,t,n]of[s,c])i(Op,[e,t,n-.021],[e,t,n+.021],.024),i(Mp,[e,t,n+.021],[e,t,n+.026],.012);i(Op,c,[4.65,1.288,-3.65],.029,.054),i(2445132,[4.65,1.288,-3.65],[4.683,1.204,-3.606],.054,.118),i(Mp,[4.683,1.204,-3.606],[4.685,1.199,-3.603],.119),i(0xffedbb,[4.685,1.199,-3.603],[4.686,1.197,-3.602],.112),r(3233364,[4.595,.807,-3.434],[.227,.023,.272],.007,-.08),r(0xe8dabe,[4.599,.812,-3.434],[.221,.015,.265],.003,-.08),r(3563871,[4.595,.822,-3.434],[.227,.005,.272],.002,-.08),r(0xb99b6b,[4.675,.826,-3.427],[.009,.003,.272],.001,-.08),i(Op,[4.749,.803,-3.505],[4.773,.803,-3.37],.006),i(Mp,[4.773,.803,-3.37],[4.776,.803,-3.353],.006,.001),i(Mp,[4.749,.81,-3.505],[4.757,.81,-3.463],.0018),r(3426634,[5.51,.798,-3.435],[.238,.005,.236]),n(new Qo(1,18,12,0,Math.PI*2,0,Math.PI/2).scale(.035,.034,.061),Op,[5.5,.801,-3.43]),r(Ap,[5.5,.834,-3.448],[.006,.005,.018]),a(`Planning • task lamp and writing set`);let l=-4.62,u=-7.365;r(Op,[l,.936,u],[.715,.07,.465],.022),r(kp,[l,1.161,u],[.76,.42,.49],.035),r(4283233,[l,1.365,u],[.755,.026,.473],.01),r(0xa8c2c0,[l,1.405,u],[.75,.066,.47],.026),r(Op,[-4.748,1.157,-7.118],[.358,.285,.028],.012),r(1592400,[-4.748,1.17,-7.102],[.306,.207,.008]),r(8374969,[-4.748,1.17,-7.097],[.114,.006,.003]),r(5467764,[-4.429,1.122,-7.117],[.218,.248,.016]),r(kp,[-4.429,1.122,-7.107],[.203,.234,.014]),r(Op,[-4.429,1.191,-7.095000000000001],[.143,.021,.016]);for(let e=0;e<9;e++)r(Op,[-4.241,1.089,-7.5200000000000005+e*.031],[.006,.142,.011]);i(jp,[-4.4190000000000005,1.301,-7.125],[-4.4190000000000005,1.301,-7.106],.022);for(let e of[.914,1.022])r(jp,[-3.71,e,-7.316],[.51,.027,.209]);for(let e of[-.235,.235])r(jp,[-3.71+e,.97,-7.316],[.023,.119,.2]);for(let e=0;e<10;e++){let t=-3.89+e%5*.09,n=-7.36+Math.floor(e/5)*.088,r=1.174+e%3*.009;i(0xc9d9d7,[t,.927,n],[t,r,n],.026),i(0xf2ede2,[t,1.049,n],[t,1.125,n],.027),i(e<5?7035010:0x9e4842,[t,r,n],[t,r+.033,n],.029)}a(`Diagnostics • analyzer and specimen rack`)}function Pp(){let e=[];function t(t,n,r){let i=t.attributes.position,a=new Y(n),o=[];for(let e=0;e<i.count;e++){let t=r(i.getX(e),i.getY(e),i.getZ(e));o.push(a.r*t,a.g*t,a.b*t)}t.setAttribute(`color`,new Rr(o,3)),e.push(t.index?t.toNonIndexed():t)}let n=new Xo(1,1,48,16),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e)+.5,n=-r.getY(e)*.53,i=Math.min(.772,-.946+1.84*t),a=Math.max(0,1.84*t-1.718),o=Math.max(.648,.551-.535*i)-a-.022*Gt.smoothstep(i,.7,.772),s=.0016*Math.sin(39*i+8*n)+.0012*Math.sin(95*i-12*n);r.setXYZ(e,i+a*.06,o+s+.004*(n/.265)**8,n)}n.computeVertexNormals(),t(n,0xd8d9d3,(e,t,n)=>{let r=Math.max(0,Math.abs(e+.73)-.145,Math.abs(n)-.26);return(.62+.025*Math.sin(e*95+n*5))*(1-.76*Math.exp(-r*32))});let i=-Math.atan(.535),a=new bp(.34,.089,.57,4,.044),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),r=o.getZ(e),i=(1-(t/.17)**2)*(1-(r/.285)**2);o.setY(e,n+Math.max(0,n)*(.65*i-.17*Math.exp(-r*r/.005)))}a.deleteAttribute(`normal`),a.deleteAttribute(`uv`);let s=sf(a);s.computeVertexNormals(),s.setAttribute(`uv`,new Fr(new Float32Array(s.attributes.position.count*2),2)),s.rotateZ(i).translate(-.706,.984,0),t(s,4685440,(e,t)=>.68+.32*Gt.smoothstep(t,.86,1.04));let c=new ao,l=[[-.13,-.25],[.13,-.25],[.13,.25],[-.13,.25]].map(([e,t])=>new K(e,0,t));for(let e=0;e<4;e++){let t=l[e],n=l[(e+1)%4],r=l[(e+2)%4],i=n.clone().sub(t).normalize(),a=r.clone().sub(n).normalize(),o=new K(i.z,0,-i.x).multiplyScalar(.034),s=n.clone().add(o);c.add(new eo(t.clone().add(o),s));let u=new K(a.z,0,-a.x).multiplyScalar(.034);c.add(new no(s,s.clone().add(u),n.clone().add(u)))}let u=new $o(c,88,.0035,5,!0);u.rotateZ(i).translate(-.706,.984,0),t(u,3628637,()=>1);function d(e,n,r,i,a){e.translate(n-5.65,r,i-4.48),t(e,a,(e,t)=>.4+.38*Gt.smoothstep(t,.79,1.03))}for(let[e,t]of[6.61,6.755,6.9].entries()){let n=5.99-.026*e;d(new Aa(.048,.051,.174,20),t,.865,n,0xb1c9c9),d(new Aa(.051,.051,.088,20),t,.881,n,0xe8e7db),d(new Aa(.052,.052,.019,20),t,.908,n,[1929073,9398094,4944262][e]),d(new Aa(.027,.048,.036,20),t,.97,n,0xa5c1c0),d(new Aa(.026,.026,.034,20),t,1.005,n,3426638)}for(let e=0;e<3;e++)d(new bp(.255,.045,.188,2,.017).rotateY(.035*e),6.71,.801+e*.046,5.72,9483188);let f=new X(af(e),new Z({roughness:.83,vertexColors:!0,side:2}));return f.position.set(5.65,0,4.48),f.name=`Exam paper and upholstered headrest`,f}function Fp(){let e=337,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=[],r=[],i=[],a=[3429181,5271625,6323277,7704923,4415038].map(e=>new Y(e)),o=(e,t,i)=>{n.push(e.x,e.y,e.z),r.push(t.r*i,t.g*i,t.b*i)};for(let e=0;e<86;e++){let r=-.25+e*.078+t()*.05,s=new K(-7.87-t()*.29,.54,r),c=.48+.38*t()+.13*Math.sin(r*4),l=(t()-.5)*.48,u=e=>s.clone().add(new K(-.12*e,c*e,l*e*e)),d=a[e%a.length];for(let r=0;r<8;r++){let a=r/8,s=u(a),c=u(a+.125),l=n.length/3;for(let e of[s,c])o(e,d,.46),o(e.clone().addScalar(.004),d,.7);i.push(l,l+1,l+2,l+1,l+3,l+2);let f=e*2.4+r*2.72,p=new K(Math.cos(f),0,Math.sin(f)),m=new K(-p.z,.3,p.x),h=.11+t()*.13,g=.035+t()*.035,_=n.length/3;for(let e=0;e<=5;e++){let t=e/5,n=c.clone().addScaledVector(p,h*t);n.y+=h*(.54*t+.16*Math.sin(t*Math.PI));let r=g*Math.sin(Math.PI*t)**.76;for(let e of[-1,0,1]){let i=n.clone().addScaledVector(m,r*e);i.y-=Math.abs(e)*r*.29,o(i,d,(.55+a*.53+t*.23)*(e===0?1.15:1))}if(e>0)for(let t=0;t<2;t++){let n=_+(e-1)*3+t;i.push(n,n+1,n+3,n+1,n+4,n+3)}}}}let s=new Xr;s.setAttribute(`position`,new Rr(n,3)),s.setAttribute(`color`,new Rr(r,3)),s.setIndex(i);let c=new X(s,new fi({vertexColors:!0,side:2,toneMapped:!1}));return c.name=`Consultation window planting`,c}function Ip(e){e.add(Pp(),Fp())}function Lp(){let e=document.createElement(`canvas`);e.width=1200,e.height=640;let t=e.getContext(`2d`),n=31,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=t.createLinearGradient(0,0,0,520);i.addColorStop(0,`#91b6bb`),i.addColorStop(.54,`#f3dfbf`),i.addColorStop(1,`#f9f1d4`),t.fillStyle=i,t.fillRect(0,0,1200,640),t.fillStyle=`#fff7d9`,t.beginPath(),t.arc(815,148,62,0,Math.PI*2),t.fill(),[`#b2bcb0`,`#829e99`,`#537c7b`,`#345d5d`,`#163e42`].forEach((e,n)=>{let i=e=>230+72*n+54*Math.sin(.005*e+n*2.2)+27*Math.sin(.012*e+n)+9*Math.sin(.041*e);t.fillStyle=e,t.beginPath(),t.moveTo(0,640);for(let e=0;e<=1200;e+=2)t.lineTo(e,i(e)+r()*6);t.lineTo(1200,640),t.fill();for(let e=0;e<1200&&n>1;e+=1+r()*5){let a=i(e)+10,o=(n-1)**2*(r()*10+2);t.beginPath(),t.moveTo(e,a-o);for(let n=1;n<9;n++){let r=o*n*.016;t.lineTo(e+r,a-o+n*o/8),t.lineTo(e+r*.4,a-o+n*o/8)}t.lineTo(e-o*.13,a),t.fill()}});for(let e=0;e<45e3;e++)t.fillStyle=r()>.5?`#ffffff19`:`#112c3017`,t.fillRect(r()*1200,r()*640,1.6,1.6);let a=new wa(e);return a.colorSpace=tt,a.anisotropy=4,a}function Rp(e){let t=[],n=[];function r(e,n,r,i,a,o,s,c=.002,l=0){let u=new bp(i,a,o,1,Math.min(c,a*.45,o*.45,i*.45));u.rotateY(l).translate(e,n,r);let d=new Y(s),f=new Float32Array(u.attributes.position.count*3);for(let e=0;e<f.length;e+=3)d.toArray(f,e);u.setAttribute(`color`,new Fr(f,3)),t.push(u)}for(let e=0;e<3;e++){let t=-5.53+(e-1)*.48;r(t,1.72,.207,.444,.694,.052,3682086,.004),r(t,1.72,.234,.418,.668,.004,0xf7eedb);let i=new Xo(.376,.605),a=i.attributes.uv;for(let t=0;t<a.count;t++)a.setX(t,(e+a.getX(t))/3);n.push(i.translate(t,1.72,.237))}let i=.895;for(let[e,t]of[2575184,0xb07b4f,5269593].entries()){let n=-4.79+e*.016,a=[-.08,.06,-.13][e],o=.32-e*.026,s=.044-e*.006;for(let e of[i+.002,i+s-.002])r(n,e,.43,o,.004,.218,t,.001,a);r(n,i+s/2,.43,o-.009,s-.008,.205,0xe1d5b8,.002,a),r(n+.105*Math.sin(a),i+s/2,.43+.105*Math.cos(a),o,s,.011,t,.005,a),i+=s}for(let e of[-6.31,-5.755,-5.205,-4.65]){for(let t of[-1,1])r(e+t*.064,.763,.725,.016,.022,.044,533e4);r(e,.763,.749,.158,.016,.017,0xbcb7a5,.007)}let a=new X(af(t),new Z({vertexColors:!0,roughness:.54})),o=new X(af(n),new Z({map:Lp(),roughness:.85}));e.add(a,o);for(let e of[...t,...n])e.dispose()}function zp(e){let t=new Un;t.add(e),Rp(t),Ip(t),Np(t);let n=document.createElement(`canvas`);n.width=n.height=1024;let r=n.getContext(`2d`);if(!r)return t;let i=new wa(n);i.colorSpace=tt,i.anisotropy=8;let a=new Z({map:i,roughness:.73}),o=new Map;function s(e,t,n,r,i,a,s=0){let c=t.getAttribute(`uv`);for(let e=0;e<c.count;e++)c.setXY(e,(n%4*256+4+248*c.getX(e))/1024,1-(Math.floor(n/4)*256+252-248*c.getY(e))/1024);t.rotateY(s).translate(r,i,a),o.has(e)||o.set(e,[]),o.get(e).push(t)}let c=`#123e40`,l=`#f5f3e8`;function u(e,t,n){r.save(),r.translate(e%4*256,Math.floor(e/4)*256),r.fillStyle=t,r.fillRect(0,0,256,256),n(),r.restore()}function d(e,t,n,i=c){r.textAlign=`center`,r.font=`bold `+n+`px sans-serif`,r.fillStyle=i,r.fillText(e,128,t,222)}for(let[e,t]of[`GLOVES`,`HAND HYGIENE`,`MASKS`].entries())u(e,l,()=>{r.fillStyle=c,r.fillRect(0,0,256,63),d(`PRECLINIC    /    02`,43,24,l),d(t,146,38),d(e===0?`NITRILE   •   M`:e===1?`SANITIZER`:`DISPOSABLE`,203,21)}),s(`exam`,new Xo(e===1?.2:.161,e===1?.103:.064),e,[4.21,4.75,5.89][e],e===1?1.821:1.775,[.265,.302,.265][e]);u(3,l,()=>{d(`VISION   /   02`,26,14);for(let[e,t]of[`E`,`F  P`,`T  O  Z`,`L  P  E  D`,`P  E  C  F  D`,`E D F C Z P`,`F E L O P Z D`].entries())d(t,[83,125,158,182,201,217,231][e],[56,37,28,22,17,14,11][e],`#192022`);r.fillStyle=`#b34a35`,r.fillRect(35,237,185,4)}),s(`exam`,new Oa(.397,.59,.015),3,7.314,1.61,1.235,-Math.PI/2),u(4,l,()=>{r.fillStyle=`#202c32`;for(let e=11;e<242;e+=5)r.fillRect(e,68,1+e*13%4,110);d(`PC   042  /  LAB`,47,22),d(`SAMPLE`,222,26)});for(let e=0;e<6;e++)s(`lab`,new Aa(.0356,.0356,.087,32,1,!0,.08,4.15),4,-5.16+.11*e,.941,-3.7,-.16+.21*Math.sin(e*7));for(let[e,t]of[`CONSULTATION`,`EXAMINATION`,`DIAGNOSTICS`,`CARE PLANNING`].entries()){u(5+e,c,()=>{r.fillStyle=`#9ad7bf`,r.fillRect(0,0,256,13),d(`0`+(e+1),158,140,l),d(t,218,24,l)});let n=e%2?1:-1;s(`hall`,new Oa(.3,.34,.017),5+e,n*1.546,1.58,e<2?4.66:-1.99,-n*Math.PI/2)}for(let e=0;e<3;e++)u(9+e,l,()=>{r.fillStyle=[`#386767`,`#b4894b`,`#617b89`][e],r.fillRect(0,0,256,47),d(`0`+(e+1),134,75),d(`RECORDS`,197,29)}),s(`office`,new Xo(.064,.102),9+e,[6.09,6.18,6.36][e],1.18,-5.373);u(12,`#243737`,()=>{}),u(13,`#adb9b5`,()=>{}),u(14,`#316e6c`,()=>{});for(let[e,t]of[1.95,2.13,2.31].entries()){let n=7.207;s(`exam`,new Aa(.022,.018,.235,18),13,n,1.564,t);for(let e of[1.453,1.65,1.676])s(`exam`,new Aa(.024,.024,.015,18),12,n,e,t);s(`exam`,new Aa(.02,.022,.105,18),14,n,1.554,t),s(`exam`,new Aa(.042,.036,.05,24).rotateZ(Math.PI/2),12,n,1.718,t),e===0?s(`exam`,new Aa(.007,.026,.063,18).rotateZ(Math.PI/2),12,7.153,1.718,t):(s(`exam`,new Aa(.024,.024,.01,20).rotateZ(Math.PI/2),13,7.18,1.718,t),s(`exam`,new Aa(.017,.017,.014,20).rotateZ(Math.PI/2),12,7.175,1.718,t));let r=1.006+e*.052;s(`exam`,new $o(new Ba([new K(n,1.45,t),new K(7.189,1.25,t-.012),new K(7.2139999999999995,r+.046,t-.006),new K(7.234999999999999,r,t+.049),new K(7.263,r+.055,t+.092),new K(7.3,1.32,t+.074)]),38,.005,7,!1),12,0,0,0)}u(15,`#0c1d29`,()=>{r.fillStyle=`#234452`,r.fillRect(0,0,256,40),d(`STANDBY`,29,21,`#cae9e8`);for(let[e,t]of[`SpO₂`,`Pulse`,`NIBP`].entries()){let n=81+66*e;r.fillStyle=[`#65d7fc`,`#93e8b6`,`#ffd39e`][e],r.textAlign=`left`,r.font=`bold 23px sans-serif`,r.fillText(t,15,n),r.font=`bold 34px monospace`,r.fillText(e===2?`– / –`:`– –`,135,n),r.fillStyle=`#274254`,r.fillRect(15,n+19,225,2)}}),s(`exam`,new Xo(.455,.284),15,4.31,1.41,4.9,Math.PI);function f(e,t,n,r,i,a,o,c){let l=new bp(e,t,n,1,r);l.clearGroups(),l.index||l.setIndex(Array.from({length:l.attributes.position.count},(e,t)=>t)),s(`exam`,l,i,a,o,c)}f(.055,.36,.15,.012,13,7.31,1.54,3.04),f(.21,.07,.085,.008,12,7.2,1.54,3.04),f(.105,.346,.48,.026,13,7.068,1.55,3.04),f(.022,.307,.438,.01,12,7.011,1.55,3.04),s(`exam`,new Xo(.331,.262),15,6.998,1.55,3.009,-Math.PI/2);for(let e=0;e<3;e++)s(`exam`,new Aa(.016,.016,.012,16).rotateZ(Math.PI/2),e===2?14:13,6.995,1.64-e*.052,3.214);for(let e of[-1,1]){let t=3.04+.165*e;s(`exam`,new $o(new Ba([new K(7.062,1.39,t),new K(7.065,1.22,t),new K(7.1,.97+e*.045,t+.024*e),new K(7.18,.92+e*.045,t+.06*e),new K(7.245,1.03,t+.09*e),new K(7.27,1.35,t+.09*e)]),24,.006,6,!1),12,0,0,0),f(.084,.115,.055,.012,14,7.29,1.385,t+.09*e)}for(let[e,n]of o){let r=af(n);if(n.forEach(e=>e.dispose()),!r)continue;let i=new X(r,a);i.name=`Clinical details / `+e,t.add(i)}return t}function Bp(e){let t=new Un,n=e.getObjectByName(`Circle`),r=e.getObjectByName(`Circle_1`);if(!(n instanceof X)||!(r instanceof X))return t;let i=new fr().setFromObject(n),a=i.getCenter(new K);a.y=i.min.y;for(let e of[n,r]){let n=new X(e.geometry.clone().applyMatrix4(e.matrixWorld).translate(-a.x,-a.y,-a.z),e.material);t.add(n)}t.scale.setScalar(.54),t.position.set(-6.285,.895,.427);let o=new Zo(.001,.34,40,8),s=o.attributes.position,c=new Float32Array(s.count*4);for(let e=0;e<s.count;e++){let t=Math.hypot(s.getX(e),s.getY(e));c[4*e+3]=.64*(1-Gt.smoothstep(t,.12,.34))}o.setAttribute(`color`,new Fr(c,4));let l=new X(o,new fi({transparent:!0,vertexColors:!0,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.y=.002,t.add(l),t}var Vp=`data:application/octet-stream;base64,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AAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgICAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAACAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAQEAAQIDAgICAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgEBAQEBAQABAQAAAAAAAAAAAAAAAAAAAAAAAAADAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAEBAwIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgMBAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAgIBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAwIBAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAECAQAAAAEBAQICAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAAAAAAAAAAAAAAEAAQACAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAABAQAAAAEAAAEBAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAABAQEBAQICAgEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQEAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAABAQECAgIDAwMCAgIBAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECAgIDAwMDAwICAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAAAAAAAAAAAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQICAgMDAwMCAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAQABAgICAwQDAwMEAwMDAgICAQEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIAAAABAAAAAAABAQEBAgIDBAMDBAMDAwUCAgIBAQEBAAAAAAAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEBAAAAAAAAAQAAAQICAgQFBQQDBAQEBAQGBgQDAgIDAgEBAQEBAQAAAAAAAAEAAAABAAAAAAAAAAAAAAAAAAECAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAEAwQCAQAAAAMDAAAAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAwIBAQAAAAMCAgEBAQMEAwQBAgMDAgQFBQUFBAUFBAUFBAQDBAUFBAQFBQUEBAUHBwcGBwcHCAYDBAICAgICAwMDAgICAgIBAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgAAAAAAAAAAERAUAQAAAAAAAA8AAAAAAQEBAQEAAAEBAQIBAQEBAQEBAQECAgUKCAkKBQkHBAUCAgMCAQIECgsLCAQDAQECAwICAgECBQcJCw0LCQoKBgMCAgQBAgMDAgMBAQEBAQECAgMEAwICAQMFAwECAwQDAgIAAAAAAAIBAgECAgQJCwkODxAQDAgGBAMCAgQFBAECAgAAAAABAgMEBggJCxEWFBMUFA8ICwkEAwYCAgMEAQEAAAAAAAECAgIDBQMCAwQGCw8XGRgRCwcEBwQDBAQKBQEBAQAAAAAAAQECAwMEBQQEBwsYGhsaGBkUEQ8NBQMEBAMLCwQIDBICAwMGAQIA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`,Hp={"Dev Shah":new URL(`/assets/dev-seated-occlusion-DMLp_vjD.bin`,``+import.meta.url).href,"Jordan Ellis":new URL(`/assets/jordan-seated-occlusion-BaQOQjdg.bin`,``+import.meta.url).href,"Sam Rivera":new URL(`/assets/sam-seated-occlusion-2gG6IIMa.bin`,``+import.meta.url).href};async function Up(e){if(Hp[e])try{let t=await fetch(Hp[e]);if(t.ok)return new Uint8Array(await t.arrayBuffer())}catch{}}function Wp(e,t,n){let r=e.getObjectByProperty(`isSkinnedMesh`,!0);if(!(r instanceof Fi)||!(r.material instanceof Z))return;let i=r.geometry,a=t?n:Uint8Array.from(atob(Vp.split(`,`)[1]),e=>e.charCodeAt(0));if(!a||i.hasAttribute(`color`)||a.length!==i.getAttribute(`position`).count)return;let o=new Uint8Array(a.length*3);for(let e=0;e<a.length;e++){let t=a[e];o[3*e]=Math.round(255-.67*t),o[3*e+1]=Math.round(255-.72*t),o[3*e+2]=Math.round(255-.75*t)}i.setAttribute(`color`,new Fr(o,3,!0));let s=r.material;s.vertexColors=!0,s.metalness=0,s.roughness=.91,s.normalScale.multiplyScalar(.72),s.needsUpdate=!0}function Gp(e,t,n){e.updateWorldMatrix(!0,!0);let r=n===`Dev Shah`,i=n===`Sam Rivera`,a=n===`Jordan Ellis`,o=e.getObjectByName(`Armature`)?.parent;if(!o)return;let s=o.getWorldQuaternion(new Kt),c=(n,r,i)=>{let a=e.getObjectByName(n),o=t.tracks.find(e=>e.name===n+`.quaternion`);if(!a?.parent||!o)return;let c=r.applyQuaternion(s).applyQuaternion(a.parent.getWorldQuaternion(new Kt).invert()).normalize(),l=new Kt().setFromAxisAngle(c,i),u=new Kt;for(let e=0;e<o.values.length;e+=4)u.fromArray(o.values,e).premultiply(l).normalize().toArray(o.values,e)};for(let[e,t]of[[`Left`,1],[`Right`,-1]]){let n=r?.31:i?.075:a?.17:.12;c(e+`ForeArm`,new K(1,0,0),n+(t===1?.025:0)),c(e+`ForeArm`,new K(0,1,0),-t*(r?.12:.06)),r?(c(e+`Hand`,new K(-t*.455,-.24,1),-t*2.58),c(e+`Hand`,new K(1,0,0),-.36)):c(e+`Hand`,new K(1,0,0),-.17)}t.resetDuration()}function Kp(e,t){let n=e.getObjectByProperty(`isSkinnedMesh`,!0);if(!(n instanceof Fi)||!(n.material instanceof Z))return;let r=n.geometry.getAttribute(`skinIndex`),i=n.geometry.getAttribute(`skinWeight`);if(!r||!i)return;let a=n.skeleton.bones.map(e=>/^(head.*|neck|(left|right)(forearm|hand|arm))$/i.test(e.name)),o=new Uint8Array(r.count);for(let e=0;e<o.length;e++){let t=0;for(let n=0;n<4;n++)a[r.getComponent(e,n)]&&(t+=i.getComponent(e,n));o[e]=Math.round(255*Math.min(1,t))}n.geometry.setAttribute(`exposedRegion`,new Fr(o,1,!0));let s=n.material,c=s.onBeforeCompile.bind(s),l=s.customProgramCacheKey();s.customProgramCacheKey=()=>l+`-patient-v1`,s.onBeforeCompile=(e,n)=>{c(e,n),e.uniforms.patientDetail=t,e.vertexShader=`attribute float exposedRegion; varying float vExposedRegion;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vExposedRegion=exposedRegion;`),e.fragmentShader=`uniform bool patientDetail; varying float vExposedRegion;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        float skinWeightMask=0.;
        if (patientDetail) {
          // Reject neutral shirt cuffs, dark hair and coloured sleeves. The
          // continuous transition also preserves the edges of facial hair.
          vec3 albedo=diffuseColor.rgb;
          float warmth=(albedo.r-albedo.b)/max(.03,albedo.r+albedo.b);
          skinWeightMask=vExposedRegion*smoothstep(.06,.30,warmth)
            *smoothstep(.025,.11,albedo.r)*(1.-smoothstep(.68,.94,warmth));
          metalnessFactor=0.;
          roughnessFactor=clamp(roughnessFactor,.64,.94)-.12*skinWeightMask;
          // Preserve contrast in the highlights already present in the scan.
          diffuseColor.rgb*=1.-.15*smoothstep(.24,.84,max(albedo.r,max(albedo.g,albedo.b)));
        }
      `).replace(`#include <opaque_fragment>`,`
        if (patientDetail) {
          vec3 n=normal*mat3(viewMatrix);
          vec3 pt=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 windowDir=normalize(vec3(-7.3,1.93,3.)-pt);
          float facing=dot(n,windowDir);
          float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          // Compress bright window light on the skin without flattening
          // the darker beard, eyebrows or folds in clothing.
          float luminance=dot(outgoingLight,vec3(.2126,.7152,.0722));
          outgoingLight/=1.+skinWeightMask*.48*max(0.,luminance-.44);
          float cheek=max(0.,dot(n,normalize(vec3(.76,.35,.54))));
          outgoingLight+=skinWeightMask*diffuseColor.rgb*vec3(.18,.17,.15)*cheek;
          // Broad, warm scatter at the light terminator and cool grazing
          // highlights on woven fabric facing the consultation window.
          float wrap=max(0.,1.-abs(facing)*1.7);
          outgoingLight+=diffuseColor.rgb*skinWeightMask*wrap*vec3(.25,.12,.075);
          outgoingLight+=vec3(.060,.078,.094)*edge*edge*max(0.,facing)
            *(1.-.65*skinWeightMask);
          // Reduce bounced light at the soles and along the seat contact.
          float seat=1.-smoothstep(.0,.135,abs(pt.y-.46));
          outgoingLight*=mix(.60,1.,smoothstep(.0,.13,pt.y))
            *(1.-.26*seat*max(0.,-n.y));
        }
        #include <opaque_fragment>
      `)},s.needsUpdate=!0}function qp(e,t){let n=e.getObjectByName(`Mesh_261`);if(!(n instanceof X)||!(n.material instanceof fi))return;let r=n.material.map?.image;if(r?.width){n.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      diffuseColor.rgb = 1.0 - exp(-2.35 * diffuseColor.rgb) + vec3(.048,.071,.085);
    `)},n.material.needsUpdate=!0;for(let[i,a]of[`Mesh_243`,`Mesh_244`,`Mesh_245`].entries()){let o=e.getObjectByName(a);if(!(o instanceof X)||!(o.material instanceof fi))continue;let s=document.createElement(`canvas`);s.width=512,s.height=320;let c=s.getContext(`2d`);if(!c)continue;let l=Math.min(r.width,r.height*1.6)*[.64,.86,.52][i],u=l/1.6,d=(r.width-l)*[.13,.52,.85][i];c.filter=[`blur(3px) brightness(1.65) saturate(.72)`,`blur(5px) brightness(1.8) saturate(.58)`,`blur(2px) brightness(1.6) saturate(.84)`][i],c.drawImage(r,d,(r.height-u)*[.18,.56,.85][i],l,u,-25,-16,562,352),c.filter=`none`;let f=c.createLinearGradient(0,0,0,s.height);f.addColorStop(0,`rgba(237,248,255,.48)`),f.addColorStop(.42,`rgba(225,240,244,.16)`),f.addColorStop(.82,`rgba(217,232,230,.76)`),f.addColorStop(1,`rgba(206,219,216,.88)`),c.fillStyle=f,c.fillRect(0,0,s.width,s.height);let p=new wa(s);p.colorSpace=tt,p.flipY=!0;let m=o.material.clone();m.map=p,m.toneMapped=!1,m.onBeforeCompile=e=>{e.uniforms.highWindow=t,e.uniforms.gardenView={value:n.material.map},e.uniforms.cropOffset={value:new G([.15,.48,.77][i],.55)},e.vertexShader=`varying vec3 windowWorld;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
windowWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`uniform bool highWindow; uniform sampler2D gardenView; uniform vec2 cropOffset; varying vec3 windowWorld;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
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
        }`)},o.material=m}}}function Jp(e,t){let n=e.geometry;if(n.hasAttribute(`uv`))return;let{position:r,normal:i}=n.attributes;if(!r||!i)return;let a=new Fr(new Float32Array(r.count*2),2),o=new K;for(let n=0;n<r.count;n++){o.fromBufferAttribute(r,n).add(e.position);let s=Math.abs(i.getX(n)),c=Math.abs(i.getY(n)),l=Math.abs(i.getZ(n)),u=s>Math.max(c,l)?o.z:o.x,d=c>Math.max(s,l)?o.z:o.y;a.setXY(n,u/t,d/t)}n.setAttribute(`uv`,a)}function Yp(e){let t=new Uint8Array(262144),n=73;function r(){return n=Math.imul(n,1664525)+0x3c6ef35f>>>0,n/4294967296}for(let n=0;n<256;n++){let i=r();for(let a=0;a<256;a++){let o=a%4<2==n%4<2,s=r(),c=e===`steel`?214+i*31+s*10:e===`linen`?194+(o?32:0)+s*29:239+s*16,l=4*(n*256+a);t.fill(c,l,l+3),t[l+3]=255}}let i=new Li(t,256,256);return i.wrapS=i.wrapT=_,i.generateMipmaps=!0,i.minFilter=T,i.magFilter=C,i.needsUpdate=!0,i}function Xp(e){let t=e.image,n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);r.drawImage(t,0,0),r.scale(n.width/1024,n.height/1024);for(let e=0;e<3;e++){let t=Math.round(e*1024/3);r.fillStyle=`rgba(39,39,31,.34)`,r.fillRect(t,0,1.5,1024),r.fillRect(0,t,1024,1.5),r.fillStyle=`rgba(255,253,229,.19)`,r.fillRect(t+2,0,1,1024),r.fillRect(0,t+2,1024,1)}let i=new wa(n);return i.flipY=e.flipY,i.colorSpace=e.colorSpace,i.wrapS=e.wrapS,i.wrapT=e.wrapT,i.anisotropy=e.anisotropy,i}function Zp(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.fillRect(0,0,1024,1024);for(let[e,n]of[`Anatomy`,`Physiology`,`Medicine`,`Pathology`,`Nursing`,`Diagnostics`,`Clinical Notes`,`Research`].entries()){t.save(),t.translate(128*e,0),t.fillStyle=`#47423a`,t.font=`bold 30px Georgia`,t.translate(77,117),t.rotate(Math.PI/2),t.fillText(n,0,0,270),t.restore();let r=e%4*256,i=512+Math.floor(e/4)*256;t.fillStyle=`#404840`,t.font=`600 24px Arial`,t.fillText(n,r+19,i+50),t.fillRect(r+20,i+59,211,2),t.font=`18px Arial`,t.fillText(`Records   /   20`+(17+e),r+20,i+88),t.fillText(`LAB    •    `+(302+e),r+19,i+205);for(let n=0;n<44;n++)t.fillRect(r+20+n*4,i+215,1+(n*13+e)%3,20)}let n=new wa(e);return n.colorSpace=tt,n}function Qp(e,t){let n=e.geometry;n.computeBoundingBox();let{min:r,max:i}=n.boundingBox,a=n.attributes.position,o=new Fr(new Float32Array(a.count*2),2),s=e.name.startsWith(`Volume`),c=e.name.startsWith(`Label`),l=s?128*t:t%4*256,u=s?0:512+Math.floor(t/4)*256+(c?128:0);for(let e=0;e<a.count;e++){let t=(i.x-a.getX(e))/(i.x-r.x),n=(i.y-a.getY(e))/(i.y-r.y);o.setXY(e,(l+4+t*(s?120:248))/1024,1-(u+4+n*(s?504:120))/1024)}n.setAttribute(`uv`,o)}function $p(e){let t=new Map,n=new Map,r=Zp(),i,a=0;e.traverse(e=>{if(!(e instanceof X)||!(e.material instanceof Z))return;let o=e.material;if(o.name===`Scanned terrazzo tile`&&o.map){i??=Xp(o.map),o.map=i,o.roughness=.96;return}if(o.name===`Scanned painted plaster`){o.normalScale.setScalar(.15),o.roughness=.98;return}if(/^(Volume|Index_card|Label)[0-9_]*$/.test(e.name)){Qp(e,a++%8);let t=`print`+o.id,i=n.get(t);i||(i=o.clone(),i.map=r,i.roughness=.76,n.set(t,i)),e.material=i;return}if(o.name===`Scanned oak veneer`){Jp(e,1.6);return}if(o.map)return;let s;if(/^(Drawer|Cupboard|Cabinet_door|Cabinet_carcass|Solid_surface|Upstand|Wall_base)/.test(e.name))s=`paint`;else if(/^(Pull|Bracket|Stand|Step_leg)/.test(e.name)||o.name===`Brushed steel`||o.name===`Anodised aluminium`)s=`steel`;else if(o.name===`Material_25`||e.name.startsWith(`Archive_box`))s=`linen`;else return;Jp(e,s===`linen`?.19:.48);let c=s+o.id,l=n.get(c);l||(l=o.clone(),t.has(s)||t.set(s,Yp(s)),l.map=t.get(s),l.roughness=s===`steel`?.34:s===`paint`?.43:.88,n.set(c,l)),e.material=l})}var em=[[`Sky001`,new URL(`/assets/clinic-print-0-CSNAJ0yN.jpg`,``+import.meta.url).href],[`Sky`,new URL(`/assets/clinic-print-1-CN6lbfDI.jpg`,``+import.meta.url).href],[`Sky002`,new URL(`/assets/clinic-print-2-Doq_wMOo.jpg`,``+import.meta.url).href],[`Artwork_field001`,new URL(`/assets/clinic-print-3-lCE8adKH.jpg`,``+import.meta.url).href]];function tm(e,t){e.traverse(e=>{if(!(e instanceof X))return;/^(Trace|Vital_signs)(00[12])?$/.test(e.name)&&(e.visible=!1);let t=/^(?:Reagent|Label|Band|Closure)([0-9]*)$/.exec(e.name);if(t&&e.position.x<-2&&e.position.z<0&&e.position.y>1.2){let n=Number(t[1]);e.position.z+=.023*Math.sin(n*1.7),e.position.x+=.005*Math.cos(n*.85)}});for(let t of[`Artwork_field001`,`Artwork_frame001`,`Artwork_print001`]){let n=e.getObjectByName(t);n&&(n.position.z=6.55)}e.updateMatrixWorld(!0);let n=new Xs,r=[];e.traverse(e=>{e instanceof X&&/^Landscape_print/.test(e.name)&&r.push(e)});for(let[i,a]of em){let o=e.getObjectByName(i);if(!(o instanceof X)||!o.parent)continue;let s=new fr().setFromObject(o).getSize(new K),c=-Math.sign(o.position.x),l=n.load(a,t);l.colorSpace=tt,l.anisotropy=4;let u=new X(new Xo(s.z,s.y),new Z({map:l,roughness:.64,color:0xf5f3ed}));u.name=`Framed photograph `+i,u.position.copy(o.position),u.position.x+=c*(s.x/2+.001),u.rotation.y=c*Math.PI/2,u.receiveShadow=!0,o.parent.add(u);for(let e of r)new fr().setFromObject(e).getCenter(new K).distanceTo(o.position)<.5&&(e.visible=!1)}}function nm(e,t){let n=document.createElement(`canvas`);n.width=1320,n.height=720;let r=n.getContext(`2d`);r.fillStyle=`#122c34`,r.fillRect(0,0,1320,720),r.fillStyle=`#21434a`,r.fillRect(0,0,1320,112),r.fillStyle=`#a0e4d2`,r.fillRect(56,49,46,14),r.fillRect(72,33,14,46),r.font=`600 40px Arial`,r.fillStyle=`#effaf7`,r.fillText(`PreClinic`,126,70),r.textAlign=`right`,r.font=`32px Arial`,r.fillStyle=`#c1dcd8`,r.fillText(`Clinical workstation`,1256,68),r.textAlign=`left`,r.font=`600 72px Arial`,r.fillStyle=`#f5faf9`,r.fillText(e,68,270,1184),r.fillStyle=`#9ec5c5`,r.font=`34px Arial`,r.fillText(`Current patient`,72,365),r.font=`48px Arial`,r.fillStyle=`#e3f1ef`,r.fillText(t,70,431,1180),r.fillStyle=`#34565b`,r.fillRect(72,526,1176,2),r.fillStyle=`#a0e4d2`,r.font=`40px Arial`,r.fillText(`Select this screen or press E to open`,72,625);let i=new wa(n);return i.colorSpace=tt,i.flipY=!0,i.anisotropy=4,i}var rm=1.65,im=[-3.05,3.05],am=1.3,om=2.96,sm=[[-1,1],[1,1],[-1,-1],[1,-1]];function cm(e){if(e.min.z<.14&&e.max.z>-.14||e.max.y>om||e.min.y<-.06)return 0;let t=e.max.x<-1.78?-1:+(e.min.x>1.78);return t?sm.findIndex(([n,r])=>n===t&&r===Math.sign(e.max.z))+1:0}function lm(e,t,n){if(e.x<n?t.min.x<=n:t.max.x>=n)return!1;let r=1/0,i=-1/0;for(let a of[t.min.x,t.max.x]){let o=(n-e.x)/(a-e.x);for(let n of[t.min.z,t.max.z]){let t=Gt.lerp(e.z,n,o);r=Math.min(r,t),i=Math.max(i,t)}}return im.every(e=>i<e-am||r>e+am)}var um=`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,dm=Q.lights_fragment_begin.replaceAll(um,`if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) { ${um} }`),fm=Q.lights_pars_begin.replace(/light.direction = normalize\( lVector \);\s*float lightDistance = length\( lVector \);(?=\s*light.color = pointLight.color;)/,`float lightDistance = length( lVector );
    if ( pointLight.distance > 0.0 && lightDistance >= pointLight.distance ) {
      light.direction = vec3( 0.0 );
      light.color = vec3( 0.0 );
      light.visible = false;
      return;
    }
    light.direction = normalize( lVector );`),pm=fm.replace(`getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay )`,`getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay )
    * (lightDistance * lightDistance / (lightDistance * lightDistance + 0.42))`),mm=`
  vec3 surface = cameraPosition - vViewPosition * mat3(viewMatrix);
  vec3 receiver = surface + (geometryNormal * mat3(viewMatrix)) * 0.08;
  vec4 exposure = texture(fixtureShadows, (receiver.xzy + vec3(8.,8.,0.)) / vec3(16.,16.,3.25));
  float roomWeight = smoothstep(0.95, 2.05, abs(surface.x));
  ${[[4,3,14],[0,5],[2,6,12],[1,7,13]].map((e,t)=>`
    if (surface.x ${t%2?`>`:`<`} 0. && surface.z ${t<2?`>`:`<`} 0. && roomWeight > 0.) {
      ${e.map((e,t)=>hm(e,t)).join(`
`)}
    }`).join(`
`)}
  if (abs(surface.x) < 2.9) {
    ${[8,9,10,11].map(e=>hm(e,3)).join(`
`)}
  }
`;function hm(e,t){return`
    getPointLightInfo(pointLights[${e}], geometryPosition, directLight);
    if (directLight.visible && dot(geometryNormal, directLight.direction) > 0.) {
      directLight.color *= mix(0.08, 1., exposure[${t}])${t<3?` * roomWeight`:``};
      ${um}
    }`}var gm=dm.replace(/#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS; i \+\+ \)[\s\S]*?#pragma unroll_loop_end/,mm);function _m(e,t=!1){let n=t?128:192,r=t?26:40,i=new Uint8Array(n*n*r*(t?4:1)),a=new hn(i,n,n,r);t&&i.fill(255),a.format=t?F:I,a.minFilter=a.magFilter=C,a.needsUpdate=!0;let o=new AbortController;a.addEventListener(`dispose`,()=>o.abort());let s=t?new URL(`/assets/fixture-shadows.bin-DeQsv1CR.gz`,``+import.meta.url):new URL(`/assets/clinic-probes.bin-BMaDV81u.gz`,``+import.meta.url);return fetch(s,{signal:o.signal}).then(async t=>{if(!t.ok||!t.body)throw Error(`Missing room probes`);let n=t.body.pipeThrough(new DecompressionStream(`gzip`)),r=new Uint8Array(await new Response(n).arrayBuffer());if(!o.signal.aborted){if(r.length!==i.length)throw Error(`Invalid room probe dimensions`);i.set(r),a.needsUpdate=!0,e()}}).catch(e=>{o.signal.aborted||console.warn(`Room probes unavailable`,e)}),a}var vm=Q.envmap_physical_pars_fragment.replace(`envMapRotation * reflectVec`,`envMapRotation * roomReflection( reflectVec, roughness )`),ym=`
uniform vec3 roomAnchor;
vec3 roomReflection(vec3 ray, float roughness) {
  if (roomAnchor.y == 0. || roughness >= .8) return ray;
  vec3 point = cameraPosition - vViewPosition * mat3(viewMatrix);
  vec3 center = vec3(sign(roomAnchor.x)*4.5, 1.5, sign(roomAnchor.z)*4.);
  vec3 local = point-center;
  vec3 extent = vec3(2.87,1.5,3.91);
  if (any(greaterThan(abs(local),extent))) return ray;
  vec3 distances = (extent-sign(ray)*local)/max(abs(ray),vec3(.0001));
  float hit = min(distances.x,min(distances.y,distances.z));
  vec3 corrected = normalize(point+ray*hit-roomAnchor);
  return mix(corrected,ray,smoothstep(.38,.8,roughness));
}
`,bm=`
  vec3 clinicPosition = surface;
  float height = clinicPosition.y;
  float floorWeight = 1.0 - smoothstep(0.035, 0.16, height);
  float contact = texture2D(clinicContact, vec2(0.5) + clinicPosition.xz * vec2(0.0625, -0.0625)).r;
  // Sample on the exposed side of each surface to avoid self-shadowing.
  vec3 probePoint = clinicPosition + (geometryNormal * mat3(viewMatrix)) * 0.135;
  vec3 probeUV = (probePoint.xzy + vec3(8., 8., 0.)) / vec3(16., 16., 40./12.);
  float obstruction = texture(clinicProbes, probeUV).r;
  float enclosure = smoothstep(0.13, 0.66, obstruction);
  float edge = min(abs(height), abs(3.0 - height));
  float edgeShade = 1.0 - 0.19 * (1.0 - smoothstep(0.0, 0.45, edge));
  float side = min(7.42 - abs(clinicPosition.x), 7.92 - abs(clinicPosition.z));
  float corner = 1.0 - smoothstep(0.0, 0.7, side);
  float visibility = mix(edgeShade - 0.10 * corner, contact, floorWeight);
  visibility *= 1.0 - enclosure * (0.72 - 0.48 * floorWeight);
  // Cool skylight reaches window-facing surfaces. Mask it with the
  // baked window visibility so the light stops behind furnishings.
  vec3 worldNormal = geometryNormal * mat3(viewMatrix);
  float windowZ = clinicPosition.x < 0. && clinicPosition.z > 0. ? 3. : sign(clinicPosition.z) * 4.7;
  vec3 toWindow = vec3(sign(clinicPosition.x) * 7.3, 1.93, windowZ) - clinicPosition;
  float sky = max(0., dot(worldNormal, normalize(toWindow)));
  float reach = 1. - smoothstep(0.5, 5.4, length(toWindow));
  float access = exposure.r * roomWeight;
  // Diffuse floor return warms undersides, while window spill wraps around
  // curved surfaces. Reuse the existing visibility samples in all presets.
  float floorReturn = (1. - smoothstep(.0,2.45,height)) * max(0.,.55-worldNormal.y);
  float wrap = max(0.,.35+.65*dot(worldNormal,normalize(toWindow)));
  reflectedLight.indirectDiffuse += material.diffuseContribution * (
    vec3(.135,.098,.067)*floorReturn*(1.-enclosure) +
    vec3(.16,.21,.27)*reach*access*wrap);
  // Fade the broad fixture contribution on ceiling surfaces facing down.
  // Keep the luminous panels themselves emissive.
  float ceiling = smoothstep(2.70,2.94,height) * max(0.,-worldNormal.y);
  reflectedLight.directDiffuse *= 1. - .58 * ceiling;
  reflectedLight.directSpecular *= 1. - .76 * ceiling;
  // Diffuse sky bounce reaches the floor through the existing window mask.
  float bounce = max(worldNormal.y,0.) * reach * access;
  reflectedLight.indirectDiffuse += material.diffuseContribution * vec3(.13,.17,.21) * bounce;
  reflectedLight.indirectDiffuse += material.diffuseContribution * vec3(.32,.42,.54) * sky * reach * access;
  reflectedLight.directSpecular *= (1.0 - 0.48 * enclosure) * mix(1., contact, floorWeight);
  if (clinicDetail) {
    // Local task lamp pool on the planning desktop, masked to the
    // worktop so light cannot leak through the desk to the floor.
    if (surface.z < -3.22 && surface.z > -3.98 && surface.x > 4.21 &&
        surface.x < 5.99 && height > .78 && height < .83) {
      vec2 delta=(surface.xz-vec2(4.76,-3.51))*vec2(2.3,2.9);
      float pool=(1.-smoothstep(.04,1.,dot(delta,delta)))*max(0.,worldNormal.y);
      reflectedLight.directDiffuse+=material.diffuseContribution*pool*vec3(1.35,.91,.49);
    }
    // Blend near-surface and broad occlusion at the baked probe spacing.
    vec3 stepUV = worldNormal.xzy * vec3(.0052,.0052,.025);
    float closeAO = texture(clinicProbes, probeUV - stepUV).r;
    float broadAO = texture(clinicProbes, probeUV + stepUV * 1.6).r;
    float cavity = smoothstep(.16,.81,closeAO*.65 + broadAO*.35);
    // Temper the flat environment fill in recesses. The warm floor and
    // cool window bounces below are only added to exposed surfaces.
    float air = (1.-.65*cavity)*(1.-.4*enclosure);
    visibility *= 1. - .29*cavity;
    reflectedLight.indirectDiffuse *= mix(.66,.96,air);
    reflectedLight.directSpecular *= mix(.62,.93,air);
    float daylight = reach * access * air;
    float facing = dot(worldNormal,normalize(toWindow));
    float windowWrap = smoothstep(-.48,.94,facing);
    reflectedLight.indirectDiffuse += material.diffuseContribution * (
      vec3(.40,.55,.76)*daylight*windowWrap +
      vec3(.14,.088,.045)*floorReturn*air);
    // Spread the bright core of the point proxies into a softer pool.
    // Keep the ceiling from flattening into an overexposed white sheet.
    float shoulder = max(0.,dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722))-.65);
    reflectedLight.directDiffuse *= (1.-.21*ceiling)/(1.+.16*shoulder);
  }
  // Use the actual smaller dimensions of the frosted glass inserts on
  // High. Their diffused transmission has a wider penumbra than clear glass.
  bool garden = surface.x < 0. && surface.z > 0.;
  vec2 halfPane = vec2(garden ? 1.58 : 1.12,.77);
  if (clinicDetail && !garden) halfPane = vec2(.955,.60);
  if (roomWeight > .0 && (clinicDetail || access > .01)) {
    float travel=max(0.,(clinicDetail ? 7.27 : 7.3)-abs(surface.x));
    float slant=sign(surface.z)*(clinicDetail ? .18 : .34);
    float slope=clinicDetail ? .74 : .58;
    vec2 pane=surface.zy+travel*vec2(slant,slope)-vec2(windowZ,clinicDetail ? 1.9 : 1.85);
    float spread=.045+.055*travel;
    if (clinicDetail) spread = garden ? .012+.012*travel : .09+.058*travel;
    vec2 opening=1.-smoothstep(halfPane-spread,halfPane+spread,abs(pane));
    float frame=1.-.56*(1.-smoothstep(.0,.035+spread,abs(abs(pane.x)-halfPane.x/3.)));
    float incidence=max(0.,dot(worldNormal,normalize(vec3(sign(surface.x),slope,slant))));
    float sun=opening.x*opening.y*frame*incidence*roomWeight*access;
    vec3 sunlight=vec3(1.18,1.01,.77);
    if (clinicDetail) {
      sunlight = garden ? vec3(7.2,5.7,3.7) : vec3(3.4,3.2,2.95);
      if (opening.x*opening.y*incidence > .0 && textureSize(windowDepth,0).x > 1) {
        // Each channel is a window. Compare depths before filtering so
        // silhouettes stay intact where a counter meets the floor.
        int channel=(surface.x>0. ? 1 : 0)+(surface.z<0. ? 2 : 0);
        vec2 uv=pane*vec2(.25,.5)+.5;
        vec2 d=vec2(.0016,.0032)*(garden ? 1. : 2.);
        vec4 depth=vec4(texture(windowDepth,uv+d)[channel],texture(windowDepth,uv-d)[channel],
          texture(windowDepth,uv+vec2(d.x,-d.y))[channel],texture(windowDepth,uv+vec2(-d.x,d.y))[channel]);
        float lit=dot(smoothstep(vec4(travel-.055),vec4(travel-.019),depth),vec4(.25));
        sun=opening.x*opening.y*frame*incidence*roomWeight*lit;
      }
      // A broad skirt of reflected light around the sunlit patch.
      vec2 skirt=1.-smoothstep(halfPane,halfPane+vec2(.95,.72),abs(pane));
      reflectedLight.indirectDiffuse += material.diffuseContribution *
        vec3(.19,.155,.105)*skirt.x*skirt.y*incidence*access;
    }
    reflectedLight.directDiffuse += material.diffuseContribution * sunlight*sun;
  }
  if (clinicDetail && worldNormal.y>.78) {
    // Intersect only upward facing floors and counters with the glazing
    // and ceiling panels. No screen-space readback or additional scene pass.
    float counter = smoothstep(.65,.76,height)*(1.-smoothstep(1.07,1.18,height));
    float strength = max(floorWeight*contact,counter*.52);
    if (strength>.01) {
      vec3 ray = reflect(normalize(surface-cameraPosition),worldNormal);
      float sheen = pow(1.-clamp(ray.y,0.,1.),3.);
      float rough = clamp(material.roughness,.18,1.);
      vec3 gloss=vec3(0.);
      if (roomWeight>.0 && ray.x*sign(surface.x)>.05) {
        float distanceX=toWindow.x/ray.x;
        vec2 hit=(surface+ray*distanceX).zy-vec2(windowZ,1.90);
        float blur=.075+rough*(garden ? .108 : .145)*abs(distanceX);
        vec2 paneMask=1.-smoothstep(halfPane-blur,halfPane+blur,abs(hit));
        float bars = garden ? smoothstep(.0,.055+blur,abs(abs(hit.x)-halfPane.x/3.)) : 1.;
        gloss=vec3(.38,.49,.64)*paneMask.x*paneMask.y*access*mix(.62,1.,bars);
      }
      if (ray.y>.08) {
        vec2 hit=surface.xz+ray.xz*((2.88-height)/ray.y);
        if (abs(surface.x)<1.65) {
          float panel=abs(mod(hit.y,4.)-2.);
          gloss+=vec3(.16,.175,.18)*(1.-smoothstep(.05,.72,abs(hit.x)))*
            (1.-smoothstep(.2,1.35,panel))*(1.-smoothstep(7.,8.,abs(hit.y)))*exposure.a;
        } else if (hit.x*surface.x>0. && hit.y*surface.z>0.) {
          // Diffuser panels are 1.05 x .58 m at x = +/-4.60. The lab
          // uses task strips, and planning only has the inner panel.
          float dz=abs(abs(hit.y)-1.80);
          if (surface.z>0.) dz=min(dz,abs(hit.y-5.50));
          if (surface.z>0. || surface.x>0.) {
            vec2 blur=vec2(.08+.31*rough/max(.35,ray.y));
            vec2 panel=1.-smoothstep(vec2(.525,.29)-blur,vec2(.525,.29)+blur,
              vec2(abs(abs(hit.x)-4.60),dz));
            gloss+=vec3(.23,.208,.175)*panel.x*panel.y*exposure.g*roomWeight;
          }
        }
      }
      reflectedLight.indirectSpecular += gloss*(.25+sheen)*strength*(1.12-.32*rough);
    }
  }
  reflectedLight.indirectDiffuse *= mix(0.20, 1.0, visibility);
  reflectedLight.indirectSpecular *= mix(0.45, 1.0, visibility);
  reflectedLight.directDiffuse *= mix(0.29, 1.0, visibility);
`;function xm(e,t,n,r,i=new Vc(!1),a=new Vc(null),o=new Vc(new K)){let s=new Set;e.traverseVisible(e=>{if(!(e instanceof X))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e instanceof Z&&!(e instanceof us&&e.transmission>0)&&s.add(e)});for(let e of s)e.customProgramCacheKey=()=>t?`clinic-contact`:`clinic-standard`,e.onBeforeCompile=e=>{t&&n&&r&&(e.uniforms.clinicDetail=i,e.uniforms.windowDepth=a,e.uniforms.roomAnchor=o,e.fragmentShader=e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,ym+vm),e.uniforms.fixtureShadows={value:r},e.uniforms.clinicProbes={value:n},e.uniforms.clinicContact={value:t},e.fragmentShader=`uniform bool clinicDetail; uniform highp sampler3D fixtureShadows, clinicProbes; uniform highp sampler2D windowDepth; uniform sampler2D clinicContact;
`+e.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
`+bm)),e.fragmentShader=e.fragmentShader.replace(`#include <lights_pars_begin>`,t?pm:fm).replace(`#include <lights_fragment_begin>`,r?gm:dm)},e.needsUpdate=!0}function Sm(e,t){let n=sm.map(()=>new fr),r=new Map,i=new fr,a=new K;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof X)||e instanceof Fi||e instanceof Yi)return;e.geometry.boundingBox||e.geometry.computeBoundingBox(),i.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld);let o=cm(i);if(e.layers.set(o),o&&n[o-1].union(i),Array.isArray(e.material)||e.material.transparent||e.geometry.groups.length>1||e.morphTargetInfluences||t.has(e)||e.children.length||!e.geometry.index&&e.matrixWorld.determinant()<0||e.customDepthMaterial||e.customDistanceMaterial)return;i.getCenter(a);let s=e.geometry,c=Object.entries(s.attributes).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${e}:${t.itemSize}:${t.normalized}:${t.array.constructor.name}`).join(`,`),l=[e.material.id,o,Math.floor(a.x/3),Math.floor(a.z/3),e.castShadow,e.receiveShadow,e.renderOrder,!!s.index,c].join(`/`),u=r.get(l)??[];u.push(e),r.set(l,u)});let o=new Set;for(let t of r.values()){if(t.length<3)continue;let n=t.map(e=>{let t=e.geometry.clone().applyMatrix4(e.matrixWorld);if(e.matrixWorld.determinant()<0&&t.index){let e=t.index;for(let t=0;t<e.count;t+=3){let n=e.getX(t+1);e.setX(t+1,e.getX(t+2)),e.setX(t+2,n)}let n=t.getAttribute(`tangent`);if(n)for(let e=0;e<n.count;e++)n.setW(e,-n.getW(e))}return t}),r=af(n);for(let e of n)e.dispose();if(!r)continue;let i=t[0],a=new X(r,i.material);a.layers.mask=i.layers.mask,a.castShadow=i.castShadow,a.receiveShadow=i.receiveShadow,a.renderOrder=i.renderOrder,e.add(a);for(let e of t)o.add(e.geometry),e.removeFromParent()}e.traverse(e=>{e instanceof X&&o.delete(e.geometry)}),o.forEach(e=>e.dispose());let s=Array.from({length:n.length+1},()=>({fixtures:[],lastEye:new K(1/0,1/0,1/0)}));for(let e of n)e.isEmpty()||e.expandByScalar(.002);e.traverseVisible(e=>{if(!(e instanceof X)||!e.frustumCulled||e.children.length||e instanceof Fi||e instanceof Yi||e.morphTargetInfluences||t.has(e))return;e.geometry.boundingBox||e.geometry.computeBoundingBox();let n=e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld);n.expandByScalar(.002);let r=e.layers.mask;s[Math.log2(r)].fixtures.push({mesh:e,mask:r,box:n,blocked:!1})});let c=new $i,l=new J,u=new J,d=!0,f=1,p=s.reduce((e,t)=>e+t.fixtures.length,0),m=0,h=!1;return(e,t=!0)=>{if(d||!t){if(d=!1,h){for(let e of s)for(let{mesh:t,mask:n}of e.fixtures)t.layers.mask=n;h=!1}return e.layers.enableAll(),0}if(e.updateMatrixWorld(),l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),h&&l.equals(u))return e.layers.mask=f,m;h=!0,u.copy(l),c.setFromProjectionMatrix(l);let r=e.position;f=1,m=p;for(let e=0;e<s.length;e++){if(e){let t=n[e-1];if(t.isEmpty()||!c.intersectsBox(t))continue;let[i,a]=sm[e-1];if(i*r.x>1.79&&a*r.z<-.14||lm(r,t,-1.65)||lm(r,t,rm))continue;f|=1<<e}let{fixtures:t,lastEye:i}=s[e],a=!i.equals(r);a&&i.copy(r);for(let n of t){let{mesh:t,mask:i,box:o}=n;a&&e&&(n.blocked=lm(r,o,-1.65)||lm(r,o,rm)),t.layers.mask=!n.blocked&&c.intersectsBox(o)?i:0,t.layers.mask&&m--}}return e.layers.mask=f,m}}function Cm(e){e.traverse(e=>{if(!(e instanceof X))return;let t=e.material;t instanceof us&&t.name===`wall_clock_glass`&&t.thickness===0&&t.transmission&&(t.transmission=0,t.transparent=!0,t.opacity=.09,t.depthWrite=!1,t.needsUpdate=!0)})}var wm={lights:[{name:`Window light`,position:[7.21999979019165,1.75,4.800000190734863],color:[.7300000190734863,.8700000047683716,1],intensity:23,radius:3.8},{name:`Window light.001`,position:[7.21999979019165,1.75,-4.800000190734863],color:[.7300000190734863,.8700000047683716,1],intensity:23,radius:3.8},{name:`Window light.002`,position:[-7.21999979019165,1.75,-4.800000190734863],color:[.7300000190734863,.8700000047683716,1],intensity:23,radius:3.8},{name:`Consultation ceiling bounce`,position:[-5.050000190734863,2.640000104904175,3.0999999046325684],color:[1,.9100000262260437,.8100000023841858],intensity:12.011999664306641,radius:3.8},{name:`Daylight at consultation window`,position:[-7.25,1.9500000476837158,3],color:[.7400000095367432,.8700000047683716,1],intensity:23,radius:3.8},{name:`Examination ceiling bounce`,position:[4.699999809265137,2.7699999809265137,3.799999952316284],color:[1,.9100000262260437,.8100000023841858],intensity:17.16,radius:3.8},{name:`Laboratory ceiling bounce`,position:[-4.5,2.75,-3.700000047683716],color:[1,.9100000262260437,.8100000023841858],intensity:14.87199966430664,radius:3.8},{name:`Planning ceiling bounce`,position:[4.599999904632568,2.75,-3.5999999046325684],color:[1,.9100000262260437,.8100000023841858],intensity:13.728000335693359,radius:3.8},{name:`Corridor fill 1`,position:[0,2.759999990463257,6],color:[1,.9100000262260437,.8100000023841858],intensity:4.919200134277344,radius:2.9},{name:`Corridor fill 2`,position:[0,2.759999990463257,2],color:[1,.9100000262260437,.8100000023841858],intensity:4.919200134277344,radius:2.9},{name:`Corridor fill 3`,position:[0,2.759999990463257,-2],color:[1,.9100000262260437,.8100000023841858],intensity:4.919200134277344,radius:2.9},{name:`Corridor fill 4`,position:[0,2.759999990463257,-6],color:[1,.9100000262260437,.8100000023841858],intensity:4.919200134277344,radius:2.9},{name:`Task light.001`,position:[-4.849999904632568,1.5,-.41600000858306885],color:[1,.8299999833106995,.6600000262260437],intensity:4.936800117492676,radius:2.9},{name:`Task light.003`,position:[5.230000019073486,2.384000062942505,-.4269999861717224],color:[1,.8299999833106995,.6600000262260437],intensity:4.184400100708008,radius:2.9},{name:`Task light.005`,position:[-4.78000020980835,2.384000062942505,7.559999942779541],color:[1,.8299999833106995,.6600000262260437],intensity:4.184400100708008,radius:2.9}],fixtures:[{x:-4.840000033378601,z:-.45000000298023224,w:4.059999704360962,d:.5400000512599945},{x:-4.840000152587891,z:-.44999998807907104,w:4.114999771118164,d:.6299999952316284},{x:5.429999947547913,z:7.46999979019165,w:2.9000003337860107,d:.5399999618530273},{x:5.429999828338623,z:7.46999979019165,w:2.9549999237060547,d:.630000114440918},{x:4.309999942779541,z:4.989999771118164,w:.5059995651245117,d:.1510000228881836}]},Tm=[{x:-7.55,z:0,w:.2,d:16.2},{x:7.55,z:0,w:.2,d:16.2},{x:0,z:-8,w:15.1,d:.2},{x:0,z:8,w:15.1,d:.2},{x:-1.65,z:-6.08,w:.18,d:3.84},{x:-1.65,z:0,w:.18,d:3.8},{x:-1.65,z:6.08,w:.18,d:3.84},{x:-4.58,z:0,w:5.78,d:.22},{x:1.65,z:-6.08,w:.18,d:3.84},{x:1.65,z:0,w:.18,d:3.8},{x:1.65,z:6.08,w:.18,d:3.84},{x:4.58,z:0,w:5.78,d:.22},{x:-5.48,z:.42,w:2.24,d:.5},{x:7.01,z:6.82,w:.14,d:.86},{x:0,z:-7.54,w:2.25,d:.52},{x:-6.1,z:2.5,w:.86,d:.75},{x:-6.35,z:3.55,w:.61,d:.61},{x:-5,z:4.65,w:1.92,d:.88},{x:-4.15,z:-7.36,w:2.187,d:.656},{x:4.04,z:-4.86,w:.65,d:.72},{x:-6.79,z:6.55,w:.7,d:.59},{x:6.7977,z:-6.7995,w:.642,d:.7198},{x:-1.1035,z:7.3252,w:.8321,d:.8185},{x:6.1,z:-5.5,w:1.41,d:.57},{x:5.1,z:-3.6,w:1.78,d:.76},{x:5.65,z:4.48,w:2.12,d:.84},{x:5.68,z:5.39,w:.59,d:.59},{x:2.86,z:6.2,w:.8847,d:1.1191},{x:3.27,z:1.22,w:.45,d:.45},{x:6.72,z:5.85,w:.48,d:.68},{x:6.1,z:1,w:1.4,d:.57},{x:-5.32,z:-3.6,w:1.65,d:.87},{x:-6.2,z:-5.5,w:1.4,d:.57}];function Em(e){let t=new ao,n=(e,t)=>new K(e,2.74,t);t.add(new eo(n(4.52,3.66),n(6.3,3.66))),t.add(new no(n(6.3,3.66),n(7.01,3.66),n(7.01,4.38))),t.add(new eo(n(7.01,4.38),n(7.01,7.24)));let r=new Z({color:0xb1bdbc,metalness:.46,roughness:.42}),i=new X(new $o(t,48,.019,8,!1),r);e.add(i);let a=new Aa(.012,.012,.24,10);for(let[t,n]of[[4.63,3.66],[6.1,3.66],[7.01,4.66],[7.01,6.32],[7.01,7.2]]){let i=new X(a,r);i.position.set(t,2.8600000000000003,n),e.add(i)}let o=[],s=[];for(let e=0;e<=20;e++){let t=e/20;for(let n=0;n<=64;n++){let r=n/64,i=r*Math.PI*18,a=7.01+Math.sin(i+t*.43)*(.041+.017*t)+.011*Math.sin(t*7+r*4),c=2.69-t*2.28+.025*Math.sin(i)*t**8,l=6.39+.86*r+.011*Math.sin(i+t*.7);if(o.push(a,c,l),e<20&&n<64){let t=e*65+n;s.push(t,t+1,t+64+1,t+1,t+64+2,t+64+1)}}}let c=new Xr;c.setAttribute(`position`,new Rr(o,3)),c.setIndex(s),c.computeVertexNormals();let l=new X(c,new us({color:8297887,roughness:.92,side:2,sheen:.55,sheenColor:0xc0d0cb,sheenRoughness:.8}));l.receiveShadow=!0,e.add(l)}function Dm(e){let t=new Un;t.name=`Corridor and consultation architectural fit-out`;let n=[];Em(t),n.push({x:7.01,z:6.82,w:.14,d:.86});let r=new Map;function i(e,t,n,i=.008){let a=new bp(...t,1,Math.min(i,...t.map(e=>e*.45)));a.translate(...n);let o=r.get(e)??[];o.push(a),r.set(e,o)}function a(e,n,r,i=0){let a=new fi({map:e,toneMapped:!1}),o=new X(new Xo(...n),a);o.position.set(...r),o.rotation.y=i,t.add(o)}function o(t,n,r,i,o=[640,256]){let s=document.createElement(`canvas`);[s.width,s.height]=o;let c=s.getContext(`2d`);if(!c)return;i(c);let l=new wa(s);l.colorSpace=tt,l.anisotropy=4,e.push(l),a(l,t,n,r)}let s=new Z({color:3687749,roughness:.46,metalness:.2}),c=new Z({color:0xb8c4bd,roughness:.78}),l=new Z({color:3557699,roughness:.81}),u=new Z({color:0x9d8865,roughness:.44,metalness:.54}),d=new Z({color:7888707,roughness:.67}),f=new fi({color:0xf6e8d5});for(let e of[-5.05,0,5.05])i(s,[2.82,.029,.135],[0,2.962,e]),i(c,[2.81,.106,.096],[0,2.929,e+.017]);for(let e of[-6.02,-1.07,4.11]){i(s,[.557,.022,.314],[0,2.953,e]);for(let t=0;t<7;t++)i(c,[.502,.017,.018],[0,2.942,e-.118+t*.039])}for(let e of[-3.05,3.05])for(let t of[-1,1])i(u,[.043,.007,2.31],[t*1.4,.025,e]),i(c,[.37,.006,2.28],[t*1.63,.022,e]);for(let[e,t,n,r]of[[`01`,`Consultation Suite`,-1,3.05],[`02`,`Examination Bay`,1,3.05],[`03`,`Diagnostics Lab`,-1,-3.05],[`04`,`Care Planning Office`,1,-3.05]]){let a=-n*Math.PI/2;i(s,[.091,.326,2.32],[n*1.401,2.795,r]),o([2.28,.294],[n*1.351,2.795,r],a,r=>{r.fillStyle=n<0?`#263e39`:`#354449`,r.fillRect(0,0,768,112),r.fillStyle=`#d4b17c`,r.fillRect(0,0,105,112),r.fillStyle=`#262d28`,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`700 51px system-ui`,r.fillText(e,51,57),r.fillStyle=`#fbf7ed`,r.textAlign=`left`,r.font=`600 46px system-ui`,r.fillText(t,141,57,610)},[768,112])}i(l,[2.16,.35,.46],[0,.205,-7.54],.075),i(d,[2.25,.073,.52],[0,.406,-7.54],.032);let p=new Z({color:5469294,roughness:.93});for(let e of[-.64,0,.64])i(p,[.615,.087,.42],[e,.468,-7.53],.041);i(s,[2.36,1.04,.112],[0,1.99,-7.81]),i(u,[2.39,.015,.114],[0,2.52,-7.8]),i(f,[2.21,.013,.029],[0,2.51,-7.734]),n.push({x:0,z:-7.54,w:2.25,d:.52}),o([2.28,.956],[0,1.99,-7.751],0,e=>{e.fillStyle=`#28413e`,e.fillRect(0,0,768,320),e.fillStyle=`#d9ba87`,e.font=`600 22px system-ui`,e.fillText(`PRECLINIC`,48,55),e.fillStyle=`#fbf7ed`,e.font=`600 53px system-ui`,e.fillText(`Outpatient clinic`,45,125),e.fillStyle=`#7e9a91`,e.fillRect(48,155,672,2),e.fillStyle=`#f0eadc`,e.font=`500 27px system-ui`,e.fillText(`←  Diagnostics lab`,48,221),e.fillText(`Care planning  →`,430,221),e.fillStyle=`#cbd6cf`,e.font=`400 21px system-ui`,e.fillText(`03`,48,266),e.fillText(`04`,430,266)},[768,320]);let m=new mc(0xffeed5,7,3.3,2);m.position.set(0,2.4,-7.42),t.add(m);for(let[e,n]of r){let r=af(n);for(let e of n)e.dispose();if(!r)continue;let i=new X(r,e);i.receiveShadow=!0,t.add(i)}return{group:t,footprints:n}}function Om(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=e===`tile`?[188,191,184]:e===`vinyl`?[188,183,173]:[231,229,219],i=n.createImageData(256,256),a=9137;for(let t=0;t<256;t++)for(let n=0;n<256;n++){a=Math.imul(a,1664525)+0x3c6ef35f>>>0;let o=(a/4294967296-.5)*(e===`ceiling`?24:12),s=a/4294967296,c=e===`vinyl`?s>.975?21:s<.035?-17:0:0,l=e===`tile`&&(n<3||t<3)?26:0,u=(t*256+n)*4;for(let e=0;e<3;e++)i.data[u+e]=r[e]+o+c-l;i.data[u+3]=255}n.putImageData(i,0,0);let o=new wa(t);return e!==`wall`&&(o.colorSpace=tt),o.wrapS=o.wrapT=_,o.anisotropy=4,o}function km(e,t,n,r){let i=new Un;i.name=`Consultation suite`;let a=[],o=(e,t=.75,n=0)=>new Z({color:e,roughness:t,metalness:n}),s=o(0xd2d0c5),c=o(4932407,.39,.6),l=new Z({color:7637628,roughness:.91,bumpMap:t,bumpScale:.009}),u=o(3492675,.89),d=o(0xd7d4cc,.39),f=o(2435881,.88),p=o(0xc7c5ba,.95),m=Om(`vinyl`);m.repeat.set(3.14,4.82),n.push(m);let h=new Z({color:0xc4c1b9,map:m,roughness:.64}),g=new fi({color:0xf6e8d5}),_=new Map;function v(e,t,n,r,i,a=0,o=0,s=0){e.rotateX(a).rotateY(o).rotateZ(s).translate(n,r,i);let c=_.get(t)??[];c.push(e.index?e.toNonIndexed():e),e.index&&e.dispose(),_.set(t,c)}function b(e,t,n,r,i,a,o,s=.008,c=0){v(new bp(t,n,r,2,Math.min(s,t*.45,n*.45,r*.45)),e,i,a,o,0,0,c)}function x(e,t,n){v(new $o(new Ba(n.map(e=>new K(...e))),22,t,8),e,0,0,0)}let S=(e,t,n,r)=>b(s,.2,t-e,r-n,-7.5,(e+t)/2,(n+r)/2);S(0,3,-8.04,1.09),S(0,3,4.91,8.04),S(0,.87,1.09,4.91),S(2.61,3,1.09,4.91),b(d,.59,.074,3.9,-7.46,.86,3),b(c,.27,.071,3.84,-7.5,2.595,3);for(let e of[1.12,2.37,3.63,4.88])b(c,.27,1.72,.046,-7.5,1.73,e);b(c,.18,.033,3.78,-7.54,1.15,3);for(let e of[1.18,2.31,2.43,3.57,3.69,4.82])b(f,.015,1.51,.018,-7.39,1.88,e);b(f,.016,.019,3.65,-7.39,2.55,3),b(f,.016,.018,3.65,-7.39,1.18,3);let C=o(9210992),w=o(0xb0aa92),T=[4676917,7438921,9608021,5075536].map(e=>new Z({color:e,roughness:.88,emissive:e,emissiveIntensity:.26})),E=new Xs().load(new URL(`/assets/consultation-garden-CJTszsfn.webp`,``+import.meta.url).href,r);E.colorSpace=tt,E.anisotropy=4,E.wrapS=y,E.repeat.x=2,E.offset.x=-.5,n.push(E);let D=new X(new Xo(34,8.5),new fi({map:E,color:new Y(0xf3fbff).multiplyScalar(1.34),toneMapped:!1}));D.position.set(-13.85,3.36,3),D.rotation.y=Math.PI/2,i.add(D),b(C,6.5,.16,10,-10.7,-.08,3),b(w,.26,1.02,9,-10.46,.51,3),b(d,.33,.075,9,-10.46,1.04,3);for(let e=0;e<29;e++){let t=-.7+e*.26,n=-8.9+Math.sin(e*2.4)*.32;for(let r=0;r<5;r++)v(new Qo(1,7,4).scale(.052,.4+.12*Math.sin(e),.034),T[(e+r)%4],n+r*.075,.46,t+(r-2)*.08,(r-2)*.24,0,.32*Math.cos(e))}b(u,2.65,.11,4.74,-6.02,2.953,3.05,.055),b(p,2.61,.09,4.69,-6.02,2.884,3.05,.043);for(let t of[.74,5.36])b(e,2.53,.045,.054,-6.02,2.855,t);for(let t of[-7.27,-4.77])b(e,.055,.045,4.67,t,2.855,3.05);for(let e of[-6.78,-5.1])b(c,.074,.02,4.3,e,2.829,3.05),b(g,.047,.006,4.23,e,2.817,3.05);v(new Xo(3.14,4.82),h,-5.8,.02,3.04,-Math.PI/2),b(c,3.12,.008,.018,-5.8,.022,5.45),b(c,.017,.008,4.82,-4.23,.021,3.04);let O=new mc(0xfff0dd,8.2,4.5,2);O.position.set(-5.1,2.29,3.73),i.add(O);for(let t of[2.19,2.81])x(c,.019,[[-5.76,.45,t],[-5.68,.07,t],[-5.76,.026,t],[-6.45,.026,t],[-6.52,.18,t],[-6.4,.65,t],[-6.3,.66,t],[-5.76,.66,t]]),b(e,.61,.046,.078,-6.05,.675,t,.022);b(u,.64,.055,.61,-6.13,.407,2.5,.026),b(l,.65,.128,.65,-6.1,.49,2.5,.061),b(u,.12,.64,.67,-6.43,.81,2.5,.055,.14),b(l,.16,.61,.655,-6.36,.81,2.5,.074,.14),a.push({x:-6.1,z:2.5,w:.86,d:.75}),v(new Aa(.22,.24,.038,40),c,-6.35,.031,3.55),v(new Aa(.027,.042,.4,20),c,-6.35,.24,3.55),v(new Aa(.305,.296,.045,48),d,-6.35,.45,3.55);let k=o(0xe5dfcf);b(u,.2,.074,.12,-6.4,.508,3.54,.012),b(k,.075,.023,.066,-6.4,.552,3.54,.008),a.push({x:-6.35,z:3.55,w:.61,d:.61}),b(u,1.9,.046,.86,-5,.731,4.65,.021),b(e,1.92,.042,.88,-5,.774,4.65,.02);for(let e of[-5.78,-4.22])b(c,.047,.69,.68,e,.365,4.69,.021),b(u,.059,.038,.68,e,.03,4.69,.017);b(e,1.49,.49,.033,-5,.454,4.99,.015),a.push({x:-5,z:4.65,w:1.92,d:.88});for(let[t,n]of _){let r=af(n);for(let e of n)e.dispose();if(!r)continue;let a=new X(r,t);a.castShadow=t===s||t===l||t===u||t===e||t===c,a.receiveShadow=!0,i.add(a)}return{group:i,footprints:a}}function Am(e,t){let n=new Un;n.name=`Examination, diagnostics and planning fit-out`;let r=[],i=new Map,a=(e,t,n=0)=>new Z({color:e,roughness:t,metalness:n}),o=a(0xe3e5df,.44),s=a(0xeeeae0,.34),c=a(4809833,.72),l=a(0xb5babe,.35,.65),u=a(2436658,.65),d=a(7903640,.71),f=a(0xa0b7b8,.7),p=a(0xb6aea1,.93),m=new fi({color:0xeaf7ff,toneMapped:!1});function h(e,t,n,r=0){let a=r?new bp(...t,2,Math.min(r,Math.min(...t)/2)):new Oa(...t).toNonIndexed();a.translate(...n);let o=i.get(e)??[];o.push(a),i.set(e,o)}function g(t,r,i,a,o,s){let c=document.createElement(`canvas`);c.width=640,c.height=192;let l=c.getContext(`2d`);if(!l)return;l.fillStyle=i,l.fillRect(0,0,640,192),l.fillStyle=`#d4b780`,l.fillRect(33,34,4,124),l.fillStyle=`#fbf6ee`,l.font=`600 44px system-ui`,l.fillText(t,59,92,546),l.fillStyle=`#d2ddd7`,l.font=`400 25px system-ui`,l.fillText(r,60,135,545);let u=new wa(c);u.colorSpace=tt,u.anisotropy=4,e.push(u);let d=new X(new Xo(a,a*.3),new fi({map:u,toneMapped:!1}));d.position.set(...o),d.rotation.y=s,n.add(d)}function _(e,t,r,i,a,o){let s=new fc(e,t,a,o,.62,2);s.position.set(...i),s.target.position.set(...r),n.add(s,s.target)}h(c,[4.68,2.24,.065],[4.91,1.277,7.822]);for(let e of[3.15,4.32,5.49,6.66])h(f,[1.159,2.215,.042],[e,1.278,7.777],.008);h(u,[4.62,.108,.079],[4.91,.158,7.772]),h(l,[4.45,.052,.071],[4.89,1.316,7.73],.009);for(let e of[3.08,4.25,5.42,6.59])h(c,[.071,.053,.07],[e,1.316,7.69],.01);h(u,[2.49,.45,.315],[5.77,2.08,7.667],.021);for(let e of[4.948,5.77,6.592])h(t,[.809,.429,.05],[e,2.083,7.49],.011),h(l,[.167,.023,.032],[e,1.937,7.456],.01);h(x(),[2.32,.031,.058],[5.77,1.84,7.529],.01),h(m,[2.23,.009,.036],[5.77,1.823,7.524],.004),g(`Examination bay`,`Clean supplies`,`#2c4a4a`,1.36,[3.39,2.124,7.749],Math.PI);for(let[e,t,n]of[[3.475,.265,.338],[3.955,.21,.27]])h(o,[t,n,.134],[e,1.43,7.668],.035),h(u,[t*.62,.041,.023],[e,1.345,7.596],.01),h(s,[t*.52,.059,.006],[e,1.318,7.584],.002);h(o,[.422,.185,.122],[6.491,1.555,7.667],.024),h(c,[.253,.059,.016],[6.491,1.546,7.599],.009),h(u,[1.98,.05,.645],[5.54,2.944,5.33],.025),h(o,[1.915,.052,.602],[5.54,2.924,5.33],.023),h(m,[1.8,.01,.497],[5.54,2.893,5.33],.006),_(0xf7fbff,23,[5.6,.6,4.25],[5.54,2.872,5.33],5.8,.84),_(0xfff4e6,8,[6.1,.63,7.17],[5.72,1.805,7.42],2.7,.83);let v=-4.15,y=-7.36;h(u,[1.9800000000000002,.142,.43],[v,.079,y],.016),h(c,[2.14,.719,.6],[v,.496,y],.028),h(s,[2.1870000000000003,.048,.656],[v,.876,y],.02);for(let e of[-4.853000000000001,v,-3.4470000000000005])h(o,[.688,.684,.036],[e,.494,-7.057],.015),h(l,[.171,.027,.047],[e,.755,-7.03],.012);r.push({x:v,z:y,w:2.1870000000000003,d:.656}),h(c,[2.5,.835,.067],[v,1.374,-7.831]);for(let e=0;e<4;e++)h(d,[.613,.808,.028],[-5.083+e*.622,1.375,-7.79],.008);h(x(),[2.435,.071,.156],[v,1.806,-7.697],.025),h(m,[2.268,.01,.085],[v,1.766,-7.67],.005),g(`Diagnostics`,`Specimen preparation`,`#2d4f53`,1.41,[v,2.236,-7.907],0),_(0xe4f0ff,12,[-3.95,.84,-7.16],[v,1.756,-7.69],3.5,.84);let b=5.07;h(u,[3.46,2.16,.038],[b,1.446,-7.84]);for(let e=0;e<11;e++)h(t,[.304,2.15,.031],[3.5120000000000005+e*.312,1.447,-7.812],.004);h(x(),[1.952,1.065,.072],[b,1.731,-7.761],.019),h(p,[1.885,.997,.016],[b,1.731,-7.721],.006),h(l,[1.869,.047,.12],[b,1.248,-7.687],.013),g(`Care planning`,`Follow-up and referrals`,`#425347`,1.58,[b,1.71,-7.71],0),_(0xffe8cb,14,[b,1.42,-7.81],[b,2.72,-6.82],3.8,.87);for(let[e,t]of i){let r=af(t);for(let e of t)e.dispose();if(!r)continue;let i=new X(r,e);i.receiveShadow=!0,n.add(i)}return{group:n,footprints:r};function x(){return u}}function jm(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);if(e===`monitor`){n.fillStyle=`#152b33`,n.fillRect(0,0,256,256),n.strokeStyle=`#274552`,n.lineWidth=1;for(let e=16;e<256;e+=16)n.beginPath(),n.moveTo(e,0),n.lineTo(e,256),n.stroke(),n.beginPath(),n.moveTo(0,e),n.lineTo(256,e),n.stroke();n.strokeStyle=`#6fdbb6`,n.lineWidth=3,n.beginPath();let e=[0,0,0,-7,8,-37,24,-10,0,0,0,0];for(let t=0;t<=256;t+=4)n.lineTo(t,128+e[t/4%e.length]);n.stroke(),n.fillStyle=`#d4eeeb`,n.font=`bold 16px sans-serif`,n.fillText(`TRAINING DISPLAY`,15,34),n.fillStyle=`#83b8bd`,n.font=`12px sans-serif`,n.fillText(`DEMONSTRATION EQUIPMENT`,15,225)}else if(e===`document`){n.fillStyle=`#f8f6ed`,n.fillRect(0,0,256,256),n.fillStyle=`#245557`,n.font=`bold 20px sans-serif`,n.fillText(`VISIT WORKSHEET`,16,35),n.fillStyle=`#a7b9b7`,n.fillRect(16,51,222,3);for(let e=0;e<9;e++)n.fillRect(16,76+e*17,174+e%3*17,2)}else{let t=n.createImageData(256,256),r=563;for(let n=0;n<256;n++)for(let i=0;i<256;i++){r=Math.imul(r,1664525)+0x3c6ef35f>>>0;let a=(r/4294967296-.5)*14,o=e===`oak`?Math.sin(n*.33+Math.sin(i*.044)*1.8)*10+Math.sin(n*.117+i*.012)*7:((i%4==0?4:0)+(n%4==0?3:0))*2,s=(n*256+i)*4;t.data[s]=e===`oak`?172+o+a:109+o+a,t.data[s+1]=e===`oak`?125+o+a:140+o+a,t.data[s+2]=e===`oak`?82+o+a:133+o+a,t.data[s+3]=255}n.putImageData(t,0,0)}let r=new wa(t);return r.colorSpace=tt,r.anisotropy=4,r}function Mm(){let e=new Un,t=new Un,n=new Un;e.add(t,n),t.position.y=.79,n.position.set(0,1.48,.035);let r=new Z({color:0xb98266,roughness:.73}),i=new Z({color:2958110,roughness:.88}),a=new Z({color:2378312,roughness:.91}),o=new Z({color:2635590,roughness:.96}),s=[],c=new Z({color:3288877,roughness:.65}),l=e=>new Z({color:e,roughness:.82}),u=l(0xeaded3),d=l(4404009),f=l(8474950),p=new Qo(1,24,16);function m(e,t,n,r,i,a,o,s){let c=new X(p,s);return c.position.set(t,n,r),c.scale.set(i,a,o),c.castShadow=!0,c.receiveShadow=!0,e.add(c),c}function h(e,t,n,r,i){let a=new K(...t),o=new K(...n),s=m(e,0,0,0,r,a.distanceTo(o)/2+r*.68,r,i);s.position.copy(a).lerp(o,.5),s.quaternion.setFromUnitVectors(new K(0,1,0),o.sub(a).normalize())}m(t,0,.303,0,.239,.329,.153,a),m(t,0,.55,.022,.063,.105,.068,r),m(t,0,.521,.053,.09,.039,.077,l(1588796)),m(e,0,.643,.055,.213,.132,.177,o);let g=new Qo(1,64,48),_=g.getAttribute(`position`),v=(e,t,n)=>Math.exp(-((e-t)**2)/n**2);for(let e=0;e<_.count;e++){let t=_.getX(e),n=_.getY(e),r=_.getZ(e),i=1-.24*v(n,-.74,.37),a=Math.max(0,r)**4,o=.027*a*v(t,0,.145)*v(n,-.13,.25),s=.013*a*v(t,0,.65)*v(n,-.69,.23),c=.009*a*v(Math.abs(t),.43,.21)*v(n,.16,.16);_.setXYZ(e,t*.112*i,n*.146,r*.105+o+s-c)}g.computeVertexNormals();let y=new X(g,r);y.castShadow=!0,n.add(y),m(n,0,-.064,.105,.034,.004,.008,f),m(n,0,-.073,.102,.027,.005,.006,l(0x9b6355));let b=l(9723466),x=l(3302236);m(t,0,.269,.15,.014,.195,.008,x);for(let e=0;e<4;e++)m(t,0,.14+e*.078,.16,.009,.009,.006,l(1455668));m(t,-.107,.316,.148,.058,.045,.01,x),m(n,0,.083,-.027,.113,.079,.099,i).rotation.z=.1;for(let l of[-1,1]){m(n,l*.107,-.009,-.012,.017,.032,.018,r),m(n,l*.093,.052,-.037,.024,.061,.074,i),m(n,l*.116,-.008,-.003,.008,.019,.009,b),m(n,l*.011,-.04,.114,.006,.003,.005,b);let f=new Un;f.position.set(l*.045,.023,.091),n.add(f),s.push(f),m(f,0,0,0,.019,.006,.012,u),m(f,0,0,.01,.007,.006,.004,d),m(f,-.002,.001,.013,.003,.003,.002,u),m(n,l*.045,.03,.09,.019,.003,.011,b),m(n,l*.046,.043,.093,.022,.004,.008,i).rotation.z=l*.14,h(t,[l*.226,.421,.006],[l*.275,.218,.028],.07,a),h(t,[l*.275,.22,.029],[l*.248,.08,.115],.05,r),h(t,[l*.248,.08,.115],[l*.149,-.048,.31],.046,r),m(t,l*.145,-.057,.327,.042,.025,.067,r),h(e,[l*.124,.688,.054],[l*.163,.53,.407],.107,o),h(e,[l*.163,.533,.407],[l*.164,.126,.487],.08,o),m(e,l*.164,.083,.549,.088,.066,.145,c),m(e,l*.164,.041,.549,.09,.021,.148,u)}return{figure:e,torso:t,face:n,eyes:s}}var Nm=new URL(`/assets/preclinic-authored-D7umcVmD.glb`,``+import.meta.url).href,Pm=new URL(`/assets/clinic-interior-BJzU8JA2.glb`,``+import.meta.url).href,Fm={"Jordan Ellis":new URL(`/assets/jordan-seated-DeprM72K.glb`,``+import.meta.url).href,"Sam Rivera":new URL(`/assets/sam-seated-CmFctVnC.glb`,``+import.meta.url).href,"Dev Shah":new URL(`/assets/dev-seated-H8vhA6Ut.glb`,``+import.meta.url).href},Im=new URL(`/assets/alex-seated-ePZfEdWC.glb`,``+import.meta.url).href,Lm=new URL(`/assets/consultation-room-BdiBBgzm.glb`,``+import.meta.url).href,Rm=[{id:`consult`,x:-5,z:4.71,base:.795,front:-1,asset:`Consultation computer display`,title:`Patient interview`},{id:`exam`,x:5.64,z:1,base:.973,front:1,asset:``,title:`Examination`},{id:`lab`,x:-5.12,z:-3.42,base:.795,front:1,asset:`Diagnostics computer display`,title:`Tests and results`},{id:`plan`,x:5.1,z:-3.49,base:.795,front:1,asset:`Planning computer display`,title:`Assessment and plan`}],zm=2.85;function Bm({encounterId:e,asPatient:n=!1,returnVisit:c=!1,patient:f,onTask:g,onBack:_,onChart:v,chartOpen:y,toolOpen:b,guided:x,progress:S,children:C}){let w=(0,i.useRef)(null),T=(0,i.useRef)(null),E=(0,i.useRef)(null),[D,O]=(0,i.useState)(m),[k,A]=(0,i.useState)(null),j=(0,i.useCallback)(()=>A(null),[]),[M,ee]=(0,i.useState)(!0),P=(0,i.useRef)(D),te=(0,i.useRef)(void 0),ne=e=>{P.current=e,O(e),te.current?.();try{localStorage.setItem(p,JSON.stringify(e)),ee(!0)}catch{ee(!1)}},re=(0,i.useRef)(null),ie=(0,i.useRef)(void 0),ae=(0,i.useRef)(null),oe=(0,i.useRef)(null),[se,I]=(0,i.useState)(!1),[ce,le]=(0,i.useState)(!1),L=(0,i.useRef)(null),ue=(0,i.useRef)({id:-1,x:0,y:0,cx:0,cy:0,radius:1});function de(e){let t=ue.current;e&&t.id!==e.pointerId||(t.id=-1,t.x=t.y=0,L.current?.style.removeProperty(`transform`))}function fe(e){let t=ue.current;if(t.id!==e.pointerId)return;let n=(e.clientX-t.cx)/t.radius,r=(e.clientY-t.cy)/t.radius,i=Math.hypot(n,r),a=Math.max(0,Math.min(1,(i-.12)/.88));t.x=n*a/(i||1),t.y=r*a/(i||1),L.current&&(L.current.style.transform=`translate(`+t.x*t.radius+`px,`+t.y*t.radius+`px)`)}function pe(e){if(ue.current.id!==-1||e.button!==0)return;let t=e.currentTarget.getBoundingClientRect();e.currentTarget.setPointerCapture(e.pointerId),Object.assign(ue.current,{id:e.pointerId,cx:t.left+t.width/2,cy:t.top+t.height/2,radius:t.width*.31}),fe(e)}let me=(0,i.useRef)(null),he=(0,i.useRef)(new Set),ge=(0,i.useRef)(g),_e=(0,i.useRef)(void 0),[ve,ye]=(0,i.useState)(),[be,xe]=(0,i.useState)(`corridor`),[Se,Ce]=(0,i.useState)(!1),[we,Te]=(0,i.useState)(!1),[Ee,De]=(0,i.useState)(),Oe=(0,i.useRef)(null),ke=(0,i.useRef)(void 0),Ae=()=>T.current?.querySelector(`canvas`)?.focus({preventScroll:!0});async function je(){if(ce)le(!1);else if(document.fullscreenElement===E.current)await document.exitFullscreen();else{try{if(!E.current?.requestFullscreen)throw Error(`Fullscreen unavailable`);await E.current.requestFullscreen()}catch{le(!0)}Ae()}}ge.current=e=>{n||(ke.current=e,De(r.find(t=>t.id===e)),g(e))};let R=()=>{_(),requestAnimationFrame(Ae)},Me=(0,i.useRef)(b);(0,i.useEffect)(()=>{let e=window.visualViewport;if(!b||!e)return;let t=()=>{let t=Oe.current?.parentElement;t?.style.setProperty(`--visible-height`,e.height+`px`),t?.style.setProperty(`--visible-top`,e.offsetTop+`px`),t?.toggleAttribute(`data-typing`,e.height<window.innerHeight*.78)};return t(),e.addEventListener(`resize`,t),e.addEventListener(`scroll`,t),()=>{e.removeEventListener(`resize`,t),e.removeEventListener(`scroll`,t)}},[b]),(0,i.useEffect)(()=>{b&&!Me.current&&(he.current.clear(),de(),Oe.current?.focus({preventScroll:!0})),b||(ke.current=void 0),Me.current=b},[b]),(0,i.useEffect)(()=>{let e=()=>I(document.fullscreenElement===E.current);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,i.useEffect)(()=>{if(!ce)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&le(!1)};return window.addEventListener(`keydown`,t),()=>{document.body.style.overflow=e,window.removeEventListener(`keydown`,t)}},[ce]),(0,i.useEffect)(()=>{let e=T.current;if(!e||Se)return;let t=Fm[f]??Im,i;try{i=new rf({antialias:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{Ce(!0);return}let a=i.domElement;a.tabIndex=0,a.setAttribute(`aria-label`,`Walkable clinic. Use W A S D to move, arrow keys to look, and E to interact.`),e.append(a),i.toneMapping=4,i.toneMappingExposure=1.12,i.shadowMap.enabled=!0,i.shadowMap.type=1,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let o=new Vc(null),c;async function u(e){let t=await fetch(new URL(`/assets/window-depth.bin-BJ5yf6Qd.gz`,``+import.meta.url),{signal:e});if(!t.ok||!t.body)return;let n=t.body.pipeThrough(new DecompressionStream(`gzip`)),r=await new Response(n).arrayBuffer();if(e.aborted||r.byteLength!==2097152)return;let i=new Li(new Uint16Array(r),512,512,F,N);i.needsUpdate=!0,k.push(i),o.value=i,It=!0}let p=new Vc(P.current.scale===125),m=new Zn,h,_,v;m.background=new Y(0xe3ebe6);let y,b=[],x,S=new uc(64,1,.07,55),C=new uc(51,1,.035,15);S.rotation.order=`YXZ`,n?S.position.set(-5.9,1.24,2.5):S.position.set(0,1.62,7);let E=new Qs(0xf3f8ff,0xb4a494,1.55);m.add(E);let D=new _c(0xfff1d8,2.1);D.position.set(4,7,4),D.castShadow=!0,D.shadow.mapSize.set(1024,1024),Object.assign(D.shadow.camera,{left:-10,right:10,bottom:-10,top:10,far:23}),D.shadow.normalBias=.035,D.shadow.bias=-2e-4,m.add(D);let O=[],k=[],j=[0xc9d6c9,0xc8d9dd,0xcad3df,0xded0bb],M=0xf5f0e7,ee=3559770,se=0xb98d63,I=(e,t,n,r,i)=>{let a=new X(e,new Z({color:i,roughness:.83}));return a.position.set(t,n,r),a.receiveShadow=!0,m.add(a),a},ce={oak:jm(`oak`),fabric:jm(`fabric`),document:jm(`document`)};k.push(...Object.values(ce));let le=(e,t)=>(e.material.color.setHex(0xffffff),e.material.map=ce[t],e),L=(e,t,n,r,i,a,o)=>I(new Oa(r,i,a),e,t,n,o),fe=(e,t,n,r,i,a,o)=>{let s=I(new bp(r,i,a,3,Math.min(.12,i/3)),e,t,n,o);return s.castShadow=!0,s},pe=(e,t,n,r,i,a,o=!1)=>{let s=Om(a);k.push(s),s.repeat.set(r/(a===`ceiling`?1.1:.75),i/(a===`ceiling`?1.1:.75));let c=new X(new Xo(r,i),new Z({map:s,roughness:.78}));c.position.set(e,t,n),c.rotation.x=o?Math.PI/2:-Math.PI/2,c.receiveShadow=!0,m.add(c)},ve=(e,t,n,r,i,a,o)=>{let s=I(new Qo(1,16,12),e,t,n,o);return s.scale.set(r,i,a),s.castShadow=!0,s},be=(e,t,n,r,i=M)=>{L(e,1.5,t,n,3,r,i),O.push({x:e,z:t,w:n,d:r})},we=(e,t,n,r,i=0,a=!0)=>{let o=document.createElement(`canvas`);o.width=768,o.height=128;let s=o.getContext(`2d`);if(!s)return;s.fillStyle=`#203f43`,s.fillRect(0,0,768,128),s.fillStyle=`#fffdf2`,s.textAlign=`center`,s.textBaseline=`middle`,s.font=`600 51px system-ui`,s.fillText(e,384,65,729);let c=new wa(o);c.colorSpace=tt,k.push(c);let l=new X(new Xo(2.45,.41),new fi({map:c,side:2}));l.position.set(t,n,r),l.rotation.y=i,m.add(l),a&&De.add(l)},Ee=(e,t,n,r,i,a)=>{let o=fe(e,i,t,n,.13,r,a);a===se&&le(o,`oak`);for(let a of[-1,1])for(let o of[-1,1])L(e+a*(n/2-.13),i/2,t+o*(r/2-.13),.12,i,.12,ee);O.push({x:e,z:t,w:n,d:r})},De=new Set,Oe=new Set(m.children);pe(0,-.006,0,15.15,16.2,`tile`),pe(0,3.02,0,15.15,16.2,`ceiling`,!0);let Ae=(e,t,n,r)=>{L(e,2.96,t,n,.085,r,0xd5d9d8);let i=L(e,2.906,t,n-.08,.011,r-.06,0xffffff);i.material.emissive.setHex(0xf2f7ff),i.material.emissiveIntensity=.7},je=[];for(let e of[-6,-2,2,6]){Ae(0,e,1.05,1.65);let t=new mc(0xf3f9ff,3.8,4.6,2);t.position.set(0,2.58,e),je.push(t),m.add(t)}for(let e of[-4.6,4.6])for(let t of[-3.8,3.8])Ae(e,t,1.5,1.05);for(let e of[-1.54,1.54])L(e,.003,0,.052,.004,15.8,6062971);let R=(e,t,n,r)=>L(e,.105,t,n,.205,r,0x9ca9a3);R(0,-7.88,15,.06),R(0,7.88,15,.06),R(-7.42,0,.07,15.8),R(7.42,0,.07,15.8),be(-7.55,0,.2,16.2),be(7.55,0,.2,16.2),be(0,-8,15.1,.2),be(0,8,15.1,.2);for(let e of[-1,1]){let t=e*1.65;for(let[n,r]of[[-6.08,3.84],[0,3.8],[6.08,3.84]])be(t,n,.18,r),R(t-e*.11,n,.06,r),L(t-e*.102,1.04,n,.045,.095,r-.12,0x9bada5);be(e*4.58,0,5.78,.22);for(let e of[-3.05,3.05]){L(t,2.8,e,.21,.42,2.43,ee);for(let n of[-1,1])L(t,1.4,e+n*1.22,.25,2.8,.13,ee)}}we(`OUTPATIENT CLINIC`,0,2.31,-7.87,0,!1),we(`Diagnostics  /  Planning`,0,1.79,-7.87,0,!1);let Ne=(e,t)=>{let n=I(new Aa(.22,.17,.32,18),e,.18,t,0xada293);n.castShadow=!0;let r=I(new ka(.193,18),e,.342,t,5326140);r.rotation.x=-Math.PI/2;for(let n=0;n<7;n++){let r=n*2.4,i=ve(e+Math.cos(r)*.15,.46+n*.035,t+Math.sin(r)*.14,.07,.24,.12,n%2?4221769:6390099);i.rotation.z=Math.cos(r)*.67,i.rotation.x=Math.sin(r)*.47}O.push({x:e,z:t,w:.42,d:.42})},Pe=O.length;Ne(1.27,-7.48),Ne(-1.25,7.49),L(-1.48,1.38,5.65,.12,.23,.27,12898e3),L(1.46,1.43,-5.58,.14,.45,.24,0xa44036);for(let e of[-1,1])for(let t of[-3.05,3.05]){let n=e*1.52;L(n,2.56,t,.052,.07,2.52,0xb6c4c2);for(let e of[-1,1])L(n,1.34,t+e*1.235,.05,2.65,.048,0xb6c4c2)}for(let e of[-6.8,6.75])L(1.48,1.65,e,.085,.46,.64,0xdde5e3),L(1.42,1.65,e,.025,.38,.54,6060669);let z=(e,t,n,r,i,a=.9975)=>{L(e,.49,t,n,.87,r,0xd0d9d4),le(L(e,a-.0325,t,n+.04,.065,r+.035,se),`oak`);let o=t+i*(r/2+.014);for(let t of[-n*.25,n*.25]){L(e+t,.49,o,n*.47,.76,.024,0xe2e8e4);let r=fe(e+t,.73,o+i*.027,.135,.027,.035,7571851);r.material.metalness=.45}O.push({x:e,z:t,w:n,d:r})},Fe=(e,t,n,r)=>{I(new Aa(.054,.058,.17,16),e,t+.085,n,r),I(new Aa(.028,.034,.053,14),e,t+.191,n,0xdde9e5),L(e,t+.21,n+.027,.073,.025,.029,0xdde9e5)},B=!1,V=!1,Ie,Le=e=>{let t=new Set,n=new Set,r=new Set;e.traverse(e=>{if(e instanceof X){t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material]){n.add(t);for(let e of Object.values(t))e instanceof un&&r.add(e)}}}),t.forEach(e=>e.dispose()),r.forEach(e=>{k.includes(e)||e.dispose()}),n.forEach(e=>e.dispose())},Re,ze,Be,Ve=0,He=new K,Ue=new Kt,We=new Kt,Ge,Ke=new Map,qe;Rm.forEach(({id:e,x:t,z:n,base:a,front:o},s)=>{let c=Math.sign(n)*3.1,l=r.find(t=>t.id===e),u=Math.sign(t);pe(u*4.6,.008,c,5.7,5.92,`vinyl`),R(u*4.6,c>0?.15:-.15,5.72,.05);let d=u*7.29;L(d,1.73,c+1.58,.045,1.04,1.75,0xd7dddc),L(d-u*.031,1.73,c+1.58,.024,.91,1.62,e===`lab`?0xc4d4de:0xe5edf1);for(let e=0;e<6;e++)L(d-u*.046,1.38+e*.135,c+1.58,.024,.025,1.6,0xc1c9c9);L(u*7.39,1.5,c,.08,2.95,5.65,j[s]),we(l.name,u*1.46,2.8,c,-u*Math.PI/2,!1),we(l.name,u*7.31,2.38,c,-u*Math.PI/2,!1);let f=new mc(e===`consult`||e===`plan`?0xffebd1:0xe4f6ff,16,7,2);if(f.position.set(u*4.3,2.79,c-.45),Ke.set(e,f),m.add(f),e===`consult`){let e=-5.97,r=c-.5,i=Math.PI/3.3;Ee(e,r,1.05,1.05,.54,5475704);let o=fe(-6.33,.94,r-.25,1,.83,.16,5475704);o.rotation.y=i,le(o,`fabric`),Ge=Mm(),Ge.figure.position.set(e,0,r),Ge.figure.rotation.y=i,m.add(Ge.figure),De.add(Ge.figure);let s=new mc(0xffe4c8,8,4,2);s.position.set(-4.85,2.35,r+1),qe=s,m.add(s);for(let e=0;e<13;e++){let t=ve(-7.12,1.65,c+1.01+e*.11,.075,1.07,.085,e%2?0xa5ad98:9608583);t.castShadow=!1}Ee(t,n,1.55,.88,a-.065,se),le(L(t-.51,a+.009,n-.22,.31,.018,.24,M),`document`),z(-6.55,c-1.84,1.08,.57,1),Fe(-6.8,1,c-1.83,0xa5c6bf)}else if(e===`exam`)z(t,n,1.02,.56,o,a),new ff().load(Lm,e=>{B?e.scene.traverse(e=>{e instanceof X&&e.geometry.dispose()}):(e.scene.position.set(4.58,0,c),e.scene.scale.setScalar(.8),e.scene.traverse(e=>{e instanceof X&&(e.castShadow=!0,e.receiveShadow=!0)}),V?Le(e.scene):(Ie=e.scene,m.add(e.scene),i.shadowMap.needsUpdate=!0,It=!0))},void 0,()=>console.warn(`Blender room furnishings unavailable.`));else{Ee(t,n,2.14,.89,a-.065,e===`lab`?M:se),z(u*6.45,c-2.18,1.35,.6,1);let r=fe(t,a+.015,n+o*.29,.47,.03,.17,3425099);if(r.material.roughness=.77,e===`lab`){Fe(-6.55,1,c-2.12,0xdfcf9d);let e=t-.7,r=fe(e,a+.21,n-.05,.56,.42,.38,0xe4e8e4);r.material.roughness=.42,L(e,a+.255,n+.145,.36,.08,.016,5334123),L(e,a+.145,n+.145,.28,.024,.019,6980229);for(let e=0;e<5;e++)L(t+.44+e*.11,a+.125,n,.064,.25,.068,e%2?0x9e657d:4685184)}else{let e=t+.65;for(let t=0;t<3;t++)L(e,a+.012+t*.019,n+.1,.4,.024,.29,t%2?M:0xc8a365);le(L(e,a+.051,n+.1,.378,.004,.27,M),`document`)}}});let Je=m.children.filter(e=>!Oe.has(e)&&!De.has(e)&&!(e instanceof Zs)),Ye=new Map,Xe={polymer:new Z({color:2830900,roughness:.71}),bezel:new Z({color:1317661,roughness:.44}),accent:new Z({color:5266269,metalness:.48,roughness:.51}),recess:new Z({color:1120024,roughness:.86}),indicator:new fi({color:9750693})};for(let e of Rm){let t=new Un;t.position.set(e.x,e.base,e.z),t.rotation.y=e.front===1?0:Math.PI;let n=(e,n,r,i,a,o,s,c)=>{let l=new X(new bp(e,n,r,2,i),c);return l.position.set(a,o,s),l.castShadow=!0,l.receiveShadow=!0,t.add(l),l};n(.591,.344,.046,.012,0,.344,0,Xe.polymer),n(.58,.334,.01,.005,0,.344,.02,Xe.bezel),n(.385,.224,.06,.024,0,.327,-.03,Xe.polymer);for(let e=0;e<9;e++)n(.02,.003,.002,.001,(e-4)*.028,.402,-.061,Xe.recess);n(.105,.1,.018,.008,0,.305,-.061,Xe.accent),n(.061,.263,.041,.01,0,.143,-.067,Xe.accent).rotation.x=.1,n(.285,.017,.178,.008,0,.01,-.036,Xe.polymer),n(.285,.004,.169,.002,0,.016,-.034,Xe.accent),n(.035,.013,.004,.002,0,.195,-.062,Xe.recess),n(.012,.004,.002,.001,.253,.186,.026,Xe.indicator);let r=document.createElement(`canvas`);r.width=512,r.height=288;let i=r.getContext(`2d`);i.fillStyle=`#132a27`,i.fillRect(0,0,512,288),i.fillStyle=`#e0c481`,i.fillRect(32,36,44,3),i.font=`600 19px monospace`,i.fillText(`PreClinic`,32,75),i.fillStyle=`#f5f6ec`,i.font=`600 34px system-ui`,i.fillText(e.title,32,150),i.fillStyle=`#bdc9ba`,i.font=`19px monospace`,i.fillText(`OPEN TERMINAL  →`,32,226);let a=new wa(r);a.colorSpace=tt,k.push(a);let o=new X(new Xo(.55,.3),new fi({map:a,toneMapped:!1}));o.position.set(0,.351,.026),t.add(o),Ye.set(o,e.id),m.add(t)}let Ze=()=>new ff().load(Pm,({scene:e})=>{if(B){Le(e);return}V=!0;for(let e of Je)e.visible=!1;i.toneMappingExposure=1.03;let n=new ml(i),r=new gp;y=n.fromScene(r,.06,.1,40,{size:64}),r.dispose(),n.dispose(),m.environment=y.texture,m.environmentIntensity=.48,E.color.setHex(0xeaf2ff),E.groundColor.setHex(0xb5a795),E.intensity=.47,D.color.setHex(0xe4edff),D.intensity=.12,D.castShadow=!1,qe?.removeFromParent();for(let[e,t]of je.entries()){let n=e%2?1:-1;t.position.set(n*.76,2.28,-6+e*4),t.color.setHex(0xffefdb),t.intensity=6.2,t.distance=3.35}for(let[e,t]of Ke)t.color.setHex(e===`consult`||e===`plan`?0xfff3e1:0xf3f8ff),t.intensity=e===`consult`?6.5:12.5,t.distance=5.1;Ie&&(Ie.visible=!1),e.scale.z=-1;let a=t=>e.getObjectByName(Lc.sanitizeNodeName(t));e.traverse(e=>{let t=e.name.replaceAll(`_`,` `);/^(Room number plaque|Plaque inset)/i.test(t)&&(e.visible=!1),/^(Artwork frame|Artwork print|Artwork field|Window reveal|Window sill|Window mullion|Translucent glazing)/i.test(t)&&e.position.x<0&&e.position.z<0&&(e.visible=!1)});let o=[`Outer wall`,`Consultation upholstery chair`,`Consultation steel writing desk`,`Ceiling light housing.002`,`Diffuser.002`,`Ceiling light housing.003`,`Diffuser.003`].map(a);for(let e of o)e&&(e.visible=!1);let s=a(`Consultation desk documents`);s&&(s.position.x+=.2);let c=a(`Diagnostics benchtop microscope`);c&&(c.position.x+=.25);for(let[e,t]of[[`Desk leg.002`,-6.02],[`Desk leg.003`,-4.62]]){let n=a(e);n&&(n.position.x=t)}let l=[`Tube rack`,`Specimen tube`,`Tube cap`];for(let e=1;e<=5;e++){let t=`.`+String(e).padStart(3,`0`);l.push(`Specimen tube`+t,`Tube cap`+t)}for(let e of l){let t=a(e);t&&(t.position.x-=.39,t.position.y-=.022)}for(let e of[`Cabinet door.002`,`Cabinet door.003`,`Handle.002`,`Handle.003`]){let t=a(e);t&&(t.position.z=-2-t.position.z,t.scale.z*=-1)}e.updateMatrixWorld(!0);let u=Om(`wall`);u.repeat.set(2,1),k.push(u);let d=[9612964,0x9cabb7,0xc4ad91].map(e=>new Z({color:e,roughness:.64,bumpMap:u,bumpScale:.016})),f=new Z({color:6913397,roughness:.77}),p=new Un,h=(e,t,n,r,i,a,o,s=0)=>{let c=new X(s?new bp(t,n,r,2,Math.min(s,t*.45,n*.45,r*.45)):new Oa(t,n,r),e);c.position.set(i,a,o),c.receiveShadow=!0,p.add(c)};for(let[e,t]of[[`Corridor wall`,6],[`Room partition`,2]])for(let n=0;n<t;n++){let t=a(e+(n?`.`+String(n).padStart(3,`0`):``));if(!t)continue;let r=new fr().setFromObject(t),i=r.getSize(new K),o=r.getCenter(new K),s=e===`Corridor wall`,c=(s?i.z:i.x)-.12,l=Math.max(1,Math.ceil(c/1.15));for(let e of[-1,1]){let t=o.x+(s?e*(i.x/2+.014):0),r=o.z+(s?0:e*(i.z/2+.014));h(f,s?.031:c,.845,s?c:.031,t,.525,r);for(let e=0;e<l;e++){let i=c/l,a=-c/2+i*(e+.5);h(d[s?0:n+1],s?.037:i-.008,.824,s?i-.008:.037,t+(s?0:a),.528,r+(s?a:0))}}}m.add(p);let g=new Z({color:3427403,roughness:.49,metalness:.22}),_=new Z({color:8556682,roughness:.39,metalness:.36}),v=new Z({color:0xd7ded7,roughness:.8}),b=new fi({color:0xf7ecdb});for(let e of[-1,1]){h(v,.68,.09,15.74,e*1.19,2.945,0),h(g,.065,.027,15.74,e*.83,2.914,0);for(let t of[-6,-2,2,6])h(_,.105,.032,3.86,e*.76,2.953,t),h(b,.065,.009,3.84,e*.76,2.933,t);for(let t of[-3.05,3.05]){let n=new so;n.moveTo(-1.29,.02),n.lineTo(-1.29,2.53),n.quadraticCurveTo(-1.29,2.71,-1.11,2.71),n.lineTo(1.11,2.71),n.quadraticCurveTo(1.29,2.71,1.29,2.53),n.lineTo(1.29,.02),n.lineTo(1.18,.02),n.lineTo(1.18,2.53),n.quadraticCurveTo(1.18,2.6,1.11,2.6),n.lineTo(-1.11,2.6),n.quadraticCurveTo(-1.18,2.6,-1.18,2.53),n.lineTo(-1.18,.02),n.closePath();let r=new X(new Ko(n,{depth:.105,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:8}),g);r.rotation.y=Math.PI/2,r.position.set(e*1.51-.052,0,t),r.receiveShadow=!0,p.add(r)}}let S=new Z({color:0xbac6bd,roughness:.94});for(let e=0;e<13;e++)h(S,1.45,.022,1.186,0,2.985,-7.32+e*1.22);for(let e=4;e<=7;e++){let t=`.`+String(e).padStart(3,`0`);for(let e of[`Ceiling light housing`,`Diffuser`]){let n=a(e+t);n&&(n.visible=!1)}}let C=new Z({color:6450279,roughness:.85});for(let e of[-1,1])h(C,.1,.007,15.76,e*1.46,.023,0);let w=new Xs,T=new Z({color:0xe4caac,roughness:.52}),A=w.load(new URL(`/assets/oak_veneer_01_diff_1k-CgJfTe1u.jpg`,``+import.meta.url).href,()=>{B||(It=!0)});A.colorSpace=tt,T.map=A,T.normalMap=w.load(new URL(`/assets/oak_veneer_01_nor_gl_1k-DhURCAW6.jpg`,``+import.meta.url).href,()=>{B||(It=!0)}),T.normalScale.set(.33,.33),k.push(A,T.normalMap);let j=new Z({color:3747108,roughness:.8}),M=(e,t,n)=>{h(j,n,2.8,.024,e,1.5,t);let r=Math.round(n/.38);for(let i=0;i<r;i++)h(T,n/r-.007,2.8,.035,e-n/2+(i+.5)*n/r,1.5,t)};M(0,-7.94,2.93),M(-5.47,.158,2.53),M(5.42,-.158,2.53);let N=new Z({color:0xe7e9e2,roughness:.38}),ee=a(`Consultation slatted storage`);ee&&(ee.visible=!1);let P={x:-5.48,z:.42,w:2.24,d:.5};h(g,P.w-.13,.14,P.d-.09,P.x,.07,P.z),h(g,P.w,.71,P.d,P.x,.495,P.z,.032),h(N,P.w+.04,.044,P.d+.035,P.x,.872,P.z,.015);for(let e of[-.83,-.275,.275,.83])h(T,.545,.69,.032,P.x+e,.493,.685,.01),h(_,.145,.026,.036,P.x+e,.763,.717,.011);h(new Z({color:9218996,roughness:.66}),2.77,.82,.028,5.15,1.71,.153),h(_,2.53,.065,.07,5.15,1.53,.194);for(let e of[4.21,5.89])h(N,.22,.19,.085,e,1.72,.222),h(g,.132,.046,.012,e,1.7,.27);h(N,.31,.36,.13,4.75,1.75,.236),h(g,.21,.045,.025,4.75,1.64,.307);let te=document.createElement(`canvas`);te.width=te.height=128;let ne=te.getContext(`2d`);if(ne){let e=ne.createLinearGradient(12,0,92,128);e.addColorStop(0,`#e6eef2`),e.addColorStop(.48,`#c7d4d7`),e.addColorStop(1,`#adbcb6`),ne.fillStyle=e,ne.fillRect(0,0,128,128);for(let[e,t,n]of[[15,96,47],[107,110,52],[64,132,55]]){let r=ne.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,`rgba(91,111,97,.31)`),r.addColorStop(1,`rgba(91,111,97,0)`),ne.fillStyle=r,ne.fillRect(0,0,128,128)}let t=new wa(te);t.colorSpace=tt,k.push(t);let n=new fi({map:t,toneMapped:!1});for(let e of[-1,1])for(let t of[-4.7,4.7]){if(e<0&&t>0)continue;let r=new X(new Xo(1.91,1.2),n);r.rotation.y=-e*Math.PI/2,r.position.set(e*7.329,1.9,t),p.add(r);let i=new mc(0xe1ecf6,5.5,4.6,2);i.position.set(e*6.28,1.73,t),p.add(i)}}let re=document.createElement(`canvas`);re.width=re.height=128;let ie=re.getContext(`2d`),ae=ie?new wa(re):null;if(ie&&ae){let e=ie.createRadialGradient(64,64,3,64,64,64);e.addColorStop(0,`rgba(31,35,34,.42)`),e.addColorStop(.55,`rgba(31,35,34,.22)`),e.addColorStop(1,`rgba(31,35,34,0)`),ie.fillStyle=e,ie.fillRect(0,0,128,128),k.push(ae)}let F=ae&&new fi({map:ae,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),oe=/^(Worktop|Counter)\d*$/;O.splice(Pe);let se=Dm(k),I=km(T,ce.fabric,k,()=>{B||(It=!0)}),le=Am(k,T);for(let e of[`Ceiling light housing.011`,`Diffuser.011`]){let t=a(e);t&&(t.visible=!1)}if(m.add(se.group,I.group,le.group),F)for(let{x:e,z:t,w:n,d:r}of I.footprints){let i=new X(new Xo(n+.43,r+.43),F);i.rotation.x=-Math.PI/2,i.position.set(e,.026,t),I.group.add(i)}O.push(P,...se.footprints,...I.footprints,...le.footprints),e.traverse(e=>{if(!(e===ee||o.includes(e))&&(e.userData.clinicPatient&&e.traverse(e=>{e instanceof X&&(e.castShadow=!0,e.receiveShadow=!0,e.morphTargetInfluences&&(Re=e))}),e.userData.clinicCollider||oe.test(e.name))){let t=new fr().setFromObject(e),n=t.getCenter(new K),r=t.getSize(new K);if(n.x<-2&&n.z>0&&e.traverse(e=>{e instanceof X&&(e.castShadow=!0,e.receiveShadow=!0)}),O.push({x:n.x,z:n.z,w:r.x,d:r.z}),F){let e=new X(new Xo(r.x+.36,r.z+.36),F);e.rotation.x=-Math.PI/2,e.position.set(n.x,Math.abs(n.x)<1.57?.018:.003,n.z),m.add(e)}}}),Ge&&(Ge.figure.visible=!Re);let L=a(`Alex Morgan`);new ff().load(t,({scene:e,animations:t})=>{if(B){Le(e);return}let n=t.find(e=>e.name===`Seated idle`);n?(e.position.set(-5.99,0,2.5),e.rotation.y=Math.PI/2,e.traverse(e=>{e instanceof Fi&&(e.frustumCulled=!1),e instanceof X&&(e.castShadow=!0,e.receiveShadow=!0)}),xm(e),Be=e.getObjectByName(`Head`),ze=new Bc(e),ze.clipAction(n).play(),ze.update(0),L&&(L.visible=!1),Ge&&(Ge.figure.visible=!1),m.add(e),i.shadowMap.needsUpdate=!0,It=!0):Le(e)},void 0,e=>console.warn(`Seated character unavailable; using the clinic patient.`,e));for(let e of Rm){let t=e.asset&&a(e.asset);t&&(t.visible=!1)}for(let e of[`001`,`002`])for(let t of[`Keyboard`,`Low profile key`]){let n=a(t+`.`+e);n&&(n.position.z-=.52)}let ue=new fc(0xfff0d7,62,8,.67,.54,2);ue.position.set(-8.58,3.18,4.42),ue.target.position.set(-5.56,.64,2.93),ue.castShadow=!0,ue.shadow.mapSize.set(1024,1024),ue.shadow.camera.layers.enableAll(),ue.shadow.camera.near=.18,ue.shadow.camera.far=8,ue.shadow.normalBias=.018,ue.shadow.bias=-18e-5,ue.shadow.radius=3.2,ue.shadow.intensity=.85,m.add(ue,ue.target),e.traverse(e=>{e instanceof X&&/floor|vinyl|partition|wall/i.test(e.name)&&(e.receiveShadow=!0)}),m.add(e),x=Sm(m,Ye),xm(m),i.shadowMap.needsUpdate=!0,It=!0},void 0,e=>console.warn(`Blender clinic unavailable; using built-in clinic.`,e)),Qe=!0,$e=new Xs().load(new URL(`/assets/clinic-contact-DU_6FmW-.png`,``+import.meta.url).href,()=>{B||(It=!0)},void 0,()=>console.warn(`Contact map unavailable`));k.push($e);let et=new ff,nt=Up(f),rt=!n&&Fm[f]?et.loadAsync(t).catch(e=>(console.warn(`Patient unavailable`,e),null)):Promise.resolve(null);et.load(Nm,async({scene:e,animations:t})=>{let[r,a]=await Promise.all([rt,nt]);if(B){Le(e),r&&Le(r.scene);return}if(r){let n=e.getObjectByName(`Armature`),i=n?.parent;n&&i&&(n.removeFromParent(),Le(n),i.add(r.scene),t=r.animations,e.updateMatrixWorld(!0))}Qe=!1,V=!0;for(let e of Je)e.visible=!1;Ie&&(Ie.visible=!1),Ge&&(Ge.figure.visible=!1);for(let e of Ye.keys())e.parent&&(e.parent.visible=!1);for(let e of m.children.slice())e instanceof Zs&&e!==E&&e!==D&&e.removeFromParent();D.intensity=.12,D.castShadow=!1,D.color.setHex(0xe4edff),E.intensity=.44,E.color.setHex(0xe8f0ff),E.groundColor.setHex(0xb4a594),i.toneMappingExposure=1.08;let s=new ml(i),c=new gp;y=s.fromScene(c,.06,.1,40,{size:64}),m.environment=y.texture,m.environmentIntensity=.38,c.dispose(),s.dispose();for(let e of wm.lights){let t=new mc(new Y().fromArray(e.color),e.intensity*(e.name.toLowerCase().includes(`window`)?1.36:1.08),e.radius);t.name=e.name,t.position.fromArray(e.position),m.add(t)}e.traverse(e=>{if(e instanceof Fi&&(e.frustumCulled=!1),e instanceof X&&(e.castShadow=!e.material||!(e.material instanceof fi),e.receiveShadow=!0),e instanceof X&&e.material instanceof Z){let t=e.material;t.map&&(t.map.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy())),t.name===`Scanned terrazzo tile`&&(t.roughness=.84),t.name===`Scanned oak veneer`&&(t.roughness=.64),t.name===`Scanned painted plaster`&&(t.roughness=.88)}e instanceof fc&&e.userData.preclinicShadow&&(e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.radius=4,e.shadow.camera.near=.2,e.shadow.camera.far=12,e.shadow.camera.layers.enableAll(),e.shadow.bias=-18e-5,e.shadow.normalBias=.009)}),Wp(r?.scene??e,!!r,a);let l=e.getObjectByProperty(`isSkinnedMesh`,!0);l instanceof Fi&&(l.updateWorldMatrix(!0,!0),l.boundingSphere=new Hr(new K(-5.99,.85,2.5),1.45).applyMatrix4(l.matrixWorld.clone().invert()),l.frustumCulled=!0),i.setOpaqueSort((e,t)=>e.groupOrder-t.groupOrder||e.renderOrder-t.renderOrder||e.z-t.z||e.id-t.id),qp(e,p),$p(e),Cp(e),tm(e,()=>{B||(It=!0)});for(let[t,n]of Rm.entries()){let r=e.getObjectByName([`Mesh_18`,`Mesh_37`,`Mesh_56`,`Mesh_75`][t]);if(r instanceof X&&r.material instanceof fi){let e=nm(n.title,f);r.material.map?.dispose(),r.material.map=e,r.material.toneMapped=!1}}O.splice(0,O.length,...Tm,...wm.fixtures);let u=t.find(e=>/seated idle/i.test(e.name));if(u){Be=e.getObjectByName(`Head`),ze=new Bc(e),ze.timeScale=f===`Dev Shah`?.82:f===`Jordan Ellis`?1.12:f===`Sam Rivera`?.91:1,ze.clipAction(u).play(),ze.update(0),Gp(e,u,f),ze.setTime(0);let t=new Set;for(let n of u.tracks){let{nodeName:r}=Lc.parseTrackName(n.name),i=Lc.findNode(e,r);i instanceof Hn&&t.add(i)}b=[...t].filter(e=>{for(let n=e.parent;n;n=n.parent)if(t.has(n))return!1;return!0})}if(n){let t=r?.scene??e.getObjectByName(`Armature`);t&&(t.visible=!1),e.traverse(e=>{e instanceof Fi&&(e.visible=!1)})}m.add(e),v=Bp(e),v.visible=!1,m.add(v),x=Sm(m,Ye),m.updateMatrixWorld(!0),m.matrixWorldAutoUpdate=!1;let d=_m(()=>{It=!0}),h=_m(()=>{It=!0},!0);k.push(d,h),xm(m,$e,d,h,p,o),_=e=>{xm(e,$e,d,h,p,o),Lt.register(e)},Dp(m,p),Kp(r?.scene??e,p),Cm(m),Lt.register(m),i.shadowMap.needsUpdate=!0,It=!0},void 0,e=>{B||(Qe=!1,It=!0,rt.then(e=>{e&&Le(e.scene)}),console.warn(`Authored clinic unavailable; loading the previous clinic.`,e),Ze())});let it=new fr(new K(-6.55,-.12,1.98),new K(-5.14,1.78,3.02)),at=new fr,ot=new G,st=i.getContext().getContextAttributes()?.preserveDrawingBuffer,ct=new fr(new K(-6.95,-.35,1.42),new K(-4.64,2.18,3.58)),lt=new $i,ut=new J,dt=!0,ft=n?-1.7:0,pt=0,mt=0,H=n,U=()=>g(`consult`),ht=`corridor`,gt,_t=new Uc;_t.layers.enableAll();let vt=new G,yt=[...Ye.keys()],bt=[new fr(new K(-6.17,.55,2.19),new K(-5.72,1.15,2.81)),new fr(new K(-6.14,1.1,2.32),new K(-5.76,1.54,2.68)),new fr(new K(-6.04,.24,2.25),new K(-5.43,.72,2.75))],xt=new fr(new K(4.59,.24,4.06),new K(6.71,.89,4.9)),St=new fr(new K(4.64,.84,4.15),new K(5.17,1.14,4.81)),Ct=new K,W=e=>{let t=a.getBoundingClientRect();if(vt.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),S.updateMatrixWorld(),_t.setFromCamera(vt,S),ht===`consult`&&bt.some(e=>_t.ray.intersectBox(e,Ct)&&Ct.distanceTo(S.position)<=zm))return`consult`;if(ht===`exam`&&[xt,St].some(e=>_t.ray.intersectBox(e,Ct)&&Ct.distanceTo(S.position)<=zm))return`exam`;let n=_t.intersectObjects(yt,!1)[0],r=n&&Ye.get(n.object);return n&&r===ht&&n.distance<=zm?r:void 0},wt=e=>{gt||Me.current||e.button!==0||(a.focus({preventScroll:!0}),gt={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0},a.setPointerCapture(e.pointerId))},Tt=e=>{if(gt){if(gt.id!==e.pointerId)return;let t=e.clientX-gt.x,n=e.clientY-gt.y;if(gt.travel+=Math.hypot(t,n),gt.travel>=5){let e=.004*P.current.sensitivity/100;ft-=t*e,pt=Gt.clamp(pt-n*e*(P.current.invert?-1:1),-1.1,1.1)}gt.x=e.clientX,gt.y=e.clientY}else a.style.cursor=W(e)?`pointer`:`grab`},Et=e=>{if(gt?.id===e.pointerId){if(gt.travel<5){let t=W(e);t&&ge.current(t)}gt=void 0}},Dt=e=>{gt?.id===e.pointerId&&(gt=void 0)},Ot=[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,`e`],kt=e=>{let t=e.key.toLowerCase();!Me.current&&Ot.includes(t)&&(e.preventDefault(),he.current.add(t),t===`e`&&!e.repeat&&_e.current&&ge.current(_e.current.id))},At=e=>he.current.delete(e.key.toLowerCase()),jt=()=>he.current.clear(),Mt=()=>{jt(),de(),gt=void 0};window.addEventListener(`resize`,Mt),document.addEventListener(`visibilitychange`,Mt);let Nt=e=>{e.preventDefault(),Ce(!0)};a.addEventListener(`keydown`,kt),a.addEventListener(`keyup`,At),a.addEventListener(`blur`,jt),window.addEventListener(`blur`,Mt),a.addEventListener(`pointerdown`,wt),a.addEventListener(`pointermove`,Tt),a.addEventListener(`pointerup`,Et),a.addEventListener(`pointercancel`,Dt),a.addEventListener(`webglcontextlost`,Nt);let Pt=e=>{e.key!==`F3`||e.ctrlKey||e.altKey||e.metaKey||Me.current||(e.preventDefault(),e.repeat||ne({...P.current,stats:!P.current.stats}))};window.addEventListener(`keydown`,Pt);let Ft,It=!0,Lt=hp(()=>{It=!0}),Rt=s(),zt=()=>{let t=e.clientWidth,n=Math.max(1,e.clientHeight),r=P.current.scale;p.value=r===125;let o=p.value,s=Math.sqrt((o?3686400:2073600)/Math.max(1,t*n)),c=Rt.scale*(o?Math.min(2,window.devicePixelRatio*1.25,s):Math.min(window.devicePixelRatio,1.5,s)*r/100);(a.width!==Math.floor(t*c)||a.height!==Math.floor(n*c))&&i.setDrawingBufferSize(t,n,c)},Bt=()=>{let t=e.clientWidth,n=Math.max(1,e.clientHeight);S.aspect=t/n;let r=Gt.degToRad(52),i=Gt.radToDeg(2*Math.atan(Math.tan(r/2)/S.aspect));S.fov=Math.max(P.current.fov,Math.min(i,78)),C.aspect=S.aspect,C.updateProjectionMatrix(),S.updateProjectionMatrix(),Rt.reset(),zt(),a.style.width=`${t}px`,a.style.height=`${n}px`,It=!0};te.current=Bt;let Vt=new ResizeObserver(Bt);Vt.observe(e);let Ht=(e,t)=>!O.some(n=>Math.abs(e-n.x)<n.w/2+.26&&Math.abs(t-n.z)<n.d/2+.26);me.current=e=>{let[t,n]={consult:p.value?[-4.39,3.24]:[-4,3.6],exam:[3.85,3.12],lab:[-4,-3],plan:[4,-3]}[e],r=e===`lab`||e===`plan`?[-1.55,-1.85,-2.15].find(e=>Ht(t,e))??n:n,i=e===`consult`?{x:-5.99,z:2.5}:e===`exam`?{x:5.65,z:4.36}:Rm.find(t=>t.id===e);he.current.clear(),de(),S.position.set(t,1.62,r),ft=Math.atan2(t-i.x,r-i.z),pt=e===`consult`?p.value?-.31:-.24:e===`exam`?-.34:-.28,It=!0,a.focus({preventScroll:!0})};let Ut=window.matchMedia(`(prefers-reduced-motion: reduce)`),Wt=NaN,qt=NaN,Jt,q=NaN,Yt=NaN,Xt=NaN,Zt=NaN,Qt,$t=!1,en=0;return i.setAnimationLoop(e=>{let t=P.current;if(t.stats&&w.current?(Ft??=d(i,w.current),Ft.tick(e)):Ft&&=(Ft.dispose(),void 0),t.fps){let n=1e3/t.fps;if(e+.5<en)return;en=(e-en>=n?e:en)+n}else en=0;let o=t.still||Ut.matches,s=Math.min(.25,(e-(mt||e))/1e3);mt=e;let f=e=>Number(!Me.current&&he.current.has(e));ft+=(f(`arrowleft`)-f(`arrowright`))*s*1.65*t.sensitivity/100,pt=Gt.clamp(pt+(f(`arrowup`)-f(`arrowdown`))*s*1.3*t.sensitivity/100,-1.1,1.1),S.rotation.set(pt,ft,0);let g=f(`w`)-f(`s`)-ue.current.y,T=f(`d`)-f(`a`)+ue.current.x,E=s*3.1/Math.max(1,Math.hypot(g,T)),D=(Math.cos(ft)*T-Math.sin(ft)*g)*E,O=(-Math.cos(ft)*g-Math.sin(ft)*T)*E,k=S.position;if(D||O){H&&(H=!1,k.set(-4.39,1.62,3.1),a.focus({preventScroll:!0}));let e=Math.max(1,Math.ceil(Math.max(Math.abs(D),Math.abs(O))/.08)),t=D/e,n=O/e;for(let r=0;r<e;r++)Ht(k.x+t,k.z)&&(k.x+=t),Ht(k.x,k.z+n)&&(k.z+=n)}(k.x!==q||k.z!==Yt||ft!==Xt)&&(q=k.x,Yt=k.z,Xt=ft,It=!0,ae.current?.setAttribute(`transform`,`translate(${k.x} ${k.z}) rotate(${-ft*180/Math.PI})`)),oe.current&&(k.x!==Wt||k.z!==qt||Jt!==ie.current)&&(Wt=k.x,qt=k.z,Jt=ie.current,oe.current.setAttribute(`points`,l(Wt,qt,Jt)));let j=Math.abs(k.x)>1.85?Rm.find(e=>Math.sign(e.x)===Math.sign(k.x)&&Math.sign(e.z)===Math.sign(k.z))?.id??`corridor`:`corridor`;if(n&&!H&&Math.abs(k.x)<1.28){U();return}j!==ht&&(ht=j,xe(j));let M=re.current;if(M&&ie.current){let e=Rm.find(e=>e.id===ie.current),t=Math.sign(e.z)*3.05,n=e.x,r=e.z;j!==`corridor`&&j!==e.id?(n=0,r=Math.sign(k.z)*3.05,Math.abs(k.z-r)>.75&&(n=Math.sign(k.x)*3)):j===`corridor`&&(Math.abs(k.z-t)>.75?(n=0,r=t):(n=Math.sign(e.x)*3,r=t));let i=(Math.atan2(n-k.x,k.z-r)+ft).toFixed(3)+`rad`;M.style.getPropertyValue(`--route-angle`)!==i&&M.style.setProperty(`--route-angle`,i)}let N=Rm.find(e=>e.id===j&&Math.hypot(e.x-k.x,e.z-k.z)<2.72),ee=j===`consult`&&Math.hypot(k.x+5.99,k.z-2.5)<zm,te=j===`exam`&&xt.distanceToPoint(k)<zm,ne=n?void 0:r.find(e=>e.id===(ee?`consult`:te?`exam`:N?.id));ne!==_e.current&&(_e.current=ne,ye(ne)),pt!==Zt&&(Zt=pt,It=!0);let F=st&&p.value&&!It&&!Qt&&$t,se=!n&&!Me.current&&j===`consult`;if(ze&&se){if(o)Ve&&(Ve=0,ze.setTime(0),b.forEach(e=>e.updateMatrixWorld(!0)),It=!0);else{if(ze.update(s),Be?.parent){let e=Math.hypot(k.x+5.99,k.z-2.5),t=k.x>-5.95&&e<3.5?Gt.clamp(-Math.atan2(k.z-2.5,k.x+5.99),-.31,.31):0;Ve=Gt.damp(Ve,t,2.8,s),Be.parent.getWorldQuaternion(Ue).invert(),He.set(0,1,0).applyQuaternion(Ue),Be.quaternion.premultiply(We.setFromAxisAngle(He,Ve))}b.forEach(e=>e.updateMatrixWorld(!0)),dt&&(It=!0)}}else if(Re&&se){let t=Re.morphTargetInfluences,n=Re.morphTargetDictionary;if(o)t.some(Boolean)&&(t.fill(0),It=!0);else{let r=Gt.clamp(Math.atan2(k.z-2.5,k.x+5.84)*2.6,-1,1),i=Math.min(1,s*2.8);t[n.Breath]=(1+Math.sin(e*.0019))/2,t[n[`Look left`]]=Gt.lerp(t[n[`Look left`]],Math.max(0,r),i),t[n[`Look right`]]=Gt.lerp(t[n[`Look right`]],Math.max(0,-r),i),It=!0}}else if(Ge&&se&&!o){let{figure:t,torso:n,face:r,eyes:i}=Ge,a=e/1e3%5.3,o=a<.15?.12+.88*Math.abs(a-.075)/.075:1;i.forEach(e=>{e.scale.y=o}),n.scale.y=1+Math.sin(e*.0024)*.012,r.position.y=1.48+Math.sin(e*.0024)*.005;let c=Math.atan2(k.x-t.position.x,k.z-t.position.z)-t.rotation.y,l=Gt.clamp(Math.atan2(Math.sin(c),Math.cos(c)),-.31,.31);r.rotation.y=Gt.lerp(r.rotation.y,l,Math.min(1,s*3)),It=!0}let I=Me.current&&Rm.find(e=>e.id===ke.current),ce=I?I.id:void 0;if(ce!==Qt&&(It=!0,Qt=ce,I&&(C.position.set(I.x,I.base+.34,I.z+I.front*.88),C.lookAt(I.x,I.base+.33,I.z))),It&&!Qe){y&&v&&Lt.setHigh(p.value);let r=I?C:S;p.value&&!c&&(c=new AbortController,u(c.signal).catch(()=>{})),p.value&&v&&!h&&(v.visible=!0,h=zp(v),m.add(h),h.updateMatrixWorld(!0),_?.(h)),h&&(h.visible=p.value);let s=t.scale!==125&&t.culling&&!!x,l=x?.(r,s)??0;ze&&se&&(S.updateMatrixWorld(),ut.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),dt=lt.setFromProjectionMatrix(ut).intersectsBox(ct));let d=t.adaptive&&Rt.sample(e,t.fps);d&&(zt(),It=!0);let f=Ft?.begin(e)??!1,g=!1;if(!d&&F&&se&&ze&&!o&&!I){let{min:e,max:t}=at.copy(it).applyMatrix4(ut);if(e.z>-1&&t.z<1){let{x:n,y:r}=i.getSize(ot),a=Math.max(0,Math.floor((1+e.x)*n/2)-6),o=Math.max(0,Math.floor((1+e.y)*r/2)-6),s=Math.min(n,Math.ceil((1+t.x)*n/2)+6),c=Math.min(r,Math.ceil((1+t.y)*r/2)+6);s>a&&c>o&&(s-a)*(c-o)<n*r*.85&&(i.setScissor(a,o,s-a,c-o),i.setScissorTest(!0),g=!0)}}if(i.render(m,r),g&&i.setScissorTest(!1),Ft?.end(f,l,s),It=!1,!$t){$t=!0,Te(!0),n&&a.focus({preventScroll:!0});let e=`preclinic.graphics-tip.v1`;try{!n&&!sessionStorage.getItem(e)&&(A(`Choose Graphics in Settings. Low runs faster. High adds detail.`),sessionStorage.setItem(e,`seen`))}catch{}}}}),()=>{window.removeEventListener(`keydown`,Pt),c?.abort(),Ft?.dispose(),me.current=null,B=!0,te.current=void 0,i.setAnimationLoop(null),Vt.disconnect(),window.removeEventListener(`blur`,Mt),window.removeEventListener(`resize`,Mt),document.removeEventListener(`visibilitychange`,Mt),a.removeEventListener(`webglcontextlost`,Nt),jt(),_e.current=void 0,Le(m),ze?.stopAllAction(),Lt.dispose(),y?.dispose(),k.forEach(e=>e.dispose()),i.dispose(),i.forceContextLoss(),a.remove()}},[f,Se,n]);let Ne=e=>({onPointerDown:t=>{t.currentTarget.setPointerCapture(t.pointerId),he.current.add(e)},onPointerUp:()=>he.current.delete(e),onPointerCancel:()=>he.current.delete(e),onLostPointerCapture:()=>he.current.delete(e),onKeyDown:t=>{(t.key===` `||t.key===`Enter`)&&he.current.add(e)},onKeyUp:()=>he.current.delete(e),onBlur:()=>he.current.delete(e)}),Pe=x?S.interview?S.exam?S.tests?S.plan?void 0:`plan`:`lab`:`exam`:`consult`:void 0;(0,i.useEffect)(()=>{ie.current=Pe},[Pe]);let z=Pe&&{consult:`Meet `+f.split(` `)[0]+` in Consultation`,exam:`Collect a finding in the Examination Bay`,lab:`Review a result in the Diagnostics Lab`,plan:c?`Defend your handoff in Care Planning`:`Write your assessment in Care Planning`}[Pe],Fe=be===`corridor`?`Corridor`:r.find(e=>e.id===be)?.name,B=!ce&&!se&&!Se&&!b,V=(0,a.jsx)(`ul`,{className:`simulation-checklist`,"aria-label":`Visit progress`,children:[[`interview`,`Interview`],[`exam`,`Examination`],[`tests`,`Tests`],[`plan`,`Assessment`]].map(([e,t],n)=>(0,a.jsxs)(`li`,{className:S[e]?`done`:Pe===[`consult`,`exam`,`lab`,`plan`][n]?`up-next`:``,children:[(0,a.jsx)(`span`,{"aria-hidden":`true`,children:S[e]?`✓`:n+1}),` `,t,(0,a.jsx)(`span`,{className:`sr-only`,children:S[e]?` recorded`:` not recorded`})]},e))}),Ie=(0,a.jsxs)(a.Fragment,{children:[B&&V,Se?(0,a.jsx)(`p`,{children:`Choose a station below to use its clinical tools.`}):(0,a.jsxs)(`div`,{className:`floor-tutorial`,children:[(0,a.jsxs)(`p`,{children:[(0,a.jsxs)(`span`,{className:`walk-keyboard-hint`,children:[(0,a.jsx)(`strong`,{children:`Move`}),` with WASD. Drag to look around. Press `,(0,a.jsx)(`kbd`,{children:`E`}),` near a patient or station.`]}),(0,a.jsxs)(`span`,{className:`walk-touch-hint`,children:[(0,a.jsx)(`strong`,{children:`Move`}),` with `,D.stick?`the thumbstick`:`the arrows`,`. Swipe to look around, then tap the action button.`]})]}),x&&(0,a.jsxs)(`p`,{children:[D.map?`Gold marks your position. The highlighted room is your next stop. `:``,`Turn until the arrow points up, or choose a room below.`]}),c?(0,a.jsx)(`p`,{children:`Pin one clue in each of the first three rooms. Compare all three in Care Planning. You can replace a clue at its station.`}):(0,a.jsx)(`p`,{children:`Open the patient chart at any station to review findings. Choose Leave monitor to keep exploring.`})]}),(0,a.jsx)(`ol`,{className:`guide-directory`,children:r.map(e=>(0,a.jsxs)(`li`,{"aria-current":Pe===e.id?`step`:void 0,children:[(0,a.jsx)(`strong`,{children:e.name}),(0,a.jsx)(`p`,{children:c?{consult:`Find out what has changed since the first visit.`,exam:`Check whether the observations support the story.`,lab:`Verify the source and timing of the results.`,plan:`Compare the three clues and revise your plan.`}[e.id]:e.guidance}),!Se&&(0,a.jsx)(`button`,{className:`room-jump`,disabled:!we,"aria-label":`Go to `+e.name,onClick:t=>{t.currentTarget.closest(`details`)?.removeAttribute(`open`),me.current?.(e.id)},children:`Go to room →`})]},e.id))})]});return(0,a.jsxs)(`section`,{"data-windowed":B||void 0,ref:E,"data-stick":D.stick&&!Se,className:`walk-clinic`+(ce?` walk-expanded`:``),"aria-label":`Walkable clinic`,children:[(0,a.jsx)(t,{message:k,onClose:j}),(0,a.jsxs)(`header`,{className:`walk-header`,children:[(0,a.jsxs)(`div`,{className:`room-title`,children:[(0,a.jsxs)(`h2`,{children:[(0,a.jsxs)(`svg`,{"aria-hidden":`true`,width:`19`,height:`19`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,children:[(0,a.jsx)(`path`,{d:`M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z`}),(0,a.jsx)(`circle`,{cx:`12`,cy:`10`,r:`2.7`})]}),Fe,` `,(0,a.jsxs)(`span`,{className:`walk-patient-title`,children:[`· `,f]})]}),Se?(0,a.jsx)(`p`,{children:`Choose a clinical station below.`}):(0,a.jsxs)(`p`,{children:[(0,a.jsx)(`span`,{className:`walk-keyboard-hint`,children:`WASD to walk · Drag to look`}),(0,a.jsxs)(`span`,{className:`walk-touch-hint`,children:[D.stick?`Drag stick`:`Hold arrows`,` to walk · Swipe to look`]})]})]}),(0,a.jsxs)(`div`,{className:`walk-header-actions`,children:[!Se&&(0,a.jsx)(h,{value:D,change:ne,saved:M,clearKeys:()=>{he.current.clear(),de(),j()}}),!Se&&(0,a.jsxs)(`button`,{type:`button`,className:`walk-fullscreen`,title:se||ce?`Exit fullscreen`:`Fullscreen`,onClick:()=>void je(),children:[(0,a.jsx)(`svg`,{"aria-hidden":`true`,width:`18`,height:`18`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:`2`,fill:`none`,strokeLinecap:`round`,children:(0,a.jsx)(`path`,{d:se||ce?`M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6`:`M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6`})}),(0,a.jsx)(`span`,{className:`sr-only`,children:se||ce?`Exit fullscreen`:`Fullscreen`})]})]})]}),!n&&!B&&V,!n&&!b&&(0,a.jsxs)(`details`,{className:`clinic-guide`,onKeyDown:e=>{e.key===`Escape`&&e.currentTarget.open&&(e.stopPropagation(),e.currentTarget.open=!1,e.currentTarget.querySelector(`summary`)?.focus())},children:[(0,a.jsx)(`summary`,{title:x?`How to play`:`Room guide`,"aria-label":x?`How to play`:`Room guide`,children:x?`How to play`:`Room guide`}),B?(0,a.jsx)(`div`,{className:`window-guide-body`,children:Ie}):Ie]}),(0,a.jsxs)(`div`,{className:`simulation-stage`+(b?` has-tool`:``)+(Se?` is-fallback`:``),children:[!n&&!b&&(0,a.jsx)(o,{id:e,patient:f,restore:Ae}),Se&&n?(0,a.jsx)(`div`,{className:`simulation-fallback`,children:(0,a.jsx)(`p`,{children:`You leave the consultation room. Continue to read your message.`})}):Se?(0,a.jsxs)(`div`,{className:`simulation-fallback`,children:[(0,a.jsx)(`p`,{role:`status`,children:`The 3D view is unavailable on this device.`}),r.map(e=>(0,a.jsx)(`button`,{className:`walk-fullscreen`,onClick:()=>ge.current(e.id),children:e.name},e.id))]}):(0,a.jsx)(a.Fragment,{children:(0,a.jsxs)(`div`,{className:`walk-screen`,inert:b,children:[(0,a.jsx)(`div`,{className:`walk-viewport`,ref:T}),(0,a.jsx)(`div`,{style:{display:D.reticle?void 0:`none`},className:`walk-reticle`,"aria-hidden":`true`,children:`+`}),(0,a.jsx)(`div`,{ref:w,className:`clinic-stats`,hidden:!D.stats||b,"aria-label":`Rendering statistics`}),(0,a.jsx)(u,{hidden:n||!D.map,location:be,goal:Pe,marker:ae,line:oe,ready:we,jump:e=>me.current?.(e)}),D.stick&&!b&&(0,a.jsxs)(`div`,{className:`walk-stick`,"aria-hidden":`true`,onPointerDown:pe,onPointerMove:fe,onPointerUp:de,onPointerCancel:de,onLostPointerCapture:de,children:[(0,a.jsx)(`svg`,{viewBox:`0 0 100 100`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,a.jsx)(`path`,{d:`m44 14 6-6 6 6M44 86l6 6 6-6M14 44l-6 6 6 6M86 44l6 6-6 6`})}),(0,a.jsx)(`div`,{ref:L})]}),(0,a.jsx)(`div`,{className:`walk-prompt`,"data-action":we&&!!ve&&(!Pe||Pe===be)||void 0,"aria-live":`polite`,children:we?n?`Walk through the doorway to read your message.`:x&&Pe&&(be!==Pe||!ve)?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`span`,{className:`route-arrow`,ref:re,"aria-hidden":`true`,children:(0,a.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,a.jsx)(`path`,{d:`M12 20V4m-7 7 7-7 7 7`})})},`route-arrow`),(0,a.jsx)(`span`,{children:be===`corridor`?z:be===Pe?be===`consult`?`Approach the patient or desk`:be===`exam`?`Approach the exam couch or desk`:`Approach the computer`:`Via corridor · `+z})]}):ve?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`span`,{className:`walk-keyboard-hint`,children:ve.id===`consult`?`Select `+f.split(` `)[0]+` or press E to interview`:`Press E to open `+ve.name}),(0,a.jsx)(`span`,{className:`walk-touch-hint`,children:ve.id===`consult`?`Tap `+f.split(` `)[0]+` to interview`:ve.id===`exam`?`Tap Examine`:`Tap Use monitor`})]}):x&&S.plan?`Return to Care Planning to review and submit your draft.`:`Approach a monitor in any room.`:`Loading the clinic…`})]})}),b&&(0,a.jsxs)(`div`,{className:`terminal-view`,children:[(0,a.jsx)(o,{id:e,patient:f,restore:()=>Oe.current?.focus({preventScroll:!0})}),(0,a.jsxs)(`div`,{className:`clinical-terminal`,ref:Oe,tabIndex:-1,role:`dialog`,"aria-label":`Clinical terminal`,onKeyDown:e=>{e.key===`Escape`&&(e.stopPropagation(),R())},children:[(0,a.jsxs)(`header`,{className:`clinical-terminal-bar`,children:[(0,a.jsxs)(`span`,{children:[Ee?.name??`Clinic`,` `,(0,a.jsx)(`small`,{children:`· Terminal`})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`button`,{type:`button`,onClick:()=>{y&&Ee?ge.current(Ee.id):v()},children:y?`Station tools`:`Patient chart`}),(0,a.jsx)(`button`,{type:`button`,onClick:R,children:Se?`Close terminal`:`Leave monitor`})]})]}),C]})]})]}),!Se&&(0,a.jsxs)(`div`,{className:`walk-controls`,"aria-label":`Movement controls`,hidden:b,children:[(0,a.jsxs)(`div`,{className:`walk-move`,role:`group`,"aria-label":`Walk`,children:[(0,a.jsx)(`button`,{type:`button`,"aria-label":`Forward`,...Ne(`w`),children:`↑`}),(0,a.jsx)(`button`,{type:`button`,"aria-label":`Step left`,...Ne(`a`),children:`←`}),(0,a.jsx)(`button`,{type:`button`,"aria-label":`Back`,...Ne(`s`),children:`↓`}),(0,a.jsx)(`button`,{type:`button`,"aria-label":`Step right`,...Ne(`d`),children:`→`})]}),(0,a.jsxs)(`div`,{className:`walk-look`,role:`group`,"aria-label":`Turn`,children:[(0,a.jsx)(`button`,{type:`button`,"aria-label":`Turn left`,...Ne(`arrowleft`),children:`↶`}),(0,a.jsx)(`button`,{type:`button`,"aria-label":`Turn right`,...Ne(`arrowright`),children:`↷`})]}),!n&&ve&&(0,a.jsx)(`button`,{type:`button`,className:`primary`,"aria-label":ve.id===`consult`?`Interview`:ve.id===`exam`?`Examine`:`Use monitor`,"aria-keyshortcuts":`E`,onClick:()=>ge.current(ve.id),children:ve?.id===`consult`?`Interview`:ve.id===`exam`?`Examine`:`Use monitor`})]})]})}export{Bm as default};