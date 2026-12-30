import type { WebGLRenderer } from 'three';

// Sample one frame at a time. Reading the query before it is available
// would force the CPU to wait for the GPU.
export function clinicStats(renderer: WebGLRenderer, panel: HTMLElement) {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const timer = gl.getExtension('EXT_disjoint_timer_query_webgl2');
  let query: WebGLQuery | null = null;
  let gpu = timer ? '…' : 'N/A';
  let start = performance.now(), frames = 0, fps = '…', lastSample = -Infinity;
  let counts = '', dirty = false;

  let adapter: string | undefined;
  function show() {
    if (!adapter) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const name = String(gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER));
      adapter = name.replace(/^ANGLE \([^,]+, /, '').split(/, | Direct3D/)[0].slice(0, 38);
    }
    panel.textContent = fps+' FPS   GPU '+gpu+'\n'+counts+'\n'+gl.drawingBufferWidth+' × '+gl.drawingBufferHeight+'\n'+adapter;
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
      start = now;
      frames = 0;
      dirty = true;
    }
    if (dirty) { show(); dirty = false; }
  }
  return {
    tick,
    begin(now: number) {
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
      const {calls,triangles} = renderer.info.render;
      const next = calls+' draws   '+triangles.toLocaleString('en-US')+' tris\nCulling '+(enabled?'ON':'OFF')+'   '+culled+' culled';
      if (next !== counts) { counts = next; show(); }
    },
    dispose() { if (query) gl.deleteQuery(query); }
  };
}
