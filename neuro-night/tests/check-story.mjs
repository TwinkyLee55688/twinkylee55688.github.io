import assert from 'node:assert/strict';
import { PUBLIC_CASES } from '../game/public-cases.js';
import { renderCaseReview, reviewText } from '../game/review.js';
const branches = PUBLIC_CASES.filter(c => c.branching && !c.compound);
let routes = 0;
for (const c of branches) {
  const rescueCourse = c.steps.first.options.find(o => o.id === 'alt1').consequence;
  const walk = (key, path = []) => {
    for (const o of c.steps[key].options) {
      const nextPath = [...path, { key, o }];
      if (o.next !== 'done') { walk(o.next, nextPath); continue; }
      routes++;
      assert.equal(o.consequence, c.results[o.outcome], `${c.id}: displayed consequence/result mismatch`);
      assert.ok(c.outcomeMeta[o.outcome], `${c.id}: missing outcome presentation`);
      if (path[0]?.o.id === 'preferred' && o.grade !== 'best') {
        assert.ok(o.outcome.startsWith('plan_'), `${c.id}: timely route reused delayed outcome`);
        assert.ok(c.results[o.outcome].includes(o.text), `${c.id}: outcome lost the actual final decision`);
        assert.ok(!c.results[o.outcome].includes(rescueCourse), `${c.id}: invented delayed-route event`);
      }
      const answers = nextPath.map(({key,o},i)=>({caseId:c.id,step:key,text:o.text,grade:o.grade,consequence:o.consequence,at:1020+i*3,attempt:1}));
      assert.ok(renderCaseReview(c,answers).includes('未走此分支'));
      assert.ok(reviewText([c],answers).includes('未走此分支（供比較學習）'));
    }
  };
  walk('first');
}
assert.equal(routes,540);
const pupil = PUBLIC_CASES.find(c=>c.id==='b62');
assert.ok(!pupil.results.plan_alt2.includes('更難喚醒'), 'Do not invent drowsiness on the reassuring pupil route.');
const biopsy = PUBLIC_CASES.find(c=>c.id==='b84');
assert.ok(!biopsy.results.plan_alt2.includes('未記錄可靠基準'), 'Do not erase the assessment completed earlier.');
const vte = PUBLIC_CASES.find(c=>c.id==='b85');
assert.ok(vte.steps.rescue.ask.includes('入夜前'), 'Multi-day omissions must be historical, not minutes of game time.');
assert.ok(PUBLIC_CASES.find(c=>c.id==='b61').short.includes('曾恢復'));
assert.equal(PUBLIC_CASES.filter(c=>c.vitalsMode==='narrative').length,111);
console.log(`✓ ${routes} authored branch routes: timely/delayed outcomes separated, consequences match results, unvisited branches labelled. Not clinical validation.`);
