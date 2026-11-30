import assert from 'node:assert/strict';
import { PUBLIC_CASES, PUBLIC_CALLS, DEEP_CALLS, DAWN_CALLS } from '../game/public-cases.js';
assert.equal(PUBLIC_CASES.length, 60);
assert.equal(new Set(PUBLIC_CASES.map(c => c.id)).size, 60);
assert.equal(new Set(PUBLIC_CASES.map(c => c.short)).size, 60);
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
  assert.equal(visited.size, Object.keys(c.steps).length, `${c.id}: unreachable teaching step`);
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
assert.equal(decisions, 137);
for (const call of [...PUBLIC_CALLS,...DEEP_CALLS,...DAWN_CALLS]) assert.equal(call.need, 'phone', 'Do not reward ignoring nursing calls.');
console.log(`✓ 60 neuro cases, ${decisions} decisions, sources, support and all completion paths validated.`);
