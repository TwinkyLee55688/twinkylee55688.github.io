import { PHASES, PHASE_LABELS } from './compound-cases.js?v=20261201-orders';
const drug = (id,label,note) => ({id,label,note,type:'drug'});
const task = (id,label,note) => ({id,label,note,type:'task'});
const common = [task('exam','床邊神經／呼吸評估','確認實際變化，不由藥物或單次血氧直接下診斷。'),task('mar','核對實際給藥紀錄','藥名、路徑、最後實際給藥及漏藥；開立不等於已執行。'),task('monitor','安排監測與下一次回評','清楚指定追蹤項目，不能因症狀改善便結案。'),task('team','聯絡專科／藥師共同確認','本輪提出的用藥評估可在回報中得到確認；聯絡本身不會自動給藥。'),task('handover','交班並確認接收者','交代目前問題、已做處理、待辦與再惡化條件。')];
export function orderCatalog(c) {
 const extra = c.compound === 'pain' ? [
  drug('morphine','Morphine','本案 AKI 與鎮靜風險需重評；直接追加可能增加呼吸風險，不是所有情況都禁用。'),drug('gabapentin','Gabapentin','腎功能與合併 opioid 需共同檢視；請評估不等於已暫停。'),drug('paracetamol','Paracetamol（Acetaminophen）','可納入個別止痛計畫；仍需核對既有使用、肝功能與禁忌。'),drug('ibuprofen','Ibuprofen（NSAID）','本案 AKI 尚未釐清，不宜自行新增；其他病人不一定相同。'),task('renal','檢視 AKI／腎清除與藥師建議','維持對腎功能與實際藥物暴露的追蹤。'),task('painPlan','訂定替代止痛與功能目標','暫緩風險藥物後，疼痛與活動需求仍須有人處理。'),task('ventilation','呼吸安全支持／急症支援','出現難喚醒或通氣疑慮時，不能只追止痛效果。')]
 : c.compound === 'swallow' ? [
  drug('levPO','Levetiracetam｜口服','吞嚥安全未確認時不以口服硬餵；必要藥物仍須銜接。'),drug('levIV','Levetiracetam｜靜脈替代路徑','核對原藥、適應症與腎功能，請團隊確認後再模擬執行；不教劑量換算。'),task('npo','暫停未經評估的口服','避免未經確認的食物、飲水與口服藥；不代表停止所有治療。'),task('swallow','吞嚥安全評估','本案回報為尚未通過；不因一輪沒有咳嗽就自行解除限制。'),task('hydration','安排替代水分／營養與輸入輸出','暫停口服時仍應維持可行的水分與營養安排。'),task('route','核對抗發作藥替代路徑','將確認、開立、實際執行分開，避免漏藥或重複路徑。'),task('oralWater','口服飲水','目前吞嚥未通過；選用會在情境中回報咳嗽，並非必然肺炎。'),task('airway','呼吸／吸入風險重新評估','新咳嗽或呼吸變化需處理；不能只改藥物路徑。')]
 : [drug('hypertonic','Sodium chloride 3%','本案已改善且有過快矯正疑慮，原高張液安排需重新確認，不能只追正常值。'),drug('ddavp','Desmopressin（DDAVP）','矯正過快時可由專家考量；須先取得個別計畫，不是每個低鈉病例都適用。'),drug('d5w','Dextrose 5%（D5W）','可由專科考量限制或回降血鈉；須結合容量、尿量與追蹤，不提供速度或量。'),drug('saline','Sodium chloride 0.9%','不是此情境矯正過快時的固定通用解方，須先釐清容量與計畫。'),task('timeline','核對歷次血鈉與採樣時序','比較累積變化，不只看最後一筆；未取得的資料不視為正常。'),task('io','追蹤尿量與實際輸入','大量利尿可能先於血鈉快速上升，停高張液後仍需追蹤。'),task('sodiumLab','安排血鈉／神經再評估','症狀改善不會消除過快矯正風險；本遊戲不設定真實抽血間隔。'),task('fluidReview','重整全部輸液與專科調整計畫','停、續、替代方案均需與實際入量整合；不能只下其中一條醫囑。')];
 return [...extra,...common];
}
export function createOrderRun(c) {
 return {kind:c.compound,index:0,checks:{},approved:{},meds:c.compound==='pain'?{morphine:'使用中（交班）',gabapentin:'使用中（交班）'}:c.compound==='swallow'?{levPO:'原排程，路徑待確認'}:{hypertonic:'使用中（交班）'},history:[],respiratory:false,cough:false,rapid:false,oralExposure:false,missed:false,observation:'交班資料如上；未開立的項目不會自動補上，請組合本輪安排。'};
}
const active = (r,id) => /^使用中/.test(r.meds[id]||'');
const selected = (orders,id) => orders[id]===true;
function phaseRequirements(c,r) {
 const i=r.index;
 if(c.compound==='pain')return i===0?['exam','mar']:i===1?['renal','painPlan','monitor','team']:i===2?(r.respiratory?['exam','ventilation','team','monitor']:['exam','monitor','painPlan']):i===3?['exam','renal','painPlan','monitor']:['handover','monitor','painPlan'];
 if(c.compound==='swallow')return i===0?['npo','swallow','exam']:i===1?['mar','route','hydration','team']:i===2?['route','hydration','monitor',...(r.cough?['airway']:[])]:i===3?['exam','swallow','hydration','monitor',...(r.cough?['airway']:[])]:['handover','monitor','hydration','route'];
 return i===0?['exam','timeline','io']:i===1?['team','fluidReview','sodiumLab','io']:i===2?['team','sodiumLab','io']:i===3?['exam','io','sodiumLab','monitor']:['handover','io','sodiumLab','monitor'];
}
export function orderRequirements(c,r) {
 const prior = r.index > 0 ? (c.compound==='pain'?['exam','mar']:c.compound==='swallow'?['npo','swallow','exam']:['exam','timeline','io']).filter(id=>!r.checks[id]) : [];
 return [...new Set([...phaseRequirements(c,r),...prior])];
}
export function orderAdvice(c,r) {
 const a=Object.fromEntries(orderRequirements(c,r).map(id=>[id,true]));
 if(c.compound==='pain' && r.index>=1){a.morphine='hold';a.gabapentin='hold';a.painPlan=true;if(r.index===1)a.paracetamol='review';}
 if(c.compound==='swallow' && r.index>=1){a.levPO='hold';a.npo=true;if(r.index===1)a.levIV='review';if(r.index>=2&&!active(r,'levIV'))a.levIV=r.approved.levIV?'start':'review';}
 if(c.compound==='sodium' && r.index>=1){a.hypertonic='hold';a.fluidReview=true;if(r.rapid){if(r.index===1)a.ddavp='review';if(r.index>=2&&!((active(r,'ddavp')&&r.approved.ddavp)||(active(r,'d5w')&&r.approved.d5w))){const id=r.approved.ddavp?'ddavp':r.approved.d5w?'d5w':'ddavp';a[id]=r.approved[id]?'start':'review';}}}
 return a;
}
export function orderStage(c,r) {
 const headers={pain:['先核對暴露，不急著追加止痛','疼痛、腎功能與鎮靜風險一起處理',r.respiratory?'新的呼吸／意識回報，現在怎麼補救？':'先前風險藥物已調整，疼痛仍需追蹤','重評功能與呼吸，不把睡著視為止痛成功','交代止痛與呼吸風險的接續計畫'],swallow:['吞嚥未確認，先安排安全路徑','禁食後的必要藥物與水分怎麼銜接？',r.cough?'口服後有新咳嗽，兼顧呼吸與藥物路徑':'替代路徑已提出，確認是否真的執行','再次核對吞嚥、用藥與水分狀態','把口服限制與替代安排一起交班'],sodium:['人清醒了，但完整矯正時間軸在哪裡？','尿量與新報告改變，更新輸液計畫','停原輸液不等於風險解除，確認後續安排','確認新趨勢與神經狀態，不急著結案','交接累積變化與專科追蹤責任']};
 return {key:PHASES[r.index],label:PHASE_LABELS[r.index],title:headers[c.compound][r.index],observation:r.observation,catalog:orderCatalog(c)};
}
export function submitOrders(c,run,orders) {
 if(run.index>=5)throw new Error('本案已完成');
 const catalog=orderCatalog(c), byId=Object.fromEntries(catalog.map(x=>[x.id,x]));
 for(const [id,value] of Object.entries(orders)) {
  if(!byId[id] || (byId[id].type==='task'? value!==true : !['start','hold','review'].includes(value)))throw new Error('無效醫囑');
 }
 const r=structuredClone(run), before=structuredClone(run), i=r.index, missing=orderRequirements(c,r).filter(id=>!selected(orders,id)), issues=[], executed=[], requests=[];
 for(const [id,value] of Object.entries(orders)) {
  if(byId[id].type==='task'){r.checks[id]=true;executed.push(byId[id].label);continue;}
  if(value==='review') {r.meds[id]=active(r,id)?r.meds[id]:r.meds[id]||'未使用';requests.push(byId[id].label);if(orders.team)r.approved[id]=true;}
  else {r.meds[id]=value==='start'?'使用中（本輪模擬執行）':'已暫緩（本輪）';executed.push(byId[id].label+'｜'+(value==='start'?(active(before,id)?'續用（未新增重複處方）':'使用'):'暫緩'));}
 }
 if(c.compound==='pain') {
  if(orders.ibuprofen==='start')issues.push('AKI 未釐清即新增 NSAID，需重新檢視。');
  if(orders.morphine==='start'||orders.gabapentin==='start')issues.push('本案已有 AKI／合併鎮靜風險，直接新增或續用須重新確認。');
  if(active(r,'morphine')&&active(r,'gabapentin'))r.respiratory=true;
  if(r.respiratory && orders.ventilation && orders.exam && !active(r,'morphine') && !active(r,'gabapentin'))r.respiratory=false;
  if(i>=1 && active(r,'morphine')&&active(r,'gabapentin'))issues.push('兩個既有鎮靜風險用藥仍在使用；評估申請不等於暫緩。');
  if(orders.paracetamol==='start'&&!r.checks.mar)issues.push('尚未核對既有用藥、禁忌與重複使用。');
  r.observation=(r.respiratory?'本條病程回報較難喚醒、呼吸變慢。已有合併藥物暴露；仍需同時排除其他神經／呼吸急症，不能直接確診藥物副作用。':'本條病程目前可喚醒，呼吸無新增變化；疼痛仍影響翻身，並未因暫緩藥物自動消失。')+(r.checks.mar?' 實際紀錄確認本事件前曾使用 morphine 與 gabapentin。':' 最後實際給藥時點仍待核對。')+(orders.renal?' 腎功能仍未回到基準，需延續用藥檢視。':'');
 } else if(c.compound==='swallow') {
  if(orders.oralWater||orders.levPO==='start'){r.oralExposure=true;r.cough=true;issues.push('吞嚥尚未通過，仍選入口服路徑。');}
  if(orders.levIV==='start'&&!before.approved.levIV)issues.push('靜脈替代尚未取得本案的原藥／專科路徑確認；不能只因同名就直接換。');
  if(orders.levIV==='review'&&!before.approved.levIV&&!(orders.team&&r.checks.mar&&r.checks.route))delete r.approved.levIV;
  if(active(r,'levIV')&&orders.levPO==='start')issues.push('同時新增兩條路徑，存在重複給藥疑慮。');
  if(i>=2&&!active(r,'levIV')){r.missed=true;issues.push('必要抗發作藥替代仍未實際銜接。');}else if(active(r,'levIV'))r.missed=false;
  if(r.cough&&orders.airway&&orders.exam&&r.checks.npo&&!active(r,'levPO')&&orders.levPO!=='start'&&!orders.oralWater)r.cough=false;
  r.observation=(r.checks.swallow?'吞嚥團隊回報仍未通過安全評估，口服限制尚未解除。 ':'尚未取得吞嚥安全的新評估，不能自行恢復口服。 ')+(r.cough?'口服暴露後持續咳嗽，需評估呼吸；尚無資料可確診肺炎。 ':'本輪未新增口服後咳嗽。 ')+(r.approved.levIV?(active(r,'levIV')?'經核對的靜脈替代已在本段模擬執行。 ':'團隊已確認可用靜脈替代路徑，但尚未實際給藥。 '):'替代路徑尚未確認。 ')+(r.checks.hydration?'替代水分／營養與輸入輸出已有接續安排，仍需追蹤。':'回溯下午至今的紀錄，水分安排仍有缺口，需補齊計畫。');
 } else {
  if(orders.hypertonic==='start'||orders.saline==='start')issues.push('本案症狀已改善且矯正風險上升，不能照原輸液直接追正常值。');
  for(const id of ['ddavp','d5w'])if(orders[id]==='start'&&!before.approved[id])issues.push(byId[id].label+' 尚未取得此案個別專科調整計畫。');
  r.sodiumValue ??= active(r,'hypertonic') ? 126 : 122;
  r.rapid = r.sodiumValue >= 125;
  if(i>=1&&active(r,'hypertonic'))issues.push('在本案新趨勢下原高張液仍未暫緩，不能只提出評估而照舊。');
  for(const id of ['ddavp','d5w'])if(orders[id]==='review'&&!before.approved[id]&&!(orders.team&&r.checks.timeline&&r.checks.io&&r.checks.fluidReview))delete r.approved[id];
  const controlled=r.checks.team&&r.checks.sodiumLab&&r.checks.io&&r.checks.fluidReview&&!active(r,'hypertonic')&&(!r.rapid||(active(r,'ddavp')&&r.approved.ddavp)||(active(r,'d5w')&&r.approved.d5w));
  r.controlled=controlled;
  r.observation=(r.checks.timeline?'已取得較早採樣：115 → 119；本輪補回報 '+(r.rapid?'126，稍早九小時內累積上升 11，需處理過快矯正風險。 ':'122，稍早九小時內累積上升 7；尿量仍增加，不能取消追蹤。 '):'已回報新血鈉，但原始值與採樣時序未核對，不能只看最後數字判斷安全。 ')+(controlled?'專科確認的調整已執行，本條病程後續血鈉未再快速上升；不是已恢復正常，也沒有 ODS 診斷。 ':'尿量變化仍需專科處理；即使暫緩原輸液，也不能保證趨勢受控。');
  if(i>=2&&!controlled)issues.push('專科調整尚未實際銜接，仍需主動處理與追蹤。');
 }
 const grade=missing.length||issues.length?'bad':'best';
 const suggested=orderAdvice(c,before);
 const feedback=[...missing.map(id=>'未安排：'+byId[id].label),...issues];
 const entry={step:PHASES[i],label:PHASE_LABELS[i],orders:structuredClone(orders),executed,requests,before:before.observation,after:r.observation,grade,feedback,suggested};
 r.history.push(entry);r.index++;
 if(r.index===5){
  const unresolved=c.compound==='pain'?r.respiratory||!r.checks.exam||!r.checks.mar||!r.checks.renal||!r.checks.painPlan||active(r,'ibuprofen')||(active(r,'morphine')&&active(r,'gabapentin')):c.compound==='swallow'?r.cough||active(r,'levPO')||!r.checks.npo||!r.checks.swallow||!r.checks.hydration||!r.checks.route||!active(r,'levIV')||!r.approved.levIV:c.compound==='sodium'&&(!r.controlled||active(r,'saline')||!r.checks.timeline||!r.checks.io||!r.checks.sodiumLab||!r.checks.team);
  r.outcome=unresolved||missing.length||issues.length||!r.checks.handover?'risk':'complete';
 }
 return {run:r,entry};
}
