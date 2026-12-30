import {test} from 'node:test';
import assert from 'node:assert/strict';
import {frameBudget} from '../web/src/frameBudget.ts';

test('adaptive resolution responds to sustained load and recovers without exceeding the preset',()=>{
  const budget=frameBudget();
  let now=1000;
  const run=(count,interval,limit=0)=>{
    for(let i=0;i<count;i++)budget.sample(now+=interval,limit);
  };
  run(100,1000);
  run(120,33,30);
  assert.equal(budget.scale,1);
  run(300,40);
  assert.equal(budget.scale,.7);
  run(1000,10);
  assert.equal(budget.scale,1);
  run(100,50);
  budget.reset();
  assert.equal(budget.scale,1);
});
