import test from 'node:test';
import assert from 'node:assert/strict';
import {queue,startShift,step,visible} from '../web/src/shift.ts';

test('a shift can finish on time for every combination of records',()=>{
 for(let mask=0;mask<16;mask++){
  let run=startShift();
  run.files.forEach(f=>f.version=(mask>>f.id)&1);
  assert.equal(visible(run).length,3);
  assert.equal(step(run,run.files[3].id,'check',0),run);
  for(const f of [...run.files].sort((a,b)=>a.due-b.due)){
   run=step(run,f.id,'check',0);
   assert.equal(step(run,f.id,'check',0),run);
   assert.equal(step(run,f.id,'send',1),run);
   run=step(run,f.id,'check',1);
   run=step(run,f.id,'send',f.version);
   assert.equal(visible(run).length,4);
   assert.ok(run.files.find(x=>x.id===f.id).finish<=f.due);
   assert.equal(step(run,f.id,'send',f.version),run);
  }
  assert.equal(run.minute,12);
 }
});
test('irrelevant evidence and wrong plans cost time and remain open',()=>{
 let run=startShift();
 const f=run.files.find(x=>x.due===4);
 for(const [kind,n] of [['check',2],['check',1],['send',f.version],['check',0],['send',1-f.version]]){
  run=step(run,f.id,kind,n);
  assert.equal(run.files.find(x=>x.id===f.id).finish,undefined);
 }
 run=step(run,f.id,'send',f.version);
 const result=run.files.find(x=>x.id===f.id);
 assert.equal(result.finish,6);
 assert.equal(result.errors,2);
 assert.equal(result.feedback,queue[f.id].versions[f.version].why);
});
