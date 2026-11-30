import assert from 'node:assert/strict';
import {shuffle,rankUnseen,encounter,optionOrder,readProgress,profileKey,planNight} from '../game/sampling.js';
import {PUBLIC_CASES} from '../game/public-cases.js';
let seed=27;const random=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
const storage=new Map();const mem={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
let p=readProgress(mem,'R2',PUBLIC_CASES), sequence=[];
for(let i=0;i<PUBLIC_CASES.length*3;i++){
 const candidate=rankUnseen(PUBLIC_CASES,p,random)[0];p=encounter(p,candidate.id,PUBLIC_CASES);sequence.push(candidate.id);
 mem.setItem(profileKey('R2'),JSON.stringify(p));p=readProgress(mem,'R2',PUBLIC_CASES);
}
for(let i=0;i<3;i++)assert.equal(new Set(sequence.slice(i*PUBLIC_CASES.length,(i+1)*PUBLIC_CASES.length)).size,PUBLIC_CASES.length);
assert.equal(readProgress(mem,'another',PUBLIC_CASES).seen.length,0);
assert.equal(p.round,3);
const positions=[],options=[{grade:'best'},{grade:'bad'},{grade:'ok'}];
for(let i=0;i<10000;i++){const a=optionOrder(options,positions,random);assert.equal(new Set(a).size,3);positions.push(a.indexOf(0));if(i>1)assert.ok(!(positions[i]===positions[i-1]&&positions[i]===positions[i-2]));}
const original=[1,2,3];shuffle(original,random);assert.deepEqual(original,[1,2,3]);
mem.setItem(profileKey('bad'),'not json');assert.deepEqual(readProgress(mem,'bad',PUBLIC_CASES).seen,[]);
console.log('✓ Persistent no-repeat cycles, isolated profiles, corrupt storage, shuffle integrity and 10,000 answer-position checks.');

const slots=Array.from({length:8},(_,seq)=>({seq,dark:seq%2===1}));
let nightProgress={seen:[],recent:[],round:1},roundIds=[];
while(roundIds.length<PUBLIC_CASES.length){
 const plan=planNight(PUBLIC_CASES,nightProgress,slots,8,random);
 assert.ok(plan.length>0&&plan.length<=8);assert.equal(new Set(plan.map(p=>p.c.id)).size,plan.length);
 for(const {c} of plan){assert.ok(!roundIds.includes(c.id));roundIds.push(c.id);nightProgress=encounter(nightProgress,c.id,PUBLIC_CASES);}
}
assert.equal(roundIds.length,123);
assert.equal(planNight(PUBLIC_CASES,{seen:PUBLIC_CASES.slice(1).map(c=>c.id),recent:[],round:1},slots,8,random).length,1);
console.log('✓ Real night planner covers all 123 before repeats and keeps a one-case cycle tail.');
