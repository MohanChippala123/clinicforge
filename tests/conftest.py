"""Collect real evidence before testing submission, including on hosted routes."""
import uuid
import pytest

@pytest.fixture
def prepare_alex():
    def prepare(client,e,prefix=''):
        path=prefix+'/encounters/'+e['id']
        for q in ['When did it begin?', 'Have you noticed any bleeding?']:
            r=client.post(path+'/chat',json=dict(message=q,clientMessageId=str(uuid.uuid4())))
            assert r.status_code==200,r.text
        e=client.get(path).json()
        for kind,item in [('examination','exam-general'),('test','cbc'),('test','ferritin')]:
            e=client.post(path+'/actions',json=dict(type=kind,actionId=item,expectedRevision=e['revision'],idempotencyKey=str(uuid.uuid4()))).json()
        from api.branches import CASES, CALLBACKS
        for label in [CASES['fatigue-01'][1][0][1], CASES['fatigue-01'][1][0][4], CALLBACKS['fatigue-01']['visit'][1]]:
            pending=next(v for v in reversed(e['events']) if v['type'] in ('decision_open','decision_followup'))
            item=next(o['id'] for o in pending['payload']['options'] if o['label']==label)
            response=client.post(path+'/actions',json=dict(type='decision',actionId=item,expectedRevision=e['revision'],idempotencyKey=str(uuid.uuid4())))
            assert response.status_code==200,response.text
            e=response.json()
        return dict(expectedRevision=e['revision'],historyId='bleeding',testId='ferritin',interpretationId='stores',
                    responseId='review',rationale='The bleeding and low ferritin suggest iron deficiency because iron stores are depleted.')
    return prepare
