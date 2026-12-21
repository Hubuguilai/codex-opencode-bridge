import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {zeroPriceChatModels, compareCatalog, checkCatalog} from '../scripts/free-model-catalog.mjs';
import {modelProfile} from '../src/model-profiles.mjs';

const chat = (id, input, output) => ({
  id, name:id, type:'chat', recommended_api:'responses', capabilities:{tools:{supported:true}},
  cost:{text:{input:{price:input},output:{price:output}}},
});

test('Catalog selection requires chat and two explicit numeric zero text prices',()=>{
  const models=zeroPriceChatModels({data:[
    chat('plain',0,0),chat('paid-free',0,1),chat('missing',undefined,0),
    chat('null',0,null),chat('string','0',0),chat('one-way',1,0),
    {...chat('decision-free',0,0),type:'decision'}, {id:'unknown',type:'chat'},
  ]});
  assert.deepEqual(models,[{id:'plain',name:'plain',tools:true,api:'responses'}]);
  assert.equal(modelProfile('opencode/plain'),undefined);
});

test('Invalid catalog responses cannot masquerade as a successful comparison',async()=>{
  for (const data of [undefined,[],[chat('missing')],[chat('a',0,0),chat('a',0,0)],[chat('',0,0)]]) {
    assert.throws(()=>zeroPriceChatModels({data}));
  }
  await assert.rejects(checkCatalog(async()=>({ok:false})),/request failed/);
});

test('Changes include exact replacements, price increases and metadata changes',()=>{
  const previous=zeroPriceChatModels({data:[chat('old',0,0),chat('same',0,0),chat('paid',0,0)]});
  const current=zeroPriceChatModels({data:[chat('replacement',0,0),chat('paid',1,0),
    {...chat('same',0,0),name:'renamed',recommended_api:'chat-completions',capabilities:{tools:{supported:false}}}]});
  assert.deepEqual(compareCatalog(previous,current),{
    added:['replacement'],noLongerZeroPriceChat:['old','paid'],changed:[{id:'same',fields:['name','api','tools']}],
  });
});

test('One public catalog read compares the snapshot regardless of order, without model calls',async()=>{
  const baseline=JSON.parse(readFileSync(new URL('../docs/receipts/free-models-catalog-20261221.json',import.meta.url)));
  let calls=0;
  const result=await checkCatalog(async(url,options)=>{
    calls++;
    assert.equal(url,baseline.source);
    assert.equal(options.credentials,'omit');
    assert.equal(options.redirect,'error');
    assert.equal(options.headers,undefined);
    assert.equal(options.body,undefined);
    const data=baseline.models.map(m=>({...chat(m.id,0,0),name:m.name,recommended_api:m.api,capabilities:{tools:{supported:m.tools}}}));
    return {ok:true,json:async()=>({data:data.reverse()})};
  });
  assert.equal(calls,1);
  assert.equal(result.reviewRequired,false);
  assert.equal(result.zeroPriceChatCount,baseline.models.length);
});
