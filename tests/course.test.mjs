import {test} from 'node:test';
import assert from 'node:assert/strict';
import {courseState, lessons} from '../web/src/course.ts';

const finish=(index,score,mode=lessons[index].mode)=>({
  caseId:lessons[index].id,mode,status:'completed',caseVersion:'2.0',evaluation:{score,criteria:lessons[index].required.map(criterionId=>({criterionId,verdict:'met'}))}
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
test('a high score cannot substitute for the lesson skill or combine two partial runs',()=>{
  for(const [i,score,skill] of [[1,65,'pattern'],[1,65,'reasoning'],[2,80,'focus'],[3,80,'focus'],[3,95,'safety']]){
    const runs=[finish(i,score),finish(i,score)];
    runs[0].evaluation.criteria.find(c=>c.criterionId===skill).verdict='missed';
    runs[1].evaluation.criteria.find(c=>c.criterionId!==skill).verdict='missed';
    assert.equal(courseState(runs).records[i].passed,false);
    assert.equal(courseState([...runs,finish(i,score)]).records[i].passed,true);
  }
});
