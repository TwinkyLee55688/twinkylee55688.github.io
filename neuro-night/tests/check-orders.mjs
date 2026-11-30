import assert from 'node:assert/strict';
import { COMPLEX_CASES } from '../game/compound-cases.js';
import { createOrderRun, submitOrders, orderAdvice, orderCatalog } from '../game/order-engine.js';
import { renderOrderWorkbench, renderOrderReview, orderReviewText } from '../game/order-ui.js';
const byKind=Object.fromEntries(COMPLEX_CASES.map(c=>[c.compound,c]));
function play(c,transform=(a)=>a){let r=createOrderRun(c);for(let i=0;i<5;i++){const a=transform(orderAdvice(c,r),i,r);const before=JSON.stringify(r);const result=submitOrders(c,r,a);assert.equal(JSON.stringify(r),before,'Submission must not mutate saved prior state');r=result.run;}return r;}
for(const c of COMPLEX_CASES){
 const r=play(c);assert.equal(r.outcome,'complete',c.id);assert.equal(r.history.length,5);if(c.compound==='pain')assert.ok(r.observation.includes('實際紀錄確認'),'Verified medication history must persist');assert.ok(r.history.every(e=>e.grade==='best'),c.id);
 const answers=r.history.map(e=>({caseId:c.id,orderEntry:e}));assert.ok(renderOrderReview(c,answers).includes('全部藥品／處置'));assert.ok(orderReviewText(c,answers).includes('僅評估'));
 assert.equal(play(c,()=>({})).outcome,'risk');
 assert.ok(renderOrderWorkbench(c,createOrderRun(c)).includes('本輪待送出'));
 assert.throws(()=>submitOrders(c,r,{}));assert.throws(()=>submitOrders(c,createOrderRun(c),{madeUp:true}));
}
const pain=byKind.pain,swallow=byKind.swallow,sodium=byKind.sodium;
// Requests and holds remain distinct from actual use; earlier exposure is never erased.
let p=createOrderRun(pain);p=submitOrders(pain,p,{morphine:'review',gabapentin:'review',team:true}).run;
assert.ok(p.meds.morphine.startsWith('使用中'));assert.equal(p.history[0].requests.length,2);assert.ok(p.respiratory);
p=submitOrders(pain,p,{morphine:'hold',gabapentin:'hold',exam:true,ventilation:true}).run;
assert.equal(p.respiratory,false);assert.ok(p.history[0].after.includes('較難喚醒'));
let noExposure=createOrderRun(pain);noExposure=submitOrders(pain,noExposure,{morphine:'hold',gabapentin:'hold',exam:true,mar:true}).run;assert.equal(noExposure.respiratory,false);assert.ok(!noExposure.observation.includes('較難喚醒'));
const restored=play(pain,(a,i)=>i===0?{}:a);assert.equal(restored.outcome,'complete','Later rescue can complete care, without changing prior grade');assert.equal(restored.history[0].grade,'bad');
// NPO must not auto-create replacement medication or hydration.
let s=submitOrders(swallow,createOrderRun(swallow),{npo:true,swallow:true,exam:true}).run;
assert.equal(s.meds.levIV,undefined);assert.equal(s.checks.hydration,undefined);
s=submitOrders(swallow,s,{mar:true,route:true,team:true,levIV:'review'}).run;
assert.ok(s.approved.levIV);assert.ok(!s.meds.levIV.startsWith('使用中'));assert.ok(s.observation.includes('尚未實際給藥'));
let oral=submitOrders(swallow,createOrderRun(swallow),{levPO:'start',oralWater:true,npo:true,exam:true,airway:true}).run;assert.ok(oral.cough);assert.ok(oral.oralExposure);assert.ok(oral.observation.includes('尚無資料可確診肺炎'));
const swallowed=play(swallow,(a,i)=>i===4?{...a,levPO:'start',levIV:'start'}:a);assert.equal(swallowed.outcome,'risk');
// Different specialist-approved approaches are accepted; neither is a fixed universal answer.
const alternative=play(sodium,(a,i)=>{if(i===1){delete a.ddavp;a.d5w='review';}if(i>=2){delete a.ddavp;a.d5w='start';}return a;});assert.equal(alternative.outcome,'complete');
let n=submitOrders(sodium,createOrderRun(sodium),{timeline:true,io:true,exam:true}).run;assert.equal(n.sodiumValue,126);
n=submitOrders(sodium,n,{hypertonic:'hold',ddavp:'review',team:true,fluidReview:true,sodiumLab:true,io:true}).run;assert.equal(n.sodiumValue,126,'Stopping fluid must not erase the prior sodium result');assert.ok(!n.controlled);assert.ok(!n.meds.ddavp.startsWith('使用中'));
const earlyHold=submitOrders(sodium,createOrderRun(sodium),{hypertonic:'hold',timeline:true,io:true,exam:true}).run;assert.equal(earlyHold.sodiumValue,122);assert.equal(earlyHold.rapid,false);
const observedOnly=play(sodium,(a,i)=>i===0?{...a,hypertonic:'hold'}:a);assert.equal(observedOnly.outcome,'complete');assert.ok(observedOnly.history.every(e=>!e.orders.ddavp&&!e.orders.d5w),'Non-rapid branch need not mandate a rescue drug');
const unapproved=submitOrders(sodium,createOrderRun(sodium),{ddavp:'start'});assert.ok(unapproved.entry.feedback.some(s=>s.includes('個別專科')));assert.ok(!unapproved.run.controlled);
const saline=play(sodium,(a,i)=>i===2?{...a,saline:'start'}:a);assert.equal(saline.outcome,'risk');
// Sample mixed submissions through all five phases, retaining history and valid drug lifecycle states.
let seed=73;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);let transitions=0;
for(const c of COMPLEX_CASES)for(let k=0;k<250;k++){
 let r=createOrderRun(c);
 for(let i=0;i<5;i++){const a={};for(const d of orderCatalog(c)){if(rand()<.32)a[d.id]=d.type==='task'?true:['start','hold','review'][Math.floor(rand()*3)];}r=submitOrders(c,r,a).run;transitions++;assert.equal(r.history.length,i+1);assert.ok(!r.history.at(-1).after.includes('NaN'));}
 assert.ok(['complete','risk'].includes(r.outcome));
}
console.log(`✓ Three 5-round order cases: safe alternatives, unsafe combinations, rescue, exposure/requests, immutable history and ${transitions} mixed transitions. Not clinical validation.`);
