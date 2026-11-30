# 神經外科模擬器 · R2 夜班

以《我熱愛值班》範本製作 · [drcharming.net](https://drcharming.net/)

基於 [7harming/ilove-oncall-template](https://github.com/7harming/ilove-oncall-template) 的非商業改作。保留原生 Three.js 病房、角色與走動系統，重新設計台灣神外 R2 的夜班內容。

## 線上試玩

GitHub Pages 發布位置：[神經外科模擬器](https://twinkylee55688.github.io/neuro-night/)。所有遊戲檔案均放在儲存庫的 `neuro-night/` 子目錄；保留原作者標示與授權。

## 開始

Node.js 18+，不需安裝套件：

```sh
npm start
# http://127.0.0.1:8790/
npm test
npm run build
```

- 教學夜班：床邊閱讀不計時；每個決定仍會推進模擬時間。
- 神外不平靜：每晚六至八床與日常電話，精力消耗加倍；床邊時鐘持續前進。
- 先練一床：挑選一個案例，完成後直接進入回顧。
- 逐題復盤：結束及團隊接手時，對照每次選擇、建議答案、全部其他選項理由、來源與適用範圍；重練前的作答也會保留。結束畫面可下載完整 Markdown 復盤。
- WASD／方向鍵走動、Shift 跑步、E 互動、M 全景、P 暫停。
- 右側待辦可「前往床邊」，左下可快捷吃飯、休息、上廁所。快捷移動花費 2 分鐘模擬時間。
- 無待辦時「等下一通」跳到下一事件；這是遊戲快轉，不代表真實醫療時限。
- 床邊可以看交班基準、找資深醫師一次提示、抽血並等報告。每次決策後先讀回饋，再繼續。
- 角色統一為「醫師」，不提供性別或性別化外觀選項。手機橫向操作。音效預設關閉，可自行開啟。分頁切到背景會暫停。

## 六十個病例

頭部外傷惡化、開顱術後意識改變、aSAH／EVD 異常、脊椎術後新無力、術後疼痛評估、抽搐後意識未恢復。137 個決策節點，加上 7 種需回覆確認的日常電話。結局強調團隊處理與交接，不以一次選擇保證治療成功。

國考題只提供概念靈感；來源、核實範圍與限制詳見 [CLINICAL-SOURCES.md](CLINICAL-SOURCES.md)。所有人物、數值、時間與病程均為虛構。這是尚待神經外科醫師審閱的教學遊戲原型，不是醫囑、指引或正式能力評核。未包含藥物劑量、侵入性操作教學或真實診斷影像。

遊戲的延誤、疲勞與錯誤累計皆為敘事機制，不是生理模型。資深醫師提示不扣分；多次重大遺漏時由團隊接手並回顧，可從床邊重練。

## 內容與維護

- `game/public-cases.js`：案例、電話、來源與回饋。
- `game/review.js`：逐題解析與 Markdown 匯出，保留各次嘗試。
- `game/game.js`：3D 場景、夜班排程、狀態、單床演練、支援與結算。
- `game/game.css`、`index.html`：桌面與手機介面。
- `game/chatter.js`：同事對話。
- `tests/check-data.mjs`：原始結構、狀態、資產與一千晚排程檢查。
- `tests/check-neuro.mjs`：六十案完成路徑、137 節點、來源、支援與電話行為驗證。
- `tools/build.mjs`：將可玩的靜態檔案整理至 `dist/`。
- `docs/DESIGN.md`：設計與圖像來源紀錄。

沿用範本 case schema；新增欄位如下：

| 欄位 | 型別／用途 |
|---|---|
| baseline | string，交班時神經狀態 |
| support | string，資深醫師的推理提示 |
| examInspiration | string，已核實題號或明確標示為臨床延伸 |
| sources | Array<{title,url}>，回顧時可開啟的主要來源 |
| steps.*.rationale | string，本情境建議答案的理由 |
| steps.*.references | Array<{title,url,scope}>，逐題來源與適用範圍 |
| steps.*.options.*.why | string，每個其他選項在此情境下的問題 |
| steps.*.options.*.skill | assessment / escalation / handover，最佳選項的學習領域 |

案例原欄位：id/bed/nurse/name/who/short、call/again/phone/callWhy、intro/introLate/late、extra/states、steps、warn、fail、results、labs、card。steps 從 first 開始，選項含 id/text/grade/min/say/why，可有 state/next/outcome/draw；next=done 必須有 results 中的 outcome。無 arrest 節點，失敗改用 fail 的團隊回顧。

## 資料與授權

遊戲本身無追蹤、廣告、外部字型或第三方運行時；暱稱與班別只存於瀏覽器。開啟參考資料時會造訪該來源網站。若託管於 Sites，其登入與託管層依平台設定。

原作者 Required Notice、PolyForm Noncommercial 1.0.0、CC BY-NC-SA 4.0 與 three.js MIT 授權均保留，詳見 LICENSE.md。改寫文字以 CC BY-NC-SA 4.0 分享；程式保留非商業限制。正式教學或擴大分享前請由神經外科醫師逐床審閱。


## Clone、修改與再創作

歡迎任何人依 [LICENSE.md](LICENSE.md) 的分項授權，clone／fork、修改與非商業再發布。這是有非商業限制的原始碼公開專案；不提供不受限制的商業使用授權。

```sh
git clone --filter=blob:none --sparse https://github.com/TwinkyLee55688/twinkylee55688.github.io.git
cd twinkylee55688.github.io
git sparse-checkout set neuro-night
cd neuro-night
npm start
```

- 程式與程式產生的 SVG：PolyForm Noncommercial 1.0.0；文字：CC BY-NC-SA 4.0；three.js：原 MIT 授權。
- 保留原作者 Required Notice、授權與遊戲出處；標示你修改的內容，文字改作同授權分享。不要以原作者名義背書，也不要使用未獲授權的正式版素材。
- 本版修改包含六床神外病例、逐題復盤、單床演練、單一醫師角色、介面與顯示對比；並非原作者正式內容。
- 授權範圍只限 `neuro-night/`，不涵蓋儲存庫其他檔案。公開下載不代表開放直接寫入 main；建議在自己的 fork 修改。
- 醫療內容尚待神外醫師審閱；新增病例發布前也請安排醫師審閱。


## 待審閱回饋與彙整

畫面常駐「仍待審閱」狀態。逐題復盤可選「同意處置／不同意處置」，填入建議與依據後前往 GitHub 建立公開 Issue。需有 GitHub 帳號；玩家在 GitHub 按下建立才送出，遊戲不會自動代發或保存未送出的草稿。請勿附真實病人資料。這是質性回饋，不能將票數視為臨床驗證。

[查看全部神外審閱回饋](https://github.com/TwinkyLee55688/twinkylee55688.github.io/issues?q=is%3Aissue+%22%5B%E7%A5%9E%E5%A4%96%E5%AF%A9%E9%96%B1%5D%22)。以題目 ID 彙整，維護者依 Issue 清單核對來源、安排醫師審閱、記錄採納或保留理由，並連結修正 commit 後再關閉。審閱標記只在實際完成醫師審閱後調整。


本次擴題新增：抗凝相關腦出血、陰性 CT 後雷擊頭痛、VP shunt 感染、轉移性脊髓壓迫、外傷後無骨折但有神經異常、已知 CDI 住院漏藥與水鈉失衡。新增六案各三個決策節點，依國際來源編寫，非國考原題，均仍待醫師審閱。


## 60 案題庫與抽題規則（2026-11-30）

現有 60 個不同病例、137 個決策節點。新增包含頭傷、血管、設備、發作、脊椎、內分泌、術後全身併發症及照護目標。國際來源涵蓋英國、美國、加拿大、日本、歐洲及相關原始研究；各案有逐題依據與適用限制，未經醫師審閱或實測難度校準。

- 隨機抽題依「同一瀏覽器＋暱稱」記錄已實際進入床邊的病例，未遇過優先，一輪用完才重開；跨裝置、清除資料或更換暱稱不共用。
- 一輪尾端不足一晚床數時，只抽剩餘未遇病例；不為湊數重複。重開輪時優先避開最近八案。
- 單床可隨機抽未遇病例，也可搜尋並手選重練；手選是明確允許的重複。床邊重試不算新抽題。
- 使用 Fisher–Yates 洗牌；同一題順序固定，新題的建議答案位置最多連續相同兩次，屬限制式亂數。這不代表各種子序列機率相同。
- 病例床號是舞台配置；每晚動態分配不同實體床，交班與床邊一致。病房不代表真實收治層級。
- 日常電話、同事對話可重複，不計入 60 案。
- 有三案預先設定臨終死亡、一案持續嚴重功能障礙，會與其他病例一起抽取；不是隨機死亡機率，也不保證每晚必有。臨終案例已在交班交代團隊評估與既定照護目標，結局和選項正確性分開顯示。
- 進度只存於瀏覽器，不是登入驗證的身分系統；多分頁同時遊玩不保證互斥抽題。無法儲存時會提示，關閉後可能重複。

`npm test` 包含 `tests/check-sampling.mjs`：跨輪不重複、重新讀取進度、暱稱隔離、損壞資料與選項連續位置等檢查。
