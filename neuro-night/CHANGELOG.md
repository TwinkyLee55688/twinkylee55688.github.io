# 開發時間軸與來源紀錄

更新日期：2026-12-01（Asia/Taipei，UTC+08:00）。

時間以 Git 提交紀錄為準，代表版本保存時間，不代表每項工作的開始時間。首版前需求依本次對話順序整理，無可靠時間戳的步驟不另編時間。此紀錄只涵蓋 `neuro-night/`；臨床內容仍待神經外科醫師審閱。

## 首次發布前：從範本改作神外 R2 夜班

依序確認「台灣神外 R2 日常情境」→ 增加趣味但保留專業 → 玩家統一稱「醫師」、移除性別選角 → 結束後逐題復盤、解釋全部選項並附依據 → 授權發布 GitHub Pages。

保留原範本的 Three.js 病房、走動、電話與生活需求，改寫角色語氣、交班、床邊推理、尋求資深醫師支援及晨會回顧。畫面使用深藍／薄荷色與既有程序生成場景、向量佔位角色，沒有使用真實病人資料、診斷影像或原作者未公開素材。

來源：原始 [7harming/ilove-oncall-template](https://github.com/7harming/ilove-oncall-template)、[drcharming.net](https://drcharming.net/)、本專案 [LICENSE.md](LICENSE.md)。國考靈感與臨床來源見下列首版及完整 [CLINICAL-SOURCES.md](CLINICAL-SOURCES.md)。

## 2026-11-30：公開版本與逐次補充

| 台灣時間 | 版本／新增內容 | 來源與追溯 |
|---|---|---|
| 01:28:17 | 首次公開。6 病例、23 決策點；教學／高壓夜班、單床演練、單一醫師角色、資深支援、逐題解析、復盤下載與來源。 | [0d51b66](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/0d51b66)；首版來源見下節。 |
| 01:39:03 | 依使用者截圖修正復盤淺底卡片的文字與連結對比。 | [f15906a](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/f15906a)；依據為畫面可讀性問題，未新增臨床主張。 |
| 01:40:08 | 更新樣式版本，避免瀏覽器沿用修補前的快取。 | [16d679a](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/16d679a)。 |
| 01:50:41 | 補明 clone／fork、修改與非商業再創作方式、授權範圍及原作者標示。 | [2277a38](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/2277a38)；保留原 LICENSE、Required Notice、PolyForm Noncommercial、CC BY-NC-SA、three.js MIT。 |
| 01:58:45 | 常駐「仍待審閱」；復盤加入「同意處置／不同意處置」及建議、依據，帶往預填 GitHub Issue。 | [1472f70](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/1472f70)；回饋需使用者在 GitHub 實際送出，不自動代發，也不以票數視為醫療驗證。 |
| 01:59:59 | 更新回饋模組版本，避免快取造成入口不一致。 | [fc336a8](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/fc336a8)。 |
| 23:08:57 | 由 6 案擴到 12 案、41 決策點。新增抗凝相關腦出血、陰性 CT 後雷擊頭痛、shunt 感染、轉移性脊髓壓迫、CT 無骨折但神經異常、已知 CDI 漏藥。 | [193e518](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/193e518)；新增來源見「12 案階段」。 |
| 23:09:32 | 新病例床號與日常電話分離；抗凝題補充正常 INR 不能充分排除 DOAC 影響的來源與適用限制。 | [422f021](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/422f021)；[Thrombosis Canada DOAC 檢驗指引](https://thrombosiscanada.ca/hcp/practice/clinical_guides?guideID=USEANDINTERPRETATIONOFLABORATO&language=en-ca)。 |
| 23:28:44 | 由 12 案擴到 60 案、137 決策點；新增 48 個不同情境。同瀏覽器＋暱稱保存已遇病例、整輪未遇優先、輪尾不重複湊床；Fisher–Yates 洗牌與建議答案位置限制；每晚動態分配實體床。加入 3 個既定照護目標的臨終死亡情境及 1 個持續障礙情境，結局與作答品質分開。 | [c21a727](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/c21a727)；逐案 ID `b13`–`b60` 對應來源見 [來源清單](CLINICAL-SOURCES.md)。不是以隨機機率決定死亡。 |
| 23:57:00 | 由 60 案擴到 120 案、317 決策節點。新增 60 案（`b61`–`b120`）有初步處置、後續計畫或補救分支，選擇提交後推進病程；結局可為完成接續、補救後追蹤、仍有缺口或不良病程。加入病例類型篩選、實際決策時間軸與匯出；未走分支標示；修正跨題相同選項 ID 被誤鎖。 | [833a9dd](https://github.com/TwinkyLee55688/twinkylee55688.github.io/commit/833a9dd)；新增來源見「120 案階段」，逐題參考資料與 `scope` 保存在 `game/public-cases.js`。 |

### 首版：國考靈感與六床主要依據

- 國考：考選部 [98 年第一次醫學（一）第 5 題](https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?c=103&code=098020&q=1&s=c011&t=Q)，頭傷與清明期概念；[114 年第一次醫學（五）第 1、2 題](https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?c=302&code=114020&q=1&s=0105&t=Q)，脊髓損傷／神經性休克背景及外傷處置優先。僅核實題幹／題號，沒有宣稱已核對官方答案，也未把所有病例說成國考原題。
- 頭傷、神經觀察：[NICE NG232](https://www.nice.org.uk/guidance/ng232/chapter/recommendations)。住院惡化與團隊回應：[NICE CG50](https://www.nice.org.uk/guidance/cg50/chapter/recommendations)。NG232 的頭傷建議不能直接當作開顱術後指引。
- aSAH／EVD：[AHA/ASA 2023 aSAH](https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know)、[NHS GGC EVD 文件](https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf)。
- 脊椎術後新無力：[Belgian Society of Neurosurgery 2024 共識](https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/)。個別化疼痛計畫：[NICE NG180](https://www.nice.org.uk/guidance/ng180/chapter/recommendations)。
- 反覆／持續發作：[NICE NG217 第 7 章](https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures)、[持續 EEG 資訊 MIB279](https://www.nice.org.uk/advice/mib279/chapter/The-technology)。結構化溝通與交班：[AHRQ TeamSTEPPS](https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html)。

### 12 案階段：新增來源

[Canadian Stroke Best Practices 腦出血緊急處理](https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage)、[NICE NG228 SAH 診斷](https://www.nice.org.uk/guidance/ng228/chapter/Recommendations)、[IDSA 2017 設備相關腦室炎／腦膜炎](https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/)、[NICE NG234 轉移性脊髓壓迫](https://www.nice.org.uk/guidance/ng234/chapter/Recommendations)、[NICE NG41 脊髓損傷](https://www.nice.org.uk/guidance/ng41/chapter/recommendations)、[Society for Endocrinology 2018 已知 CDI 住院照護](https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/)。CDI 情境改為既有診斷的患者，以符合文件範圍。

### 60 案階段：國際來源與主題擴大

延續前述資料，另納入 [NICE NG128 中風](https://www.nice.org.uk/guidance/ng128/chapter/recommendations)、[NG127 神經症狀轉介](https://www.nice.org.uk/guidance/ng127/chapter/Recommendations-for-adults-aged-over-16)、[IDSA 2015 脊椎感染](https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/)、[日本 iNPH 第三版指引](https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/)、[ESO 2022 未破裂動脈瘤](https://academic.oup.com/esj/article/7/3/LXXXI/8273738)、[Society for Endocrinology 2022 低血鈉急症](https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf) 等。涵蓋英國、美國、加拿大、日本、歐洲來源；完整 48 案對照保存在來源清單，而不是僅以國家或機構名作背書。

### 120 案階段：分支情境與新增專題來源

在原有來源上，擴大術後／設備、血管、感染、代謝、呼吸與照護目標取捨，新增專題包括：

- 慢性硬膜下血腫與抗凝：[2024 多專科照護建議](https://doi.org/10.1080/02688697.2024.2413445)。
- 可調式 shunt 與 MRI：[FDA CSF shunt 風險資訊](https://www.fda.gov/medical-devices/cerebral-spinal-fluid-csf-shunt-systems/risks-csf-shunts)。
- 腰穿後頭痛出現新警訊：[2023 國際共識](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808365)。
- 腦膿瘍：[ESCMID 指引 PDF](https://neuroinfectiecentrumamsterdam.nl/files/downloads/32777/ESCMID%20richtlijn%20diagnostiek%20en%20behandeling%20hersenabcessen.pdf)。
- LP 與抗栓用藥：[ABN 2026 文件](https://pn.bmj.com/content/practneurol/early/2026/08/25/pn-2026-005351.full.pdf)。
- 腰椎引流：[SNACC EVD／LD 指引](https://www.snacc.org/wp-content/uploads/2018/03/SNACC_EVD_Guidelines.pdf)、[AANN 腰椎引流照護摘要](https://aann.org/uploads/Quick_Guide_Lumbar_Drain_Final.pdf)。
- 其他專題引用 NICE 的血栓預防、腦瘤、感染、AKI 及共同決策文件；每案實際引用及適用範圍，見 [CLINICAL-SOURCES.md](CLINICAL-SOURCES.md) 的 `b61`–`b120` 對照與資料檔 `references`／`scope`，此處非完整文獻目錄。

以上記錄的是開發時採用的來源。此次整理時間軸未重新逐篇臨床審閱，也不表示來源涵蓋整段虛構病程的因果或發生率；部分原頁先前僅能透過官方搜尋索引查閱，限制已記在來源清單。

## 使用者／R2 回饋與處理狀態

下列來自本次對話，由使用者轉述；不是 GitHub 上的 Issue，也不等於正式醫療審閱。

| 回饋 | 已做的回應 | 仍待確認 |
|---|---|---|
| 題目太少、懷疑只有 6 題 | 6 → 12 → 60 → 120 個不同病例；決策節點 23 → 41 → 137 → 317。 | 病例品質與臨床代表性仍需逐案審閱。 |
| 容易連續遇到一樣的病例／答案位置 | 保存遇過進度、整輪未遇優先、輪尾不湊重複、限制建議答案位置連續次數。 | 只限同瀏覽器＋暱稱；跨裝置及同時多分頁不保證不重複。日常電話不納入病例去重。 |
| 選錯後應繼續故事，不一定好結局 | 新增 60 個分支病例及實際病程復盤；保留補救與風險未解除結局。 | 舊 60 案仍屬基礎演練；未建立真實生理／機率模型。 |
| 太簡單，難度如何評斷 | 擴充資訊整合、後續追蹤、交班與補救取捨。 | 尚未有 R2 實測答對率、鑑別度或正式難度校準，不能宣稱已達專科考試難度。 |
| 復盤需有解答、替代選項理由與依據 | 全部節點保留 rationale、各選項 why、references 與 scope，可匯出。 | 全部仍待神外醫師確認是否存在多個合理答案。 |

## 驗證紀錄與界線

首版完成 6 案／23 個建議路徑節點的瀏覽器操作、錯誤後團隊接手／重試、電話到床邊、來源復盤及桌面／手機橫向檢查。60 案版本檢查跨輪持久化、暱稱隔離、損壞儲存處理與 10,000 次選項位置檢查。120 案版本通過資料／資產檢查、排程、不重複抽題、所有分支可達／無循環／結局完整檢查與建置；新 60 案共 540 條選擇路徑做資料層檢查。

120 案版本瀏覽器抽查慢性硬膜下血腫的初步選擇 → 補救 → 結案，以及低鈉的初步正確 → 後續失誤 → 風險未解除；確認實際病程復盤、812×375 橫向顯示、無觀察到的主控台錯誤，並確認線上 120 案與 60 個分支病例篩選。這不是 120 案全部逐條人工遊玩，也不是臨床有效性驗證。317 是全題庫節點數；一次路徑不會走完所有分支。

## 2026-12-01 00:05：GitHub 回饋盤點

檢查儲存庫：[TwinkyLee55688/twinkylee55688.github.io](https://github.com/TwinkyLee55688/twinkylee55688.github.io)。時間：2026-12-01 00:05:10，台灣時間。

- GitHub 連接工具搜尋 Issues／PR：皆未找到。
- 再以 GitHub REST API 交叉核對：全部狀態 Issues（含已關閉）0、全部狀態 PR 0、Issue／PR 一般留言 0、commit 留言 0；查詢結果無下一頁。
- Discussions 未啟用。
- 結論：截至此次檢查，沒有已送到此儲存庫的 GitHub 回饋。此結論不涵蓋私人訊息、未送出的遊戲回饋草稿或其他儲存庫。

可再次查閱 [Issues](https://github.com/TwinkyLee55688/twinkylee55688.github.io/issues?q=is%3Aissue)、[PR](https://github.com/TwinkyLee55688/twinkylee55688.github.io/pulls?q=is%3Apr)、[commit 留言 API](https://api.github.com/repos/TwinkyLee55688/twinkylee55688.github.io/comments)。REST 核對使用 `/issues?state=all`、`/pulls?state=all`、`/issues/comments`、`/comments`，不只搜尋「神外審閱」標籤或標題，以免漏掉未依格式填寫的回饋。

此次補建時間軸、來源索引與回饋盤點，並更正 README 混用 60 案與 120 案統計的文字；未修改遊戲玩法或醫療判斷。


## 2026-12-01：病程一致性檢查與複合病例研究

依使用者要求檢查病程邏輯，修正 60 案後續錯誤選擇共用延誤路徑結局、108 案模板監測數字、b61 標題、b85 跨日語意、結案提示、未走分支匯出與行動版 CPR 舊提示。新增 540 條分支路徑回歸檢查；檢查通過不等於臨床審閱通過。

研究 A＋B 與處置 C 的交互影響，新增 FDA 用藥警示、NICE NG236 吞嚥／給藥路徑及 NG128 水分、AHA/ASA ICH／aSAH 與內分泌低鈉等主要來源的適用範圍。詳見 [完整研究、發現與設計](docs/COMPLEX-CASES.md)。複合狀態系統尚未實作；建議先做三個經審閱的完整病例，再擴充。


## 2026-12-01：完成三組複合病例與醫囑工作台

依使用者要求，保留原 120 案另新增三個五輪進階病例，共 123 案、332 階段。參考公開原版的病房／床邊流程，新增可搜尋藥名與處置、使用／續用／暫緩／評估、送出前清單、跨輪狀態、補救、逐輪復盤與匯出。評估不等於實際給藥，先前紀錄不會消失；接受條件下不同安全方向。三案可在單床篩選選取，也參與整輪未遇抽題。

來源與限制、驗證範圍見 [三案實作紀錄](docs/ORDER-CASES.md)。新增 check-orders.mjs：3,750 次混合轉換及針對替代路徑、風險、補救與資料保留的檢查；瀏覽器完成三案五輪、復盤與手機橫向抽查。仍待神外醫師審閱，不代表臨床模型或正式 CPOE。


## 2026-12-01：被動來源指紋

依使用者要求，HTML 與 CSS 分別加入不顯示於畫面的來源註解，另保存 9 檔 SHA-256 對照與原作者／改作來源；建置會核對並保留這些檔案。沒有追蹤、回報或防盜執行邏輯，不新增授權條件，也不將指紋說成侵權認證。用途與證據限制見 [來源指紋說明](docs/PROVENANCE.md)。
