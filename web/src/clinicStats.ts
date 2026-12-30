import type { WebGLRenderer } from 'three';

// Sample one frame at a time. Reading the query before it is available
// would force the CPU to wait for the GPU.
export function clinicStats(renderer: WebGLRenderer, panel: HTMLElement) {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const timer = gl.getExtension('EXT_disjoint_timer_query_webgl2');
  let query: WebGLQuery | null = null;
  let gpu = timer ? '…' : 'N/A';
  let start = performance.now(), frames = 0, fps = '…', lastSample = -Infinity;
  let calls=0, triangles=0, culledCount=0, culling=false;
  let previous=0, longest=0, peak=0;
  let dirty=false;

  let adapter: string | undefined;
  function show() {
    if (!adapter) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
      // Firefox may substitute a representative model such as GTX 980.
      adapter = name.match(/SwiftShader|llvmpipe|NVIDIA|Intel|AMD|Radeon|Apple|Adreno|Mali|PowerVR/i)?.[0] || 'WebGL 2';
    }
    const counts = calls+' draws   '+triangles.toLocaleString('en-US')+' tris\nCulling '+(culling?'ON':'OFF')+'   '+culledCount+' culled';
    const timing = timer && gpu!=='N/A' ? '   GPU '+gpu : '';
    panel.textContent = fps+' FPS'+timing+'\n'+counts+'\n'+gl.drawingBufferWidth+' × '+gl.drawingBufferHeight+
      '   '+adapter+'\nSlowest frame  '+(peak ? peak.toFixed(1)+' ms' : '—');
  }
  function tick(now: number) {
    if (timer && query) {
      if (gl.getParameter(timer.GPU_DISJOINT_EXT)) {
        gl.deleteQuery(query);
        query = null;
        gpu = 'N/A';
        dirty = true;
      } else if (gl.getQueryParameter(query, gl.QUERY_RESULT_AVAILABLE)) {
        gpu = (gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e6).toFixed(1)+' ms';
        gl.deleteQuery(query);
        query = null;
        dirty = true;
      }
    }
    if (now - start >= 500) {
      fps = frames ? String(Math.round(frames*1000/(now-start))) : 'Idle · 0';
      peak=longest; longest=0;
      start = now;
      frames = 0;
      dirty = true;
    }
    if (dirty) { show(); dirty = false; }
  }
  return {
    tick,
    begin(now: number) {
      if (previous && now-previous<500) longest=Math.max(longest,now-previous);
      previous=now;
      if (!timer || query || now-lastSample < 500) return false;
      lastSample = now;
      query = gl.createQuery();
      if (!query) return false;
      gl.beginQuery(timer.TIME_ELAPSED_EXT, query);
      return true;
    },
    end(sampled: boolean, culled: number, enabled: boolean) {
      if (timer && sampled) gl.endQuery(timer.TIME_ELAPSED_EXT);
      frames++;
      calls=renderer.info.render.calls;
      triangles=renderer.info.render.triangles;
      culledCount=culled;
      culling=enabled;
      if (!adapter) show();
    },
    dispose() { if (query) gl.deleteQuery(query); }
  };
}
