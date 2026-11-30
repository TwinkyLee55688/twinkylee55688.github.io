# 三組複合病例與醫囑工作台

2026-12-01：原 120 案保留，新增三個五輪進階病例，共 123 案、332 個決策階段（包含舊分支；單次不會走完）。三案可從「先練一床 → 複合病例・醫囑互動」選擇，也進入夜班未遇優先抽題。

## 操作

藥品按藥名列出；可搜尋，選「使用／續用、暫緩／停止、請團隊評估」，再勾選評估、檢驗與照護處置。送出前有本輪清單，可清空。選項 1–4 不會替代醫囑送出。未選藥品維持原狀態；空白送出是本輪僅觀察，仍會推進病程。搜索只篩選顯示，已選項目仍保留並列在待送出清單。

每輪變更重新核對，不自動把前輪處置全部再送一次；用藥目前狀態與已確認事項可展開查看。找資深醫師的提示不會丟掉草稿；提示本身不會自動完成醫囑。模擬沒有劑量、頻次、輸注速度或侵入操作，不是完整 CPOE 或院內處方系統。

## 五輪流程與三個病例

五輪為床邊核對 → 更新醫囑 → 追蹤回報 → 再評估／補救 → 交班承接。這是教學節奏，不等於臨床處置時限。

| ID | 病例 | 有條件的互動 |
|---|---|---|
| `cx-pain` | 疼痛＋AKI＋合併鎮靜用藥 | 原安排已有 morphine／gabapentin 暴露。只提出評估並不暫停既有安排；合併暴露持續的預寫路徑可出現呼吸／嗜睡回報。先暫緩兩者的路徑不套用同一新增惡化。補救需重評呼吸並處理暴露；改善後疼痛及腎功能仍需接續。Paracetamol 與 Ibuprofen 是有條件的候選，不把所有止痛藥視為一樣。 |
| `cx-swallow` | 吞嚥障礙＋必要抗發作藥＋水分依賴 | 口服未安全時選用飲水／口服藥會有咳嗽回報；不直接確診肺炎。NPO 不會自動開立替代藥或水分。Levetiracetam 靜脈路徑先核對、確認，再由玩家執行；僅評估不當作已給藥。兩條路徑同時新增會留下重複疑慮。已確認的路徑與水分安排持續保留。 |
| `cx-sodium` | 低鈉症狀改善＋大量利尿＋矯正風險 | 先取回較早採樣與既有送驗回報；原輸液持續與早期暫緩有不同的預寫趨勢。停高張液不會將已回報的血鈉倒退，也不保證立即控制。過快分支可接受經確認的 DDAVP 或 D5W 方向；較早暫緩、未達該風險條件的分支不強制使用這兩個藥。沒有自行估算劑量或幾分鐘內判定 ODS。 |

本案的「已安排」包括玩家在模擬中送出的評估／照護任務；用藥另分目前狀態、僅提出評估與實際模擬執行。專科計畫確認是預寫團隊回報，不是聯絡真實醫療人員。續用同一藥不生成第二份重複處方，也沒有劑量累積模型。

## 評量與復盤

送出後先呈現病程，理由留在復盤。每輪依必要安全任務、目前條件與衝突醫囑判斷，不做固定選項位置比對。未完成的初步核對可在後輪補救，原本缺口紀錄不會改成答對。完成結局看目前風險與承接是否仍有缺口，與曾經失誤分開；完成也不代表病人痊癒。

復盤逐輪列出送出前已知資訊、模擬執行、僅評估、後續回報、缺口與一組可接受的參考方向；另列全部藥品／處置的用途、限制、各階段來源與適用範圍。下載復盤包含上述醫囑紀錄；逐階段「同意處置／不同意處置」GitHub 回饋入口保留。參考組合不是唯一臨床處方，合理替代方案仍須醫師審閱。

## 來源與實作範圍

沿用公開 [原版範本 game.js](https://github.com/7harming/ilove-oncall-template/blob/main/game/game.js) 的病房、床邊與交班流程；公開範本本身是選項式床邊處置。醫囑工作台是本版新增，沒有使用原作者未公開的專業版引擎、病例或素材。原作者出處、Required Notice 與分項授權保留。

本次核對主要來源：

- [FDA gabapentinoid／opioid 呼吸風險](https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-gabapentin-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication)：支持合併暴露的呼吸風險與監測；不能單憑嗜睡確診藥物原因。
- [NICE NG148](https://www.nice.org.uk/guidance/ng148/chapter/Recommendations)、[NG180](https://www.nice.org.uk/guidance/ng180/chapter/recommendations)：用藥與 AKI、個別化術後止痛。並非所有藥在所有腎功能狀態都適用同一處理。
- [NICE NG236](https://www.nice.org.uk/guidance/ng236/chapter/Recommendations)、[NG128](https://www.nice.org.uk/guidance/NG128/chapter/recommendations)、[ESO／ESSD 吞嚥指引](https://pmc.ncbi.nlm.nih.gov/articles/PMC8564153/)：口服安全、必要藥物路徑與水分追蹤。
- [FDA levetiracetam 注射劑標示](https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/202543s024lbl.pdf)：口服暫不可行時的替代路徑與腎功能考量；未提供實際劑量換算。
- [Society for Endocrinology 2022](https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf)：血鈉時間軸、尿量、過快矯正風險及專家個別調整；不是每案固定給 DDAVP 加 D5W。

各來源在 `game/compound-cases.js` 的 references／scope 中附於每階段。部分文件直接存取受限，以官方搜尋索引核對相關段落，仍需醫師閱讀完整原文。病例、時點、監測回報及條件後果皆為原創教學情境，沒有宣稱臨床因果發生率。

## 維護與驗證

- `game/compound-cases.js`：三案背景、五階段參考與主要來源。
- `game/order-engine.js`：純函式狀態轉換；區分用藥目前狀態、評估申請、確認及執行。條件影響預寫事件，並非藥動學／生理模型。
- `game/order-ui.js`：醫囑列、搜尋、清單、逐輪復盤與匯出。
- `tests/check-orders.mjs`：合理路徑、替代方案、未完成與補救、未給藥不當作給藥、既有資料不消失、無條件強制用藥的反例、錯誤資料拒絕，以及 3,750 次混合狀態轉換。這不等於窮舉所有組合，也不是臨床驗證。

本版已完成三案的瀏覽器五輪操作與復盤抽查、草稿／支援提示、搜尋、手機橫向 812×375 與程式錯誤檢查。醫師逐案審閱、其他醫院流程與正式難度校準尚未完成；「仍待審閱」標記保留。
