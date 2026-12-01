// Static checks only: signed-in Kiro validates its runtime agent registry separately.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const recipe=JSON.parse(read('.kiro/workflows/consent-change.workflow.json'));
const declared=new Set(Object.keys(recipe.inputs));
const ids=new Set();let steps=0;
function visit(node,depth=0){
  assert.ok(depth<=8,'Workflow nesting exceeds the documented limit');
  assert.ok(node.id&&!ids.has(node.id),'Node IDs must be unique');ids.add(node.id);
  if(node.type==='step'){assert.ok(node.agent&&node.prompt);steps++;}
  else if(node.type==='repeat'){
    assert.ok(Number.isInteger(node.maxIterations)&&node.maxIterations>0);
    assert.ok(['abort','pause','continue'].includes(node.onMaxIterations));
    assert.ok(node.stopCondition?.fileCheck?.path&&node.stopCondition.fileCheck.jsonPath);
    node.steps.forEach(n=>visit(n,depth+1));
  } else if(node.type==='parallel'){
    assert.ok(['all','allSettled','any'].includes(node.joinPolicy));
    assert.ok(node.branches.length>=2);node.branches.forEach(n=>visit(n,depth+1));
  } else throw Error('Unexpected node type in this teaching recipe: '+node.type);
}
recipe.steps.forEach(n=>visit(n));assert.ok(steps<=50);
for(const [,name] of JSON.stringify(recipe).matchAll(/\{\{\s*([A-Za-z][A-Za-z0-9_]*)\s*\}\}/g))assert.ok(declared.has(name),'Undeclared input: '+name);
const reviewer=JSON.parse(read('.kiro/agents/consent-reviewer.json'));
assert.deepEqual(reviewer.tools,['read']);assert.equal(reviewer.includeMcpJson,false);assert.equal(reviewer.includePowers,false);
for(const resource of reviewer.resources)assert.ok(fs.existsSync(path.join(root,resource.replace('file://',''))));
const config=JSON.parse(read('03-mcp-context/documentation-mcp.example.json'));
assert.ok(config.mcpServers['kiro-docs'].args.includes('mcp<2'));
for(const server of Object.values(config.mcpServers)){
  assert.equal(server.command,'uvx');assert.ok(!JSON.stringify(server).includes('/Users/'));
  assert.equal(server.disabled,false);assert.deepEqual(server.autoApprove,[]);
}
const requirements=read('.kiro/specs/consent-withdrawal/requirements.md');
const rules=new Set([...requirements.matchAll(/^- (R\d+):/gm)].map(m=>m[1]));
for(const [,tag] of read('06-testing-and-review/consent-withdrawal.feature').matchAll(/@(R\d+)/g))assert.ok(rules.has(tag),'Unknown scenario requirement: '+tag);
console.log('PASS portable documentation config, restricted reviewer, workflow structure/inputs, and scenario requirement references (no signed-in execution)');
