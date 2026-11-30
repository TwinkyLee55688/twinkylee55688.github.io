import { renderOrderReview, orderReviewText } from './order-ui.js?v=20261201-orders';
// A debrief keeps the player's attempts separate from the scenario's teaching answer.
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = url => { try { const u = new URL(url); return u.protocol === 'https:' ? escapeHtml(u.href) : '#'; } catch { return '#'; } };
export function feedbackIssueUrl(c, stepId, vote, note = '') {
  const step = c.steps[stepId];
  if (!step || !['同意處置', '不同意處置'].includes(vote)) throw new Error('Invalid review feedback');
  const best = step.options.find(o => o.grade === 'best');
  const body = `## 神外模擬器｜待審閱回饋

- 題目 ID：${c.id}.${stepId}
- 案例：${c.short}
- 內容版本：20261201-orders
- 意見：${vote}

### 題目
${step.ask}

### 本情境建議答案
${best.text}

### 建議答案理由
${step.rationale}

### 使用者意見／替代方案／依據
${note.trim() || '未補充意見'}

### 題目來源
${(step.references || c.sources).map(r => `- ${r.title} ${r.url}`).join('\n')}

### 維護者審閱
- [ ] 核對情境與依據
- [ ] 醫師審閱
- [ ] 決定採納／保留及記錄理由
- [ ] 修改與驗證（如適用）

回饋僅供待審閱建議；同意票數不代表臨床驗證。`;
  const url = new URL('https://github.com/TwinkyLee55688/twinkylee55688.github.io/issues/new');
  url.searchParams.set('title', `[神外審閱][${vote}] ${c.id}.${stepId}`);
  url.searchParams.set('body', body);
  return url.href;
}
export function renderDecisionTrail(c, answers = []) {
  const esc = escapeHtml;
  if (!answers.length) return '';
  return `<section class="decision-trail"><h4>你走過的病程</h4><p>依作答順序記錄；分支後果是預先編寫的情境，不是臨床風險機率。</p><ol>${answers.map(a => `<li><small>第 ${esc(a.attempt || 1)} 次演練 · ${esc(c.steps[a.step]?.label || a.step)} · 模擬時間 ${Math.floor(a.at / 60) % 24}:${String(Math.floor(a.at % 60)).padStart(2,'0')}</small><b>${esc(a.text)}</b>${a.consequence ? `<p>${esc(a.consequence)}</p>` : ''}</li>`).join('')}</ol></section>`;
}
export function renderCaseReview(c, answers = []) {
  const esc = escapeHtml;
  const caseAnswers = answers.filter(a => a.caseId === c.id);
  return `<section class="review-case"><h3>${esc(c.bed)} · ${esc(c.short)}</h3><p class="review-context">${c.unfavorable ? '此情境包含不良結局；請分開看待決策品質與疾病結果。<br>' : ''}${esc(c.who)}<br>${esc(c.baseline)}</p>${renderDecisionTrail(c, caseAnswers)}${c.compound ? renderOrderReview(c,caseAnswers) : ''}${Object.entries(c.steps).map(([id, step], index) => {
    const picked = caseAnswers.filter(a => a.step === id);
    const best = step.options.find(o => o.grade === 'best');
    const refs = step.references || c.sources || [];
    return `<details class="review-question"><summary><span>${index + 1}. ${esc(step.ask)}</span><em>${picked.length ? picked[0].grade === 'best' ? '首次掌握' : '值得再練' : c.branching ? '未走此分支' : '未作答'}</em></summary>
      <div class="review-answer"><p><b>你的選擇</b><br>${picked.length ? picked.map((a, i) => `${i + 1}. ${esc(a.text)}${a.grade === 'best' ? ' ✓' : ''}`).join('<br>') : c.branching ? '這次沒有走到這個分支；以下供比較學習。' : '這次尚未作答。'}</p>
      <div class="review-best"><b>本情境建議答案</b><p>${esc(best.text)}</p><p>${esc(step.rationale || best.why || best.say)}</p></div>
      <h4>其他選項為什麼不合適？</h4>${step.options.filter(o => o.grade !== 'best').map(o => `<div class="review-alternative"><b>${esc(o.text)}</b><p>${esc(o.why)}</p></div>`).join('')}
      <div class="review-sources"><b>依據與適用範圍</b>${refs.map(ref => `<p><a href="${safeUrl(ref.url)}" target="_blank" rel="noopener">${esc(ref.title)}</a>${ref.scope ? `<br>${esc(ref.scope)}` : ''}</p>`).join('')}<small>以上是此虛構情境的教學推理；院內流程、病人差異及醫師判斷仍須個別考量。</small></div>
      <form class="review-feedback" data-case="${esc(c.id)}" data-step="${esc(id)}">
        <fieldset><legend>你同意本情境的建議處置嗎？</legend><label><input type="radio" name="vote" value="同意處置" required> 同意處置</label><label><input type="radio" name="vote" value="不同意處置" required> 不同意處置</label></fieldset>
        <label>回饋建議（可補充替代方案與依據）<textarea name="note" rows="3" maxlength="1500" placeholder="請勿填入真實病人資料、姓名或病歷號。"></textarea></label>
        <p>將在 GitHub 開啟預填的公開 Issue；需登入並按下建立，才算送出。未送出前不會保存回饋。同意票數不代表醫師審閱通過。</p>
        <button class="btn" type="submit">前往 GitHub 送出回饋</button><span class="feedback-status" role="status"></span>
      </form></div></details>`;
  }).join('')}</section>`;
}
export function reviewText(cases, answers) {
  return ['# 神經外科模擬器｜逐題復盤','虛構教學原型，尚待神外醫師審閱。\n', ...cases.map(c => `## ${c.bed} ${c.short}\n${c.baseline}\n${c.compound ? orderReviewText(c,answers) : ''}\n\n## 實際病程路徑\n${answers.filter(a => a.caseId === c.id).map(a => `- 第 ${a.attempt || 1} 次：${a.text}\n  ${a.consequence || ''}`).join('\n')}\n\n` + Object.entries(c.steps).map(([id, s], i) => {
    const picks = answers.filter(a => a.caseId === c.id && a.step === id), best = s.options.find(o => o.grade === 'best');
    return `### ${i + 1}. ${s.ask}\n\n你的選擇：${picks.map(p => p.text).join(' → ') || (c.branching ? '未走此分支（供比較學習）' : '未作答')}\n\n建議答案：${best.text}\n\n理由：${s.rationale || best.say}\n\n其他選項：\n${s.options.filter(o => o.grade !== 'best').map(o => `- ${o.text}\n  ${o.why}`).join('\n')}\n\n依據：\n${(s.references || c.sources).map(r => `- [${r.title}](${r.url})${r.scope ? `：${r.scope}` : ''}`).join('\n')}\n`;
  }).join('\n')), '\n以《我熱愛值班》範本製作 · https://drcharming.net/\n文字依 CC BY-NC-SA 4.0 分享。'].join('\n\n');
}
