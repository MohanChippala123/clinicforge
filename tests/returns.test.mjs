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
