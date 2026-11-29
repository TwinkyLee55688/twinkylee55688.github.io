// A debrief keeps the player's attempts separate from the scenario's teaching answer.
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = url => { try { const u = new URL(url); return u.protocol === 'https:' ? escapeHtml(u.href) : '#'; } catch { return '#'; } };
export function renderCaseReview(c, answers = []) {
  const esc = escapeHtml;
  const caseAnswers = answers.filter(a => a.caseId === c.id);
  return `<section class="review-case"><h3>${esc(c.bed)} · ${esc(c.short)}</h3><p class="review-context">${esc(c.who)}<br>${esc(c.baseline)}</p>${Object.entries(c.steps).map(([id, step], index) => {
    const picked = caseAnswers.filter(a => a.step === id);
    const best = step.options.find(o => o.grade === 'best');
    const refs = step.references || c.sources || [];
    return `<details class="review-question"><summary><span>${index + 1}. ${esc(step.ask)}</span><em>${picked.length ? picked[0].grade === 'best' ? '首次掌握' : '值得再練' : '未作答'}</em></summary>
      <div class="review-answer"><p><b>你的選擇</b><br>${picked.length ? picked.map((a, i) => `${i + 1}. ${esc(a.text)}${a.grade === 'best' ? ' ✓' : ''}`).join('<br>') : '這次尚未作答。'}</p>
      <div class="review-best"><b>本情境建議答案</b><p>${esc(best.text)}</p><p>${esc(step.rationale || best.why || best.say)}</p></div>
      <h4>其他選項為什麼不合適？</h4>${step.options.filter(o => o.grade !== 'best').map(o => `<div class="review-alternative"><b>${esc(o.text)}</b><p>${esc(o.why)}</p></div>`).join('')}
      <div class="review-sources"><b>依據與適用範圍</b>${refs.map(ref => `<p><a href="${safeUrl(ref.url)}" target="_blank" rel="noopener">${esc(ref.title)}</a>${ref.scope ? `<br>${esc(ref.scope)}` : ''}</p>`).join('')}<small>以上是此虛構情境的教學推理；院內流程、病人差異及醫師判斷仍須個別考量。</small></div></div></details>`;
  }).join('')}</section>`;
}
export function reviewText(cases, answers) {
  return ['# 神經外科模擬器｜逐題復盤','虛構教學原型，尚待神外醫師審閱。\n', ...cases.map(c => `## ${c.bed} ${c.short}\n${c.baseline}\n\n` + Object.entries(c.steps).map(([id, s], i) => {
    const picks = answers.filter(a => a.caseId === c.id && a.step === id), best = s.options.find(o => o.grade === 'best');
    return `### ${i + 1}. ${s.ask}\n\n你的選擇：${picks.map(p => p.text).join(' → ') || '未作答'}\n\n建議答案：${best.text}\n\n理由：${s.rationale || best.say}\n\n其他選項：\n${s.options.filter(o => o.grade !== 'best').map(o => `- ${o.text}\n  ${o.why}`).join('\n')}\n\n依據：\n${(s.references || c.sources).map(r => `- [${r.title}](${r.url})${r.scope ? `：${r.scope}` : ''}`).join('\n')}\n`;
  }).join('\n')), '\n以《我熱愛值班》範本製作 · https://drcharming.net/\n文字依 CC BY-NC-SA 4.0 分享。'].join('\n\n');
}
