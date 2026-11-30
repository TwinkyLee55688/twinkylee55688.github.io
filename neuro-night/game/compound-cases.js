// Authored educational interactions, not a pharmacokinetic or probability model.
const ref = (title, url, scope) => ({title,url,scope});
export const COMPLEX_REFS = {
 pain: [ref('FDA｜gabapentinoid 合併 opioid 的呼吸風險','https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-gabapentin-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication','支持合併中樞抑制藥時的呼吸／鎮靜風險及監測；不代表本案已確診藥物副作用。'),ref('NICE NG148｜AKI 與用藥檢視','https://www.nice.org.uk/guidance/ng148/chapter/Recommendations','支持 AKI 時整合用藥與藥師評估；不能推論所有止痛藥都禁用。'),ref('NICE NG180｜個別化術後止痛','https://www.nice.org.uk/guidance/ng180/chapter/recommendations','依共病、既有用藥與功能訂止痛計畫；本遊戲不提供劑量或完整處方。')],
 swallow: [ref('NICE NG236 §1.11.4｜吞嚥與必要藥物路徑','https://www.nice.org.uk/guidance/ng236/chapter/Recommendations','吞嚥困難時檢視必要藥物劑型／路徑，並非全面停藥。'),ref('NICE NG128 §1.6.11｜水分評估與追蹤','https://www.nice.org.uk/guidance/NG128/chapter/recommendations','支持水分狀態持續評估；不指定補液種類、速度或量。'),ref('FDA｜Levetiracetam 注射劑標示','https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/202543s024lbl.pdf','口服暫不可行時的替代路徑，須核對原藥、適應症與腎功能；未教劑量換算。'),ref('ESO／ESSD｜中風後吞嚥指引','https://pmc.ncbi.nlm.nih.gov/articles/PMC8564153/','口服前先確認吞嚥安全；避免口服不保證完全防止吸入。')],
 sodium: [ref('Society for Endocrinology 2022｜低血鈉急症與矯正過快','https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf','支持完整血鈉時間軸、尿量與矯正過快的專家處理；D5W／desmopressin 是專科個別考量，不代表每案皆需兩者。未提供輸液速度、劑量或 ODS 診斷。')]
};
const definitions = [
 {id:'cx-pain',kind:'pain',name:'陳先生',age:61,bed:'04A',title:'複合醫囑｜痛減輕了，為何越來越想睡',baseline:'腰椎術後，疼痛影響翻身；已知 AKI。交班原安排含 morphine 與 gabapentin，最後實際給藥須核對；目前可對答，無已知新局部無力。肝病與 paracetamol 過敏史未見紀錄，仍需用藥核對。',goals:['確認呼吸／神經與實際暴露','兼顧疼痛、腎功能與鎮靜風險','再評估、補救及交接']},
 {id:'cx-swallow',kind:'swallow',name:'林女士',age:72,bed:'07B',title:'複合醫囑｜禁食之後，藥與水誰接手',baseline:'腦出血恢復期，有已確認的發作史與固定口服 levetiracetam；吞嚥安全尚未通過，家屬想餵水。從下午起需協助水分與用藥，目前無持續抽搐；替代給藥與輸入安排未確認。',goals:['阻止未評估口服並核對原藥','安排必要藥物替代路徑與水分','追蹤呼吸、發作風險與承接']},
 {id:'cx-sodium',kind:'sodium',name:'吳先生',age:59,bed:'11C',title:'複合醫囑｜人清醒了，血鈉卻追得太快',baseline:'症狀性低血鈉依專科計畫治療中，交班最近血鈉 119，早先數值與採樣時序待核對；抽動與反應已改善。原有 3% sodium chloride 安排，現在尿量開始增加，既有抽血已送驗尚待完整回報。須重新確認實際輸入、矯正幅度與復評責任。',goals:['重建血鈉／輸入輸出時間軸','辨認大量利尿與過快矯正風險','專科調整、再評估與交班']}
];
export const PHASES = ['first','reconcile','respond','reassess','handover'];
export const PHASE_LABELS = ['床邊核對','更新醫囑','追蹤回報','再評估／補救','交班承接'];
const phaseGuidance = {
 pain:['核對呼吸／神經與實際給藥紀錄，不在資訊不足時直接追加風險用藥','依實際呼吸狀態檢視既有藥物、AKI 與替代止痛及監測；暫緩後仍要處理疼痛','出現通氣或難喚醒疑慮時安排急症支持，並重新核對暴露；已改善仍需持續評估','比較神經、呼吸、功能與腎功能，保留已確認資料並檢視止痛計畫','交接目前風險藥物狀態、疼痛功能、監測與再評估責任'],
 swallow:['暫停未確認安全的口服，核對吞嚥與呼吸狀態','核對原抗發作藥、替代路徑、腎功能與水分安排，再請團隊確認','確認必要藥物替代是否實際執行；若口服後咳嗽則同時處理呼吸風險','重評呼吸、吞嚥、水分與用藥；不因沒有新咳嗽便自行解除口服限制','交接口服限制、必要藥物實際路徑、水分與監測責任'],
 sodium:['評估神經狀態並取得完整血鈉採樣時序、實際輸入與尿量','按累積變化與尿量更新專科輸液計畫，不只追正常值','確認調整計畫是否已核准及實際執行；可依情境接受不同專科方案','依新血鈉、尿量與神經狀態持續再評估，不將暫緩輸液當作風險已消失','交接完整時間軸、實際輸液變更與下一次監測及接收責任']
};
export const COMPLEX_CASES = definitions.map(d=>{
 const references=COMPLEX_REFS[d.kind];
 const steps=Object.fromEntries(PHASES.map((key,i)=>[key,{label:PHASE_LABELS[i],ask:PHASE_LABELS[i]+'：依目前病程組合本輪醫囑。',rationale:'依實際病況、用藥暴露與待辦共同判斷；可接受不同安全組合。聯絡團隊不等於已執行給藥，請對照實際醫囑與回報。',references,options:[{id:'preferred',text:phaseGuidance[d.kind][i],grade:'best',min:3,skill:i===4?'handover':'assessment',next:PHASES[i+1]||'done',...(i===4?{outcome:'complete'}:{}),say:'對照本輪資料與關鍵任務；詳細判斷以組合醫囑復盤為準。',consequence:'已完成本輪條件下的關鍵評估與安排。'},{id:'gap',text:'未完成本輪必要評估，或選入與當下條件衝突的醫囑',grade:'bad',min:3,next:PHASES[i+1]||'done',...(i===4?{outcome:'risk'}:{}),say:'本輪仍有處置或承接缺口。',consequence:'仍有缺口，後續需補救。',why:'不能只處理單一症狀；藥物、路徑、監測與追蹤須配合當下條件。'}]}]));
 const state={hr:88,bp:[136,82],spo2:97,mind:'依目前病程與實際評估為準',head:'見病程',calm:false};
 return {id:d.id,compound:d.kind,branching:true,bed:d.bed,nurse:'怡君',name:d.name,who:`${d.name} · ${d.age} 歲 · ${d.title}`,short:d.title,baseline:d.baseline,examInspiration:'原創複合病例；預寫條件事件，尚待神外醫師審閱。無藥物劑量、輸注速度或臨床機率。',support:'先重評病人，再核對實際已執行的醫囑；看清楚同時存在的問題、可行替代方案與誰接著追蹤。',sources:references,call:'醫師，{bed} 有幾個問題互相影響，請一起核對醫囑與病況。',again:'醫師，{bed} 的醫囑與後續監測還需要確認。',phone:'沿用原醫囑，我稍後過去',callWhy:'新的病況與用藥／路徑風險需到床邊整合。',intro:'護理師：「'+d.baseline+'」',introLate:'護理師：「原安排尚未更新，請先重新評估目前病況。」',late:'worse',extra:'head',vitalsMode:'narrative',states:{start:{...state},worse:{...state},managed:{...state}},warn:{state:'worse',line:'請整合當下風險與實際醫囑。',log:'仍需重新評估'},fail:{title:'團隊接手，一起回顧',text:'回顧實際執行與未完成事項，不把錯誤數視為死亡機率。'},steps,results:{complete:'已完成本段的再評估與承接安排，仍需按團隊計畫追蹤；不代表痊癒。',risk:'本段仍有未解除的處置／監測缺口，已交由團隊接續。'},outcomeMeta:{complete:{label:'完成本段安排，持續追蹤',quality:'appropriate'},risk:{label:'仍有風險／待辦未接妥',quality:'adverse'}},labs:{rows:[['檢驗資料','請依醫囑工作台的本輪回報','—','未提供不代表正常']],note:'本案的動態資訊由本輪評估／檢驗醫囑回報；此固定報告不會取代它。'},card:{title:d.title+'｜複合復盤',points:d.goals}};
});
