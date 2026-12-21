import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';

test('Matrix records a 429, never retries that ID and runs the next selected ID once',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'bridge-matrix-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 for(const file of ['scripts/model-matrix.mjs','src/acceptance-contract.mjs']){
  fs.mkdirSync(path.join(root,path.dirname(file)),{recursive:true});
  fs.copyFileSync(new URL('../'+file,import.meta.url),path.join(root,file));
 }
 // Only this offline substitute is present in the disposable copy.
 fs.writeFileSync(path.join(root,'scripts/native-acceptance.mjs'),`
  import fs from 'node:fs';
  const model=process.env.BRIDGE_TEST_MODEL;
  fs.appendFileSync('calls',model+'\\n');
  const denied=model==='opencode/first';
  const result={model,mode:'repair-only',sourceChangedDuringRun:false,sourceSha256:'a'.repeat(64),
   passed:!denied,scenarios:[{name:'repair',status:'completed',passed:true,checks:{testPassed:true,testUnchanged:true}}]};
  if(denied)result.accessDenial={status:429};
  fs.writeFileSync(process.env.BRIDGE_RECEIPT,JSON.stringify(result));
  process.exitCode=denied?1:0;
 `);
 const models=['opencode/first','opencode/second'];
 const run=spawnSync(process.execPath,['scripts/model-matrix.mjs','--live','--repair-only','--models',models.join(',')],
  {cwd:root,env:{BRIDGE_MATRIX_DIR:path.join(root,'results')},timeout:20000});
 assert.equal(run.status,1);
 assert.equal(fs.readFileSync(path.join(root,'calls'),'utf8'),models.join('\n')+'\n');
 const report=JSON.parse(fs.readFileSync(path.join(root,'results/matrix.json')));
 assert.equal(report.passed,false);
 assert.equal(report.models[0].accessStatus,429);
 assert.deepEqual(report.models.map(r=>r.passed),[false,true]);
});
