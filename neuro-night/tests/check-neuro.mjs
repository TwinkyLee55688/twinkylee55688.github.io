import assert from 'node:assert/strict';
import { PUBLIC_CASES, PUBLIC_CALLS, DEEP_CALLS, DAWN_CALLS } from '../game/public-cases.js';
assert.equal(PUBLIC_CASES.length, 123);
assert.equal(new Set(PUBLIC_CASES.map(c => c.id)).size, 123);
assert.equal(new Set(PUBLIC_CASES.map(c => c.short)).size, 123);
assert.equal(PUBLIC_CASES.filter(c => c.unfavorable).length, 4);
let decisions = 0;
for (const c of PUBLIC_CASES) {
  for (const key of ['baseline','support','examInspiration']) assert.ok(c[key]?.trim(), `${c.id}: ${key}`);
  assert.ok(c.sources.length > 0);
  for (const source of c.sources) { assert.ok(source.title); assert.equal(new URL(source.url).protocol, 'https:'); }
  assert.ok(!c.steps.arrest, 'Neuro teaching scenarios end in team review, not CPR scoring.');
  const visited = new Set(); let step = 'first';
  while (step !== 'done') {
    assert.ok(!visited.has(step), `${c.id}: loop`); visited.add(step);
    const best = c.steps[step].options.filter(o => o.grade === 'best');
    assert.equal(best.length, 1, `${c.id}: unambiguous teaching route`);
    assert.ok(['assessment','escalation','handover'].includes(best[0].skill));
    decisions++; step = best[0].next;
  }
  const reached = new Set(), queue = ['first'];
  while(queue.length){const key=queue.pop();if(reached.has(key))continue;reached.add(key);for(const o of c.steps[key].options)if(o.next&&o.next!=='done')queue.push(o.next);}
  assert.equal(reached.size,Object.keys(c.steps).length,`${c.id}: unreachable story node`);
  if(c.branching && !c.compound){
    const outcomes=new Set();
    const walk=(key,trail=[])=>{assert.ok(!trail.includes(key),`${c.id}: branch loop`);for(const o of c.steps[key].options){assert.ok(o.next,`${c.id}: committed choice needs next`);assert.ok(o.consequence?.trim());if(o.next==='done')outcomes.add(o.outcome);else walk(o.next,[...trail,key]);}};
    walk('first');assert.deepEqual([...outcomes].sort(),Object.keys(c.results).sort());
  }
  for (const step of Object.values(c.steps)) {
    assert.ok(step.rationale?.trim(), `${c.id}: answer rationale`);
    assert.ok(step.references?.length, `${c.id}: per-question evidence`);
    for (const ref of step.references) {
      assert.ok(ref.title?.trim() && ref.scope?.trim(), `${c.id}: evidence applicability`);
      assert.equal(new URL(ref.url).protocol, 'https:');
    }
  }
  for (const step of Object.values(c.steps)) for (const o of step.options) {
    assert.ok(o.say || o.why, `${c.id}: every decision needs feedback`);
    if (o.grade !== 'best') { assert.ok(o.why); assert.ok(!o.death); }
  }
}
assert.equal(decisions, 272);
assert.equal(PUBLIC_CASES.reduce((n,c)=>n+Object.keys(c.steps).length,0),332);
assert.equal(PUBLIC_CASES.filter(c=>c.branching).length,63);
for (const call of [...PUBLIC_CALLS,...DEEP_CALLS,...DAWN_CALLS]) assert.equal(call.need, 'phone', 'Do not reward ignoring nursing calls.');
console.log(`✓ 123 neuro cases, ${decisions} reference-route stages; 332 total nodes, source metadata and branch graph checks passed (not clinical validation).`);
