// Only consecutive, actively rendered frames count. Idle gaps and tab
// switches are not evidence that the graphics card is struggling.
export function frameBudget() {
  let last=0, elapsed=0, frames=0, step=0;
  return {
    get scale(){ return 1-step*.1; },
    reset(){ last=elapsed=frames=step=0; },
    sample(now:number, limit:number) {
      const delta=now-last;
      last=now;
      if(delta<=0 || delta>250){ elapsed=frames=0; return false; }
      elapsed+=delta;
      frames++;
      if(elapsed<2000 || frames<10) return false;
      const mean=elapsed/frames, target=1000/(limit || 60);
      elapsed=frames=0;
      const before=step;
      if(mean>target*1.25 && step<3) step++;
      else if(mean<=target*1.03 && step>0) step--;
      return before!==step;
    }
  };
}
