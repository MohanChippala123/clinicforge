import {test} from 'node:test';
import assert from 'node:assert/strict';
import {courseState, lessons} from '../web/src/course.ts';

const finish=(index,score,mode=lessons[index].mode)=>({
  caseId:lessons[index].id,mode,status:'completed',caseVersion:'2.0',evaluation:{score}
});
test('course accepts stronger modes, retains the best score and requires the right difficulty',()=>{
  const attempts=[finish(0,0),finish(1,59),finish(2,99,'practice'),finish(3,100,'independent')];
  assert.equal(courseState(attempts).unlocked,1);
  attempts.push(finish(1,60),finish(1,30));
  assert.equal(courseState(attempts).records[1].best,60);
  assert.equal(courseState(attempts).unlocked,2);
  attempts.push(finish(2,70,'challenge'),finish(3,79));
  assert.equal(courseState(attempts).unlocked,3);
  attempts.push(finish(3,80));
  assert.equal(courseState(attempts).unlocked,4);
});
test('active, legacy and later attempts cannot skip the first lesson',()=>{
  assert.equal(courseState([{...finish(0,100),status:'active'},{...finish(0,100),caseVersion:'1.0'},finish(1,100)]).unlocked,0);
});
