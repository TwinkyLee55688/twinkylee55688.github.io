const pages = [
  { id: "dashboard", label: "Dashboard", status: "Structure ready", progress: 58 },
  { id: "profile", label: "Profile", status: "Content pending", progress: 18 },
  { id: "stories", label: "Story Bank", status: "Content pending", progress: 8 },
  { id: "qa", label: "Q&A Library", status: "Structure ready", progress: 46 },
  { id: "sns", label: "SNS", status: "Content pending", progress: 14 },
  { id: "targets", label: "Targets", status: "Structure ready", progress: 36 },
  { id: "sessions", label: "Sessions", status: "Structure ready", progress: 41 }
];

const editableContent = {
  profile: { file: "content/profile.txt", label: "Profile source notes" },
  stories: [
    { file: "content/color-auto-tune.txt", label: "ColorAutoTune — original notes" },
    { file: "content/aiseg-color.txt", label: "AISEG color application — original notes" },
    { file: "content/cross-functional-notes.txt", label: "Cross-functional & setback — working notes" }
  ],
  qa: { file: "content/qa.txt", label: "Q&A source notes" },
  sns: { file: "content/sns-notes.txt", label: "SNS source notes" },
  targets: { file: "content/targets.txt", label: "Target source notes" },
  sessions: { file: "content/sessions.txt", label: "Session source notes" }
};

const githubRepository = "https://github.com/TwinkyLee55688/twinkylee55688.github.io";

const questions = [
  "請介紹一下你自己。 / Tell me about yourself.",
  "請帶我快速看過你的履歷。 / Walk me through your resume.",
  "為什麼正在尋找新機會？ / Why are you looking for a new opportunity?",
  "為什麼想加入我們？ / Why do you want to join us?",
  "為什麼我們應該錄取你？ / Why should we hire you?",
  "分享一個最有成就感的專案。 / Tell me about a project you are proud of.",
  "分享一個你解決過的困難技術問題。 / Tell me about a difficult technical problem.",
  "分享一個失敗的專案或決策。 / Tell me about a failure.",
  "分享一個你從零建立的系統。 / Tell me about something you built from scratch.",
  "分享一個你大幅改善的流程。 / Tell me about a process you improved.",
  "分享一次與同事意見不同的經驗。 / Tell me about a disagreement.",
  "分享一次跨團隊合作的挑戰。 / Tell me about a cross-functional challenge.",
  "分享一次沒有職權卻發揮影響力的經驗。 / Tell me about leading without authority.",
  "分享一次收到困難回饋的經驗。 / Tell me about difficult feedback.",
  "分享一次犯錯及後續處理。 / Tell me about a mistake.",
  "你最大的優點是什麼？ / What is your biggest strength?",
  "你最大的弱點是什麼？ / What is your biggest weakness?",
  "你如何處理壓力與緊迫期限？ / How do you handle pressure?",
  "你希望五年後成為什麼樣的人？ / Where do you see yourself in five years?",
  "你有什麼問題想問我們？ / Do you have any questions for us?"
];

const pageHead = (title, subtitle) => `<header class="page-head ${title === "Project XY-Z" ? "" : "page-head--compact"}"><h1>${title}</h1><p>${subtitle}</p></header>`;
const rail = (status, next) => `<aside class="meta-rail"><strong>Workspace metadata</strong>Status: ${status}<br>Next: ${next}<br>Visibility: unlisted<br>Indexing: disabled</aside>`;

function dashboard() {
  const rows = pages.map((page, index) => `<a class="progress-row" href="#${page.id}"><span class="num">${String(index + 1).padStart(2, "0")}</span><span>${page.label}</span><span class="progress-track"><span class="progress-fill" style="width:${page.progress}%"></span></span><span class="state ${page.status.includes("ready") ? "ready" : ""}">${page.status}</span></a>`).join("");
  return `${pageHead("Project XY-Z", "Personal Knowledge Workspace")}
    <div class="dashboard-grid">
      <div><h2 class="section-title">Progress overview</h2><div class="progress-list">${rows}</div><div class="panel manifesto">// Consistency over intensity.<br>// Build once. Reuse everywhere.<br>&gt;_</div></div>
      <div class="side-stack">
        <a class="panel focus-link" href="#stories"><span class="section-title">Next focus</span><h2>Build the<br>Story Bank</h2><p>Capture and structure six reusable experiences before drafting twenty separate answers.</p><span class="action">Open Story Bank →</span></a>
        <section class="panel"><h2 class="section-title">Recent notes</h2><ul class="note-list"><li><span>Workspace structure</span><time>Ready</time></li><li><span>Generic question set</span><time>Ready</time></li><li><span>SNS research notes</span><time>Draft</time></li><li><span>Anonymous profile</span><time>Pending</time></li></ul></section>
      </div>
    </div>`;
}

