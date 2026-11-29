# 授權 License

Copyright © 2026 drcharming.net　Dr. Charming

Required Notice: Copyright © 2026 drcharming.net Dr. Charming. 以《我熱愛值班》範本製作 — https://drcharming.net/

這個範本只開放**程式碼**和**文字**。兩者都**不得商業使用**，使用時都要**標示出處**。著作權人保留本授權沒有明示給你的一切權利，包括商業使用。

| 部分 | 包含 | 授權 |
|---|---|---|
| 程式碼 | `index.html`、`game/game.js`、`game/game.css`、`tools/`、`tests/`，以及 `tools/make-placeholders.mjs` 畫出來的佔位立繪（`assets/game/char/*.svg`） | [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) |
| 文字 | `game/public-cases.js` 的兩床範例病人和小事電話；`game/chatter.js` 的台詞；遊戲畫面上的其他文字 | [創用 CC 姓名標示-非商業性-相同方式分享 4.0 國際（CC BY-NC-SA 4.0）](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant) |
| 第三方 | `game/vendor/three/`（three.js） | MIT，見 `game/vendor/three/LICENSE` |

授權條款以上面連結的正式全文為準，這份說明只是摘要。

## 不在授權範圍內

- 《我熱愛值班》正式版的角色立繪、其他病例、值班引擎和專業醫師版。這些都沒有放在範本裡，也不授權任何人使用。
- 「我熱愛值班」這個名稱。你改出來的遊戲公開時，請取你自己的名字（改 `game/game.js` 的 `GAME` 和 `index.html` 的標題），只在出處那一行提到《我熱愛值班》。

## 可以

- 個人、學校、教學醫院、學會、社團、非營利組織、政府和公共衛生機構，在非商業的範圍內使用。
- 改程式、寫自己的病床、畫自己的角色、翻譯成其他語言。
- 免費公開你改好的版本。

## 不可以

- 任何商業使用：收費遊玩、放進付費課程或付費 App、放廣告或業配、拿來接案，或當成商業產品、商業服務的一部分。本範本不提供商業授權。
- 拿掉出處，或讓人以為是你從零做的。
- 用「我熱愛值班」當你的遊戲名稱。

## 出處怎麼標

保留遊戲裡這一行，不要刪掉或藏起來：

> 以《我熱愛值班》範本製作 · drcharming.net

它在開始畫面、結算畫面和分享圖卡上，來源是 `game/game.js` 的 `CREDIT` 和 `index.html` 的兩個 `<p class="credit">`。你可以在旁邊加上自己的名字。專案說明（README 或網站介紹）裡也請寫一次。

在遊戲以外用到範本裡的文字（例如把範例病人的劇情放進簡報、文章或衛教單張），要寫明用了哪一段、出處和授權，例如：

> 低血糖範例劇情取自《我熱愛值班》範本（drcharming.net），CC BY-NC-SA 4.0

CC BY-NC-SA 4.0 要求依授權人要求的合理方式標示姓名，上面就是我們要求的方式；PolyForm Noncommercial 要求轉發程式時附上授權條款（或它的網址）和上面的 Required Notice。

## 相同方式分享

改過的文字要用 CC BY-NC-SA 4.0 分享；改過的程式碼，轉發時附上 PolyForm Noncommercial 1.0.0 和 Required Notice。

## 醫療內容

範本裡的病例是寫給一般民眾的衛教劇情，不是臨床指引，也不能取代就醫。使用者自行新增或修改的醫療內容由修改者負責，上線前請醫師審閱。


## 神經外科模擬器改作補充（2026-11-30）

以上為原範本授權說明，原作者著作權與 Required Notice 均保留。本版由 TwinkyLee55688 改作；非原作者正式版，也不表示原作者對本版醫療內容背書。

本版新增或修改的程式（包含 `game/review.js`、建置工具與測試）及程式產生的 SVG 角色，採 PolyForm Noncommercial License 1.0.0；新增或修改的病例、對話、解析、介面文案與專案說明文字採 CC BY-NC-SA 4.0。原範本各部分與 third-party three.js 保持各自原授權，未將第三方素材改授權。PolyForm 正式條文：[https://polyformproject.org/licenses/noncommercial/1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0)；CC 正式條文：[https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.zh-hant](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.zh-hant)。

任何人皆可依上述各項授權 clone、fork、修改、翻譯、增加案例及非商業再發布。請保留授權連結、著作權聲明與 Required Notice，在遊戲開始、結算及分享圖卡保留原作者出處，在專案說明標示改作來源與修改內容；改作文字須以 CC BY-NC-SA 4.0 分享，且不得暗示原作者背書。不要加入限制他人行使 CC 已授權權利的額外條款或技術措施。

這些授權只適用於本儲存庫 `neuro-night/` 內的遊戲專案，不授權同一儲存庫其他內容，也不包含原作者未公開的正式版角色或內容。參考資料連結不代表取得文獻全文、圖片或其他第三方素材的再散布授權；若加入這類素材，需另確認授權。

醫療內容審閱狀態：尚待神經外科醫師審閱；本版仍為教學原型。此狀態不新增或改變上列著作權授權條件。後續改作者請依原作者要求，在發布新增醫療內容前安排醫師審閱。
