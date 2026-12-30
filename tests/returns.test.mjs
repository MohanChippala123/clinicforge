import test from 'node:test';
import assert from 'node:assert/strict';
import {returns} from '../web/src/returnCases.ts';
import {lessons} from '../web/src/course.ts';

for (const {id} of lessons) test(id+' has a solvable return visit and feedback for each alternative',()=>{
 const story=returns[id];
 assert.ok(story.opening);
 for(const slot of ['consult','exam','lab','plans']){
   assert.equal(story[slot].filter(r=>r[2]).length,1);
   assert.equal(new Set(story[slot].map(r=>r[0])).size,3);
   assert.ok(story[slot].every(r=>r[1].length>15));
 }
});

import {alternatives,reviewHandoff} from '../web/src/returnCases.ts';
for(const {id} of lessons)test(id+' requires a new handoff in the alternate timeline',()=>{
 const story=alternatives[id];
 const old=returns[id].plans.find(p=>p[2])[0];
 const prior=story.plans.findIndex(p=>p[0]===old);
 assert.ok(prior>=0);
 let solutions=0;
 for(let consult=0;consult<3;consult++)for(let exam=0;exam<3;exam++)for(let lab=0;lab<3;lab++)
 for(let plan=0;plan<3;plan++){
  const result=reviewHandoff(story,{consult,exam,lab},plan);
  if(result.success)solutions++;
  if(plan===prior)assert.equal(result.success,false);
  if(!result.success)assert.ok(result.feedback||result.recheck.length);
 }
 assert.equal(solutions,1);
});