const contentPages = {
  profile: () => `${pageHead("Profile", "Anonymous professional profile")}
    <div class="content-layout"><article>
      <section class="content-section"><h2>Positioning</h2><p>具有約五年量產經驗的影像演算法工程師，擅長將依賴專家經驗的流程轉化成可驗證、可自動化、可規模化的演算法與工具。</p></section>
      <section class="content-section"><h2>Evidence to verify</h2><ul><li>Camera ISP、色彩演算法與影像品質最佳化</li><li>Tier-1 客戶量產導入經驗</li><li>自動化流程降低約 90% 調適時間</li><li>AI segmentation 應用與穩定性設計</li></ul><div class="callout">此頁只保留匿名能力摘要。姓名、電話、Email、學校及公司內部資訊不公開。</div></section>
    </article>${rail("Content pending", "Redact and verify resume facts")}</div>`,
  stories: () => `${pageHead("Story Bank", "Six reusable experience narratives")}
    <div class="content-layout"><article>${[
      ["01", "Largest impact", "ColorAutoTune：從人工調適轉換為最佳化工作流。"],
      ["02", "Hard technical problem", "AISEG：處理目標消失、遮擋與時間不穩定造成的畫面閃爍。"],
      ["03", "Failure and recovery", "單一最佳化策略無法涵蓋不同場景後的重構。"],
      ["04", "Cross-team collaboration", "演算法、調適、QA 與客戶需求之間的轉譯與驗證。"],
      ["05", "Leadership without authority", "主動建立工具並推動團隊日常採用。"],
      ["06", "Trade-off under deadline", "品質、時程、客戶需求與技術完整度之間的取捨。"]
    ].map(([n,t,d]) => `<section class="content-section"><span class="tag">${n}</span><h2>${t}</h2><p>${d}</p><p>STAR 細節：<span class="empty-line"></span></p></section>`).join("")}</article>${rail("Content pending", "Complete story 01")}</div>`,
  qa: () => `${pageHead("Q&A Library", "Twenty reusable bilingual questions")}
    <div class="content-layout"><article>
      <section class="qa-toolbar"><div><span class="tag">LIVE SOURCE</span><p>Answers are loaded directly from the shared Q&A notes.</p><p class="qa-legend"><span></span> Story Bank 已有可用故事；在題目行加入或移除 <code>[STORY]</code> 即可切換。</p></div><a class="edit-link" href="${githubRepository}/edit/main/content/qa.txt" target="_blank" rel="noreferrer">Edit on GitHub ↗</a></section>
      <div class="qa-accordion" id="qa-accordion" aria-live="polite"><p class="qa-loading">Loading Q&A notes…</p></div>
    </article>${rail("Draft 0", "Calibrate answers with six core stories")}</div>`,
  sns: () => `${pageHead("SNS", "Customized technical interview preparation")}
    <div class="content-layout"><article>
      <section class="content-section"><h2>Likely evaluation themes</h2><ul><li>問題定義與既有方法的限制</li><li>Baseline、ablation 與證明方法有效</li><li>Unseen data、泛化與快速適應</li><li>失敗案例、安全性與實際可行性</li><li>個人貢獻與團隊合作</li></ul></section>
      <section class="content-section"><h2>High-frequency prompts</h2><ol><li>你怎麼證明這個方法真的有效？</li><li>遇到訓練資料沒有看過的情境會怎麼辦？</li><li>如果資料很少，你會怎麼設計方案？</li><li>端到端模型與結構化方法如何取捨？</li><li>你做過最失敗的技術決策是什麼？</li></ol></section>
      <section class="content-section"><h2>Reference materials</h2><div class="material-list">
        <figure class="material-figure"><img src="assets/sns/academic-research-values.png" alt="SNS 對學術研究與研究所訓練價值的整理：強調思考、溝通、表達、實作、創造、分析、堅持與探索未知問題。" loading="lazy"><figcaption><strong>Academic research values</strong><span>研究訓練與可轉移能力的公開分享素材</span></figcaption></figure>
        <figure class="material-figure"><img src="assets/sns/life-principles.png" alt="SNS 的四點生活小訣竅：果斷決定、持續從事低成本且快樂的事，以及時間、健康、金錢和快樂回憶的複利觀念。" loading="lazy"><figcaption><strong>Life principles</strong><span>決策方式、長期習慣與生活價值觀素材</span></figcaption></figure>
      </div></section>
      <div class="callout">SNS 是內部代號。公開頁面不顯示人物姓名、社群網址或公司關係。</div>
    </article>${rail("Research draft", "Connect SNS prompts to real projects")}</div>`,
  targets: () => `${pageHead("Targets", "Company-specific preparation notes")}
    <div class="content-layout"><article><section class="content-section"><h2>Reusable template</h2><ol><li>Why this company?</li><li>Why this role?</li><li>Which problem can my experience solve?</li><li>What evidence supports the fit?</li><li>What should I ask the interviewer?</li></ol></section><section class="content-section"><h2>Target A</h2><p>Company alias: <span class="empty-line"></span></p><p>Role hypothesis: <span class="empty-line"></span></p></section></article>${rail("Structure ready", "Add the first job description")}</div>`,
  sessions: () => `${pageHead("Sessions", "Mock interview review log")}
    <div class="content-layout"><article><section class="content-section"><h2>Session template</h2><ul><li>Date / language / target role</li><li>Questions asked</li><li>Strong evidence used</li><li>Unclear or overlong answers</li><li>Follow-ups that caused difficulty</li><li>One improvement for the next session</li></ul></section><section class="content-section"><h2>No sessions recorded</h2><p>完成第一個核心故事後再開始模擬面試。</p></section></article>${rail("Structure ready", "Schedule mock session 01")}</div>`
};

