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
        return dict(expectedRevision=e['revision'],historyId='bleeding',testId='ferritin',interpretationId='stores',
                    responseId='review',rationale='The bleeding and low ferritin suggest iron deficiency because iron stores are depleted.')
    return prepare