function render() {
  const current = location.hash.slice(1) || "dashboard";
  const valid = pages.some(page => page.id === current) ? current : "dashboard";
  document.querySelector("#view").innerHTML = valid === "dashboard" ? dashboard() : contentPages[valid]();
  if (valid === "qa") hydrateQaContent();
  else if (editableContent[valid]) hydrateEditableContent(valid);
  document.querySelectorAll(".nav-link").forEach(link => link.toggleAttribute("aria-current", link.dataset.page === valid));
  document.title = `${pages.find(page => page.id === valid).label} · Project XY-Z`;
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#menu-button").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function parseQaNotes(text) {
  const starts = [...text.matchAll(/^\s*(\d{2})｜(.+)$/gm)];
  return starts.map((match, index) => {
    const bodyStart = match.index + match[0].length;
    const nextMatch = starts[index + 1];
    const bodyEnd = nextMatch ? nextMatch.index : text.length;
    const hasStory = /\s*\[STORY\]\s*$/i.test(match[2]);
    return {
      number: match[1],
      question: match[2].replace(/\s*\[STORY\]\s*$/i, "").trim(),
      hasStory,
      answer: text.slice(bodyStart, bodyEnd).trim()
    };
  });
}

async function hydrateQaContent() {
  const accordion = document.querySelector("#qa-accordion");
  if (!accordion) return;

  try {
    const response = await fetch(`content/qa.txt?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const entries = parseQaNotes(await response.text());
    if (!entries.length) throw new Error("No Q&A entries found");

    accordion.replaceChildren(...entries.map(entry => {
      const item = document.createElement("details");
      item.className = "qa-item";
      if (entry.hasStory) item.classList.add("qa-item--story");

      const summary = document.createElement("summary");
      summary.innerHTML = `<span class="qa-number">${entry.number}</span><span class="qa-question"></span>${entry.hasStory ? '<span class="qa-story-badge">有故事</span>' : ''}<span class="qa-toggle" aria-hidden="true"></span>`;
      summary.querySelector(".qa-question").textContent = entry.question;

      const answer = document.createElement("pre");
      answer.className = "qa-answer";
      answer.textContent = entry.answer;
      item.append(summary, answer);
      return item;
    }));

    accordion.addEventListener("toggle", event => {
      const opened = event.target;
      if (!(opened instanceof HTMLDetailsElement) || !opened.open) return;
      accordion.querySelectorAll("details[open]").forEach(item => {
        if (item !== opened) item.open = false;
      });
    }, true);
  } catch (error) {
    accordion.innerHTML = `<p class="qa-error">Q&A notes are temporarily unavailable. Please use the GitHub editor link above.</p>`;
  }
}

async function hydrateEditableContent(page) {
  const configured = editableContent[page];
  const sources = Array.isArray(configured) ? configured : [configured];
  const article = document.querySelector("#view article");
  if (!article) return;

  for (const source of sources) {
    const section = document.createElement("section");
    section.className = "content-section editable-source";
    section.innerHTML = `<div class="editable-head"><div><span class="tag">LIVE SOURCE</span><h2>${source.label}</h2></div><a class="edit-link" href="${githubRepository}/edit/main/${source.file}" target="_blank" rel="noreferrer">Edit on GitHub ↗</a></div><pre class="verbatim-note">Loading source notes…</pre>`;
    article.append(section);

    try {
      const response = await fetch(`${source.file}?v=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      section.querySelector(".verbatim-note").textContent = await response.text();
    } catch (error) {
      section.querySelector(".verbatim-note").textContent = "Source notes are temporarily unavailable. Open the GitHub editor to view or update the file.";
    }
  }
}

document.querySelector("#main-nav").innerHTML = pages.map((page, index) => `<a class="nav-link" data-page="${page.id}" data-index="${String(index + 1).padStart(2, "0")}" href="#${page.id}">${page.label}</a>`).join("");
document.querySelector("#menu-button").addEventListener("click", event => {
  const sidebar = document.querySelector("#sidebar");
  const open = sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", render);
render();
