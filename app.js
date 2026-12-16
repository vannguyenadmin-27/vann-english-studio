// =========================================================================
// VANN'S ENGLISH STUDIO — FULL INTERACTIVE & ADAPTIVE ENGINE
// 100% Free · 0 Antigravity Token · Optional Free Gemini API Tier for AI Grading
// =========================================================================

const STORAGE_KEY = "vann_english_studio_v2";
const KEY_STORAGE = "vann_gemini_free_key";
const DAILY_GOAL = 10;

const LEVELS = [
  { lv: 1, minXp: 0, title: "B1 Explorer" },
  { lv: 2, minXp: 100, title: "B1+ Builder" },
  { lv: 3, minXp: 250, title: "Marketing Communicator" },
  { lv: 4, minXp: 450, title: "B2 Brand Strategist" },
  { lv: 5, minXp: 700, title: "B2+ Global Leader" }
];

const BADGES = [
  { id: "first_step", icon: "🚀", name: "Khởi động mượt mà", desc: "Hoàn thành hoạt động đầu tiên", check: (s) => s.xp >= 10 },
  { id: "daily_hero", icon: "🎯", name: "Chạm đích ngày", desc: "Đạt 10/10 mục tiêu trong ngày", check: (s) => s.dailyCount >= DAILY_GOAL },
  { id: "vocab_10", icon: "🃏", name: "10 cụm Marketing", desc: "Thuộc 10 cụm từ thực chiến", check: (s) => s.masteredVocab.length >= 10 },
  { id: "quiz_ace", icon: "🛡️", name: "Sát thủ lỗi Việt–Anh", desc: "Đạt từ 85% trở lên bài Quiz", check: (s) => s.bestQuizScore >= 85 },
  { id: "writer_speaker", icon: "🎙️", name: "Thực chiến Nói & Viết", desc: "Hoàn thành 1 bài chấm Nói/Viết", check: (s) => (s.gradedSessions || 2) >= 3 }
];

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function loadState() {
  const fallback = {
    xp: 0,
    streak: 1,
    lastActiveDate: todayStr(),
    dailyDate: todayStr(),
    dailyCount: 0,
    activeDates: [todayStr()],
    masteredVocab: [],
    masteredPron: [],
    userSentences: {},
    customVocab: [],
    customWritePrompts: [],
    customSpeakPrompts: [],
    customQuizzes: [],
    usingCustomQuiz: false,
    completedLessons: [],
    activeStageId: "stage-1",
    openWeekId: "w1",
    adaptiveErrors: [
      "Mẫu câu Việt–Anh (please help + V, list down)",
      "Thiếu 'to' trong need sb to V",
      "Chia ngôi 3 số ít & bị động",
      "Âm cuối (-s/-d/-p) & âm /θ/",
      "Trọng âm CA-te-go-ry, stra-TE-gic"
    ],
    adaptiveFocus: "Ưu tiên hiện tại: Xóa mẫu câu Việt–Anh khi viết Email/Chat, giữ đúng âm cuối (-s/-d/-p) và cấu trúc song song V-ing khi nói tự do.",
    skillScores: { listening: 76, reading: 82, writing: 64, speaking: 66 },
    gradedSessions: 2,
    bestQuizScore: 0,
    reminderTime: "20:30"
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = { ...fallback, ...JSON.parse(raw) };
    const today = todayStr();
    if (parsed.dailyDate !== today) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      if (parsed.lastActiveDate === yStr) parsed.streak = (parsed.streak || 0) + 1;
      else if (parsed.lastActiveDate !== today) parsed.streak = 1;
      parsed.dailyDate = today;
      parsed.dailyCount = 0;
      parsed.lastActiveDate = today;
    }
    return parsed;
  } catch {
    return fallback;
  }
}

let state = loadState();
let currentFilter = "all";
let currentCardIdx = 0;
let quizIndex = 0;
let quizScore = 0;
let quizLocked = false;

// Audio recorder state
let mediaRecorder = null;
let audioChunks = [];
let recordedBlob = null;
let recInterval = null;
let recSeconds = 0;

function getAllFlashcards() {
  return [...(state.customVocab || []), ...window.VANN_DATA.flashcards];
}

function saveState() {
  const t = todayStr();
  state.lastActiveDate = t;
  if (!Array.isArray(state.activeDates)) state.activeDates = [];
  if (!state.activeDates.includes(t)) state.activeDates.push(t);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function addProgress(xpAmount, toastMsg) {
  const prevDaily = state.dailyCount;
  state.xp += xpAmount;
  state.dailyCount += 1;
  saveState();
  renderDashboard();
  if (prevDaily < DAILY_GOAL && state.dailyCount >= DAILY_GOAL) {
    launchConfetti();
    showToast("🎉 Tuyệt vời! Vann đã hoàn thành 100% mục tiêu hôm nay!");
  } else if (toastMsg) {
    showToast(toastMsg);
  }
}

// =========================================================================
// SPEECH SYNTHESIS (FREE AUDIO OUTPUT)
// =========================================================================
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function speakText(text, rate = 0.95) {
  if (!("speechSynthesis" in window)) {
    showToast("Trình duyệt này chưa hỗ trợ đọc giọng nói.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang === "en-US" && /Google|Samantha|Microsoft|Natural/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith("en"));
  if (preferred) utter.voice = preferred;
  window.speechSynthesis.speak(utter);
}

// =========================================================================
// TOAST & CONFETTI
// =========================================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function launchConfetti() {
  const container = document.getElementById("confetti-container");
  const colors = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899", "#0ea5e9"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 2300);
  }
}

// =========================================================================
// NAVIGATION
// =========================================================================
function switchTab(tabId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("btn-quick-write").addEventListener("click", () => switchTab("view-write"));
document.getElementById("btn-quick-speak").addEventListener("click", () => switchTab("view-speak"));
document.getElementById("btn-open-reminder").addEventListener("click", () => {
  switchTab("view-home");
  document.querySelector(".reminder-card").scrollIntoView({ behavior: "smooth", block: "center" });
});

// =========================================================================
// GEMINI FREE TIER API KEY MANAGEMENT
// =========================================================================
function getGeminiKey() {
  return localStorage.getItem(KEY_STORAGE) || "";
}

function renderAiKeyStatus() {
  const key = getGeminiKey();
  const chip = document.getElementById("ai-status-chip");
  const clearBtn = document.getElementById("btn-clear-key");
  const input = document.getElementById("gemini-key-input");
  if (key) {
    chip.textContent = "🟢 AI Miễn phí sẵn sàng";
    chip.classList.add("online");
    clearBtn.classList.remove("hidden");
    input.value = "••••••••••••••••••••";
  } else {
    chip.textContent = "⚪ Chế độ Offline (0-Key)";
    chip.classList.remove("online");
    clearBtn.classList.add("hidden");
    input.value = "";
  }
}

document.getElementById("btn-save-key").addEventListener("click", () => {
  const val = document.getElementById("gemini-key-input").value.trim();
  if (!val || val.startsWith("••")) {
    showToast("Vui lòng dán mã Gemini API Key bắt đầu bằng 'AIza...'");
    return;
  }
  localStorage.setItem(KEY_STORAGE, val);
  renderAiKeyStatus();
  showToast("🟢 Đã kích hoạt AI chấm Nói & Viết miễn phí ngay trong App!");
});

document.getElementById("btn-clear-key").addEventListener("click", () => {
  localStorage.removeItem(KEY_STORAGE);
  renderAiKeyStatus();
  showToast("Đã xóa mã API Key khỏi trình duyệt.");
});

// =========================================================================
// DASHBOARD RENDER
// =========================================================================
function getCurrentLevel(xp) {
  let cur = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      cur = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  return { cur, next };
}

function renderDashboard() {
  document.getElementById("streak-count").textContent = state.streak;
  document.getElementById("xp-count").textContent = state.xp;

  const { cur, next } = getCurrentLevel(state.xp);
  document.getElementById("level-label").textContent = `Lv.${cur.lv} · ${cur.title}`;

  if (next) {
    const pct = Math.min(100, Math.round(((state.xp - cur.minXp) / (next.minXp - cur.minXp)) * 100));
    document.getElementById("xp-progress-text").textContent = `${state.xp} / ${next.minXp} XP để lên Lv.${next.lv}`;
    document.getElementById("xp-bar-fill").style.width = `${pct}%`;
  } else {
    document.getElementById("xp-progress-text").textContent = "Đã chạm mốc cao nhất!";
    document.getElementById("xp-bar-fill").style.width = "100%";
  }

  // Daily ring
  const capped = Math.min(DAILY_GOAL, state.dailyCount);
  const offset = 201.06 - (capped / DAILY_GOAL) * 201.06;
  document.getElementById("daily-ring").style.strokeDashoffset = offset;
  document.getElementById("daily-done").textContent = state.dailyCount;
  document.getElementById("daily-status-badge").textContent =
    state.dailyCount >= DAILY_GOAL ? "✅ Đã đạt mục tiêu ngày!" : `Còn ${DAILY_GOAL - state.dailyCount} bước nhỏ`;

  // 7-Day Activity Dots
  const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const dotsHtml = [];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date();
    dt.setDate(dt.getDate() - i);
    const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    const isActive = (state.activeDates || []).includes(key);
    dotsHtml.push(`
      <div class="day-dot ${isActive ? "active" : ""}">
        <div class="day-circle">${isActive ? "✓" : ""}</div>
        <span>${i === 0 ? "Nay" : dayNames[dt.getDay()]}</span>
      </div>`);
  }
  document.getElementById("week-dots").innerHTML = dotsHtml.join("");

  // Adaptive Coach
  document.getElementById("adaptive-focus-text").textContent = state.adaptiveFocus;
  document.getElementById("adaptive-errors-list").innerHTML = (state.adaptiveErrors || [])
    .slice(0, 6)
    .map((e) => `<span class="error-tag">⚠️ ${e}</span>`)
    .join("");

  // Counters
  const totalVocab = getAllFlashcards().length;
  document.getElementById("mastered-vocab-count").textContent = state.masteredVocab.length;
  document.getElementById("total-vocab-count").textContent = totalVocab;
  document.getElementById("graded-sessions-count").textContent = state.gradedSessions || 2;
  document.getElementById("best-quiz-score").textContent = state.bestQuizScore;

  // Skills
  const skillsEl = document.getElementById("skills-list");
  skillsEl.innerHTML = window.VANN_DATA.skills
    .map((sk) => {
      const dynamicScore = (state.skillScores && state.skillScores[sk.id]) || sk.score;
      return `
      <div>
        <div class="skill-row-top">
          <span class="skill-name">${sk.name} <small style="color:#64748b">(${sk.en})</small></span>
          <span class="skill-level">${sk.level} · ${dynamicScore}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" style="width:${dynamicScore}%; background:${sk.color}"></div>
        </div>
        <p class="skill-note">${sk.note}</p>
      </div>`;
    })
    .join("");

  // Badges
  let unlockedCount = 0;
  document.getElementById("badges-grid").innerHTML = BADGES.map((b) => {
    const ok = b.check(state);
    if (ok) unlockedCount++;
    return `
      <div class="badge-item ${ok ? "unlocked" : ""}">
        <div class="badge-icon">${b.icon}</div>
        <div>
          <div class="badge-name">${b.name}</div>
          <div class="badge-desc">${b.desc}</div>
        </div>
      </div>`;
  }).join("");
  document.getElementById("badges-summary").textContent = `${unlockedCount} / ${BADGES.length}`;

  document.getElementById("reminder-time").value = state.reminderTime || "20:30";
  renderAiKeyStatus();
}

// =========================================================================
// ADAPTIVE MEMORY UPDATE AFTER WRITING OR SPEAKING EVALUATION
// =========================================================================
function applyAdaptiveUpdate(skillType, result) {
  state.gradedSessions = (state.gradedSessions || 2) + 1;
  if (typeof result.score === "number" && result.score > 0) {
    const prev = (state.skillScores && state.skillScores[skillType]) || 65;
    state.skillScores[skillType] = Math.round(prev * 0.6 + result.score * 0.4);
  }
  if (Array.isArray(result.key_errors) && result.key_errors.length > 0) {
    const merged = [...result.key_errors, ...(state.adaptiveErrors || [])];
    state.adaptiveErrors = [...new Set(merged)].slice(0, 6);
  }
  if (result.next_focus) {
    state.adaptiveFocus = result.next_focus;
  }
  if (Array.isArray(result.new_vocab) && result.new_vocab.length > 0) {
    if (!Array.isArray(state.customVocab)) state.customVocab = [];
    const existingPhrases = new Set(getAllFlashcards().map((c) => c.phrase.toLowerCase()));
    result.new_vocab.forEach((v, idx) => {
      if (v.phrase && !existingPhrases.has(v.phrase.toLowerCase())) {
        state.customVocab.unshift({
          id: `custom-${Date.now()}-${idx}`,
          phrase: v.phrase,
          ipa: v.ipa || "",
          stress: v.stress || "Từ mới từ bài thực chiến",
          meaning: v.meaning || "",
          example: v.example || v.phrase,
          exampleVi: v.exampleVi || "",
          tag: skillType === "writing" ? "Mới · Từ bài Viết" : "Mới · Từ bài Nói",
          source: "Tự động rút ra từ phần sửa bài"
        });
      }
    });
  }
  saveState();
  renderDashboard();
  renderFlashcard();
}

// =========================================================================
// GEMINI FREE TIER API CALLER (SUPPORTS TEXT + DIRECT AUDIO!)
// =========================================================================
async function callGeminiFree(parts) {
  const key = getGeminiKey();
  if (!key) throw new Error("NO_KEY");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { responseMimeType: "application/json" }
    })
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API_ERROR: ${res.status} ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  return JSON.parse(text);
}

function getAllWritePrompts() {
  return [...(state.customWritePrompts || []), ...window.VANN_DATA.writingPrompts];
}

function getAllSpeakPrompts() {
  return [...(state.customSpeakPrompts || []), ...window.VANN_DATA.speakingPrompts];
}

function getActiveQuizzes() {
  if (state.usingCustomQuiz && state.customQuizzes && state.customQuizzes.length > 0) {
    return state.customQuizzes;
  }
  return window.VANN_DATA.quizzes;
}

// =========================================================================
// WRITING LAB (OFFLINE SMART CHECKER + GEMINI FREE TIER AI GRADING)
// =========================================================================
function renderWritePromptOptions(selectIdx = 0) {
  const sel = document.getElementById("write-prompt-select");
  const all = getAllWritePrompts();
  sel.innerHTML = all
    .map((p, i) => `<option value="${i}">${p.title} (${p.level})</option>`)
    .join("");
  sel.value = String(selectIdx);
  const p = all[selectIdx] || all[0];
  document.getElementById("write-scenario-box").textContent = p.scenario;
  document.getElementById("write-target-phrases").innerHTML =
    p.targetPhrases && p.targetPhrases.length
      ? p.targetPhrases.map((t) => `<span class="target-chip">✨ Gợi ý: ${t}</span>`).join("")
      : `<span class="target-chip">💼 Áp dụng vào công việc thật của bạn</span>`;
}

function initWritingLab() {
  const sel = document.getElementById("write-prompt-select");
  sel.addEventListener("change", () => renderWritePromptOptions(parseInt(sel.value, 10) || 0));
  renderWritePromptOptions(0);

  document.getElementById("write-textarea").addEventListener("input", (e) => {
    const words = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
    document.getElementById("write-word-count").textContent = `${words} từ`;
  });

  document.getElementById("btn-gen-write-prompt").addEventListener("click", async () => {
    if (!getGeminiKey()) {
      showToast("🔑 Hãy dán mã Gemini API Key miễn phí ở tab 'Hôm nay' để AI tự tạo đề mới theo lỗi của bạn!");
      switchTab("view-home");
      document.querySelector(".ai-key-card").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const btn = document.getElementById("btn-gen-write-prompt");
    btn.disabled = true;
    btn.textContent = "⏳ Đang tạo đề...";
    try {
      const unmastered = getAllFlashcards()
        .filter((c) => !state.masteredVocab.includes(c.id))
        .slice(0, 5)
        .map((c) => c.phrase);
      const prompt = `Tạo 1 đề bài luyện VIẾT tiếng Anh thực chiến (Email, Slack/Teams hoặc Content ngắn) cho Vann (Brand Manager ngành Retail, trình độ B1 lên B2).
BẮT BUỘC thiết kế tình huống ép Vann thực hành tránh các lỗi hay mắc này: ${JSON.stringify(state.adaptiveErrors)}.
Lồng ghép gợi ý dùng 3–4 cụm từ chưa thuộc này: ${JSON.stringify(unmastered)}.
Trả về JSON ĐÚNG cấu trúc:
{
  "title": "<Tiêu đề tiếng Việt ngắn gọn, dưới 50 ký tự>",
  "level": "Cá nhân hóa · AI",
  "scenario": "<Mô tả tình huống công việc bằng tiếng Việt rõ ràng 2-3 câu, yêu cầu viết 5-7 câu tiếng Anh>",
  "targetPhrases": ["<cụm 1>", "<cụm 2>", "<cụm 3>"]
}`;
      const res = await callGeminiFree([{ text: prompt }]);
      if (!Array.isArray(state.customWritePrompts)) state.customWritePrompts = [];
      state.customWritePrompts.unshift({ id: `cwp-${Date.now()}`, ...res });
      state.customWritePrompts = state.customWritePrompts.slice(0, 8);
      saveState();
      renderWritePromptOptions(0);
      document.getElementById("write-textarea").value = "";
      document.getElementById("write-word-count").textContent = "0 từ";
      showToast("✨ Đã tạo đề Viết cá nhân hóa mới bám sát lỗi của bạn!");
    } catch {
      showToast("⚠️ Không tạo được đề mới. Kiểm tra lại mã API Key hoặc mạng nhé!");
    } finally {
      btn.disabled = false;
      btn.textContent = "✨ Tạo đề mới theo lỗi";
    }
  });
}

function runOfflineWritingCheck(text) {
  let html = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const errors = [];
  const rules = [
    { re: /\bplease help\s+(\w+)/gi, fix: "Could you please $1", err: "Mẫu câu Việt–Anh: tránh 'please help + V', dùng 'Could you please + V'" },
    { re: /\blist down\b/gi, fix: "list", err: "Tránh 'list down' → dùng 'list' hoặc 'highlight the key points'" },
    { re: /\bneed\s+([A-Z]\w*)\s+confirm\b/g, fix: "need $1 to confirm", err: "Thiếu 'to' trong cấu trúc 'need + somebody + to + V'" },
    { re: /\b([A-Z]\w*)'ve\b/g, fix: "$1 has", err: "Chia ngôi 3 số ít: dùng 'has' / \"'s\", không dùng \"'ve\"" },
    { re: /\baffact\b/gi, fix: "affect", err: "Lỗi chính tả: 'affact' → 'affect'" },
    { re: /\bdiscusstion\b/gi, fix: "discussion", err: "Lỗi chính tả: 'discusstion' → 'discussion'" },
    { re: /\bprogess\b/gi, fix: "progress", err: "Lỗi chính tả: 'progess' → 'progress'" },
    { re: /\blaunching post\b/gi, fix: "launch post", err: "Cụm Marketing tự nhiên hơn: 'launch post'" },
    { re: /\bI working\b/g, fix: "I work", err: "Thiếu 'am' trước V-ing hoặc dùng hiện tại đơn 'I work'" }
  ];
  rules.forEach((r) => {
    if (r.re.test(html)) {
      html = html.replace(r.re, (m, ...args) => {
        const replaced = m.replace(r.re, r.fix);
        return `<span class="err-del">${m}</span> <span class="err-fix">${replaced}</span>`;
      });
      errors.push(r.err);
    }
  });
  const score = Math.max(58, 92 - errors.length * 8);
  return {
    score,
    inline_html: errors.length ? html.replace(/\n/g, "<br/>") : `<span class="err-fix">✅ Không phát hiện lỗi Việt–Anh quen thuộc nào!</span><br/><br/>${html.replace(/\n/g, "<br/>")}`,
    upgraded_version: "💡 Đang ở Chế độ Offline (0-Key): Bạn đã vượt qua bộ lọc lỗi Việt–Anh cơ bản! Để AI viết lại bản nâng cấp Mức 2 chuẩn Brand Manager riêng cho nội dung này, hãy dán Gemini API Key miễn phí ở tab Hôm nay (hoặc bấm nút Copy sang app Gemini bên trên).",
    key_errors: errors.length ? errors : ["Không lặp lại các lỗi Việt–Anh cũ — rất tiến bộ!"],
    new_vocab: [],
    next_focus: errors.length
      ? `Bài tới cần tập trung tránh lỗi: ${errors[0]}.`
      : "Bạn đã tránh tốt các lỗi Việt–Anh cũ! Hãy kích hoạt AI Miễn phí để nâng cấp câu lên mức B2 chuyên sâu."
  };
}

function renderEvalResult(prefix, result) {
  document.getElementById(`${prefix}-result-card`).classList.remove("hidden");
  document.getElementById(`${prefix}-score-pill`).textContent = `${result.score} / 100`;
  document.getElementById(`${prefix}-inline-html`).innerHTML = result.inline_html;
  document.getElementById(`${prefix}-upgrade-box`).textContent = result.upgraded_version;
  document.getElementById(`${prefix}-errors-list`).innerHTML = (result.key_errors || [])
    .map((e) => `<li>${e}</li>`)
    .join("");
  document.getElementById(`${prefix}-new-vocab`).innerHTML =
    result.new_vocab && result.new_vocab.length
      ? result.new_vocab.map((v) => `<span class="target-chip">➕ ${v.phrase} — ${v.meaning}</span>`).join("")
      : `<span style="font-size:12.5px;color:#64748b">Chưa có từ mới thêm đợt này.</span>`;
  document.getElementById(`${prefix}-next-focus`).textContent = result.next_focus;
  document.getElementById(`${prefix}-result-card`).scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("btn-grade-writing").addEventListener("click", async () => {
  const text = document.getElementById("write-textarea").value.trim();
  if (text.length < 15) {
    showToast("✍️ Bạn hãy viết ít nhất 2–3 câu tiếng Anh trước khi chấm nhé!");
    return;
  }
  const btn = document.getElementById("btn-grade-writing");
  const selIdx = parseInt(document.getElementById("write-prompt-select").value, 10) || 0;
  const scenario = getAllWritePrompts()[selIdx].scenario;

  if (!getGeminiKey()) {
    const offlineRes = runOfflineWritingCheck(text);
    renderEvalResult("write", offlineRes);
    applyAdaptiveUpdate("writing", offlineRes);
    addProgress(20, "✅ Đã chấm nhanh (Chế độ Offline)! +20 XP");
    return;
  }

  btn.disabled = true;
  btn.textContent = "⏳ Gia sư AI đang chấm & sửa bài...";
  try {
    const prompt = `Bạn là gia sư tiếng Anh cho Vann (Brand Manager ngành Retail, mục tiêu B1 -> B2+).
Các lỗi Vann hay mắc trước đây cần kiểm tra xem có lặp lại không: ${JSON.stringify(state.adaptiveErrors)}.
Đề bài: ${scenario}
Bài viết của Vann:
"""${text}"""

Hãy trả về JSON ĐÚNG cấu trúc sau (tiếng Việt dễ hiểu cho phần giải thích, tiếng Anh chuẩn cho phần sửa):
{
  "score": <số nguyên 0-100>,
  "inline_html": "<viết lại bài gốc của Vann, chỗ nào sai bọc trong <span class='err-del'>chữ sai</span> <span class='err-fix'>chữ sửa đúng</span>, dùng <br/> để xuống dòng>",
  "upgraded_version": "<Bản nâng cấp Mức 2 tự nhiên chuẩn Brand Manager quốc tế>",
  "key_errors": ["<Lỗi trọng tâm 1 ngắn gọn>", "<Lỗi trọng tâm 2>"],
  "new_vocab": [{"phrase": "<cụm từ hay dùng trong bản nâng cấp>", "ipa": "<phiên âm>", "meaning": "<nghĩa tiếng Việt>", "example": "<1 câu ví dụ Marketing>"}],
  "next_focus": "<1 câu định hướng ngắn gọn cho bài học tới dựa trên lỗi vừa chấm>"
}`;
    const res = await callGeminiFree([{ text: prompt }]);
    renderEvalResult("write", res);
    applyAdaptiveUpdate("writing", res);
    addProgress(25, "🎉 AI đã chấm xong & tự cập nhật Flashcard! +25 XP");
    launchConfetti();
  } catch (err) {
    showToast("⚠️ Không gọi được AI (kiểm tra lại mã API Key). Đang chấm bằng chế độ Offline...");
    const offlineRes = runOfflineWritingCheck(text);
    renderEvalResult("write", offlineRes);
  } finally {
    btn.disabled = false;
    btn.textContent = "🤖 Chấm & Sửa bài trực tiếp (+25 XP)";
  }
});

document.getElementById("btn-copy-write-gemini").addEventListener("click", async () => {
  const text = document.getElementById("write-textarea").value.trim() || "(Chưa nhập bài viết)";
  const full = `${window.VANN_DATA.aiTutorPrompt}\n\nHãy chấm bài viết này của tôi theo đúng 2 mức (gạch bỏ lỗi sai + nâng cấp Mức 2) và rút từ vựng mới:\n"""\n${text}\n"""`;
  try {
    await navigator.clipboard.writeText(full);
    showToast("📋 Đã copy bài viết + Quy tắc! Dán sang app Gemini miễn phí nhé.");
  } catch {
    prompt("Copy đoạn này sang app Gemini:", full);
  }
});

// =========================================================================
// SPEAKING LAB (RECORD AUDIO + LIVE SPEECH + GEMINI FREE TIER AUDIO GRADING)
// =========================================================================
function renderSpeakPromptOptions(selectIdx = 0) {
  const sel = document.getElementById("speak-prompt-select");
  const all = getAllSpeakPrompts();
  sel.innerHTML = all
    .map((p, i) => `<option value="${i}">${p.title} (${p.level})</option>`)
    .join("");
  sel.value = String(selectIdx);
  const p = all[selectIdx] || all[0];
  document.getElementById("speak-scenario-box").textContent = p.scenario;
  document.getElementById("speak-focus-errors").innerHTML = (p.focusErrors || [])
    .map((e) => `<span class="error-tag">🎯 Chú ý: ${e}</span>`)
    .join("");
}

function initSpeakingLab() {
  const sel = document.getElementById("speak-prompt-select");
  sel.addEventListener("change", () => renderSpeakPromptOptions(parseInt(sel.value, 10) || 0));
  renderSpeakPromptOptions(0);

  document.getElementById("btn-gen-speak-prompt").addEventListener("click", async () => {
    if (!getGeminiKey()) {
      showToast("🔑 Hãy dán mã Gemini API Key miễn phí ở tab 'Hôm nay' để AI tự tạo đề Nói mới theo lỗi của bạn!");
      switchTab("view-home");
      document.querySelector(".ai-key-card").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const btn = document.getElementById("btn-gen-speak-prompt");
    btn.disabled = true;
    btn.textContent = "⏳ Đang tạo đề...";
    try {
      const prompt = `Tạo 1 đề bài luyện NÓI & THUYẾT TRÌNH ngắn (1 phút) cho Vann (Brand Manager ngành Retail, B1 lên B2).
Tình huống phải thực tế trong họp team Marketing / làm việc với client / giao tiếp hàng ngày và nhắm thẳng vào việc sửa các lỗi này: ${JSON.stringify(state.adaptiveErrors)}.
Trả về JSON ĐÚNG cấu trúc:
{
  "title": "<Tiêu đề tiếng Việt ngắn gọn dưới 50 ký tự>",
  "level": "Cá nhân hóa · AI",
  "scenario": "<Mô tả tình huống nói bằng tiếng Việt 2-3 câu, gợi ý khung nói PREP>",
  "focusErrors": ["<Điểm phát âm/ngữ pháp cần chú ý 1>", "<Điểm 2>", "<Điểm 3>"]
}`;
      const res = await callGeminiFree([{ text: prompt }]);
      if (!Array.isArray(state.customSpeakPrompts)) state.customSpeakPrompts = [];
      state.customSpeakPrompts.unshift({ id: `csp-${Date.now()}`, ...res });
      state.customSpeakPrompts = state.customSpeakPrompts.slice(0, 8);
      saveState();
      renderSpeakPromptOptions(0);
      showToast("✨ Đã tạo đề Nói cá nhân hóa mới bám sát lỗi của bạn!");
    } catch {
      showToast("⚠️ Không tạo được đề mới. Kiểm tra lại mã API Key hoặc mạng nhé!");
    } finally {
      btn.disabled = false;
      btn.textContent = "✨ Tạo đề mới theo lỗi";
    }
  });
}

function formatSec(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}

document.getElementById("btn-toggle-record").addEventListener("click", async () => {
  const btn = document.getElementById("btn-toggle-record");
  const dot = document.getElementById("rec-dot");
  const statusEl = document.getElementById("rec-status-text");

  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    clearInterval(recInterval);
    btn.classList.remove("recording");
    btn.textContent = "🔴 Ghi âm lại";
    dot.classList.remove("recording");
    statusEl.textContent = "✅ Đã ghi âm xong! Nghe lại hoặc bấm AI chấm.";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };
    mediaRecorder.onstop = () => {
      recordedBlob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      const url = URL.createObjectURL(recordedBlob);
      const player = document.getElementById("rec-playback");
      player.src = url;
      player.classList.remove("hidden");
      document.getElementById("btn-grade-speaking").classList.remove("hidden");
      stream.getTracks().forEach((t) => t.stop());
    };
    mediaRecorder.start();
    recSeconds = 0;
    document.getElementById("rec-timer").textContent = "00:00";
    recInterval = setInterval(() => {
      recSeconds++;
      document.getElementById("rec-timer").textContent = formatSec(recSeconds);
    }, 1000);
    btn.classList.add("recording");
    btn.textContent = "⏹️ Dừng ghi âm";
    dot.classList.add("recording");
    statusEl.textContent = "Đang ghi âm giọng nói của bạn...";
  } catch {
    showToast("❌ Chưa cấp quyền Micro! Hãy cho phép trình duyệt dùng Micro nhé.");
  }
});

// Free 0-Key Live Speech Recognition (Web Speech API)
document.getElementById("btn-live-speech").addEventListener("click", () => {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast("Trình duyệt này chưa hỗ trợ nhận diện giọng nói trực tiếp. Hãy dùng nút Ghi âm đỏ!");
    return;
  }
  const rec = new SpeechRec();
  rec.lang = "en-US";
  rec.interimResults = true;
  document.getElementById("live-transcript-box").classList.remove("hidden");
  document.getElementById("live-transcript-text").textContent = "🎧 Đang nghe bạn nói tiếng Anh...";
  rec.onresult = (e) => {
    const txt = Array.from(e.results).map((r) => r[0].transcript).join(" ");
    document.getElementById("live-transcript-text").textContent = txt;
  };
  rec.onerror = () => showToast("Không nghe rõ, bạn thử nói gần Micro hơn nhé!");
  rec.onend = () => {
    addProgress(10, "🎙️ +10 XP cho lượt luyện nói trực tiếp!");
  };
  rec.start();
});

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

document.getElementById("btn-grade-speaking").addEventListener("click", async () => {
  if (!recordedBlob) {
    showToast("Bạn hãy bấm Ghi âm trước nhé!");
    return;
  }
  if (!getGeminiKey()) {
    showToast("🔑 Hãy dán mã Gemini API Key miễn phí ở tab 'Hôm nay' để AI nghe & chấm trực tiếp giọng nói của bạn!");
    switchTab("view-home");
    document.querySelector(".ai-key-card").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const btn = document.getElementById("btn-grade-speaking");
  const selIdx = parseInt(document.getElementById("speak-prompt-select").value, 10) || 0;
  const scenario = getAllSpeakPrompts()[selIdx].scenario;

  btn.disabled = true;
  btn.textContent = "⏳ AI đang nghe giọng bạn & phân tích phát âm...";
  try {
    const base64 = await blobToBase64(recordedBlob);
    const mimeType = (recordedBlob.type || "audio/webm").split(";")[0];
    const prompt = `Bạn là gia sư tiếng Anh cho Vann (Brand Manager ngành Retail, mục tiêu B1 -> B2+).
Hãy NGHE KỸ file ghi âm đính kèm.
Các lỗi Vann hay mắc trước đây cần kiểm tra: ${JSON.stringify(state.adaptiveErrors)}.
Đề bài nói: ${scenario}

Trả về JSON ĐÚNG cấu trúc sau:
{
  "score": <số nguyên 0-100>,
  "inline_html": "<chép lại phần Vann vừa nói, chỗ sai ngữ pháp/từ vựng bọc trong <span class='err-del'>chữ sai</span> <span class='err-fix'>chữ sửa đúng</span>; đồng thời thêm đoạn ngắn nhận xét cụ thể các từ phát âm chưa chuẩn (âm cuối, /θ/, trọng âm)>",
  "upgraded_version": "<Bản nói nâng cấp Mức 2 tự nhiên chuẩn Brand Manager quốc tế>",
  "key_errors": ["<Lỗi phát âm/ngữ pháp 1 ngắn gọn>", "<Lỗi 2>"],
  "new_vocab": [{"phrase": "<cụm từ hay trong bản nâng cấp>", "ipa": "<phiên âm>", "meaning": "<nghĩa tiếng Việt>", "example": "<1 câu ví dụ>"}],
  "next_focus": "<1 câu định hướng điều chỉnh cho buổi nói tiếp theo>"
}`;
    const res = await callGeminiFree([
      { text: prompt },
      { inline_data: { mime_type: mimeType, data: base64 } }
    ]);
    renderEvalResult("speak", res);
    applyAdaptiveUpdate("speaking", res);
    addProgress(30, "🎉 AI đã nghe chấm phát âm & tự cập nhật lộ trình! +30 XP");
    launchConfetti();
  } catch (err) {
    showToast("⚠️ Lỗi kết nối AI. Bạn kiểm tra lại mã Gemini API Key hoặc mạng internet nhé!");
  } finally {
    btn.disabled = false;
    btn.textContent = "🤖 AI Nghe & Chấm phát âm ngay (+30 XP)";
  }
});

// =========================================================================
// DAILY CALENDAR REMINDER (.ICS)
// =========================================================================
document.getElementById("btn-download-ics").addEventListener("click", () => {
  const timeVal = document.getElementById("reminder-time").value || "20:30";
  state.reminderTime = timeVal;
  saveState();
  const [hh, mm] = timeVal.split(":");
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const start = `${y}${m}${d}T${hh}${mm}00`;
  const endMin = (parseInt(mm, 10) + 15) % 60;
  const endHour = (parseInt(hh, 10) + Math.floor((parseInt(mm, 10) + 15) / 60)) % 24;
  const end = `${y}${m}${d}T${String(endHour).padStart(2, "0")}${String(endMin).padStart(2, "0")}00`;

  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vann English Studio//Reminder//VI",
    "BEGIN:VEVENT", `DTSTART:${start}`, `DTEND:${end}`, "RRULE:FREQ=DAILY",
    "SUMMARY:🔥 Học tiếng Anh 15 phút cùng Vann's Studio!",
    "DESCRIPTION:Giữ chuỗi Streak mỗi ngày: 5 thẻ từ vựng + 1 bài Viết/Nói thực chiến!",
    "BEGIN:VALARM", "TRIGGER:-PT0M", "ACTION:DISPLAY",
    "DESCRIPTION:Đến giờ giữ chuỗi học tiếng Anh rồi Vann ơi!",
    "END:VALARM", "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Nhac-Hoc-Tieng-Anh-Vann.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`📅 Đã tạo lịch nhắc ${timeVal} mỗi ngày! Mở file để thêm vào Lịch.`);
});

// =========================================================================
// FLASHCARDS ENGINE
// =========================================================================
function getFilteredCards() {
  const all = getAllFlashcards();
  if (currentFilter === "mastered") return all.filter((c) => state.masteredVocab.includes(c.id));
  if (currentFilter === "review") return all.filter((c) => !state.masteredVocab.includes(c.id));
  return all;
}

function updateFilterCounts() {
  const all = getAllFlashcards().length;
  const mastered = state.masteredVocab.length;
  document.getElementById("count-all").textContent = all;
  document.getElementById("count-mastered").textContent = mastered;
  document.getElementById("count-review").textContent = Math.max(0, all - mastered);
}

function renderFlashcard() {
  updateFilterCounts();
  const cards = getFilteredCards();
  document.getElementById("flip-card").classList.remove("is-flipped");

  if (cards.length === 0) {
    document.getElementById("fc-counter").textContent = "Tuyệt vời! Không còn thẻ nào ở mục này 🎉";
    document.getElementById("fc-phrase").textContent = "Đã hoàn thành!";
    document.getElementById("fc-ipa").textContent = "Chuyển sang tab 'Tất cả' để ôn lại";
    document.getElementById("fc-stress").textContent = "Xuất sắc 👏";
    return;
  }

  if (currentCardIdx >= cards.length) currentCardIdx = 0;
  if (currentCardIdx < 0) currentCardIdx = cards.length - 1;
  const card = cards[currentCardIdx];

  document.getElementById("fc-counter").textContent = `Thẻ ${currentCardIdx + 1} / ${cards.length}`;
  document.getElementById("fc-tag").textContent = card.tag;
  document.getElementById("fc-phrase").textContent = card.phrase;
  document.getElementById("fc-ipa").textContent = card.ipa;
  document.getElementById("fc-stress").textContent = `Trọng âm: ${card.stress}`;
  document.getElementById("fc-meaning").textContent = card.meaning;
  document.getElementById("fc-example").textContent = `"${card.example}"`;
  document.getElementById("fc-example-vi").textContent = card.exampleVi;
  document.getElementById("fc-source").innerHTML = card.sourceUrl
    ? `Nguồn đối chứng: <a href="${card.sourceUrl}" target="_blank" rel="noopener">${card.source} ↗</a>`
    : `Nguồn: ${card.source}`;
  document.getElementById("fc-user-sentence").value = (state.userSentences && state.userSentences[card.id]) || "";
  document.getElementById("btn-fc-master").textContent = state.masteredVocab.includes(card.id)
    ? "🌟 Đã thuộc (Chuyển tiếp)"
    : "✅ Đã dùng được (+10 XP)";
}

document.getElementById("flip-scene").addEventListener("click", () => {
  document.getElementById("flip-card").classList.toggle("is-flipped");
});

let touchStartX = 0;
document.getElementById("flip-scene").addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.getElementById("flip-scene").addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 55) {
    currentCardIdx += dx < 0 ? 1 : -1;
    renderFlashcard();
  }
}, { passive: true });

document.getElementById("btn-save-sentence").addEventListener("click", () => {
  const cards = getFilteredCards();
  const card = cards[currentCardIdx];
  if (!card) return;
  const val = document.getElementById("fc-user-sentence").value.trim();
  if (!val) {
    showToast("✍️ Hãy thử gõ 1 câu ngắn dùng cụm từ này trước nhé!");
    return;
  }
  if (!state.userSentences) state.userSentences = {};
  const isNew = !state.userSentences[card.id];
  state.userSentences[card.id] = val;
  if (isNew) addProgress(15, "🔥 +15 XP! Đã lưu câu thực tế của bạn!");
  else {
    saveState();
    showToast("💾 Đã cập nhật câu ví dụ của bạn!");
  }
});

document.getElementById("btn-speak-normal").addEventListener("click", () => {
  const c = getFilteredCards()[currentCardIdx];
  if (c) speakText(c.phrase.replace(/sth/g, "something"), 0.95);
});
document.getElementById("btn-speak-slow").addEventListener("click", () => {
  const c = getFilteredCards()[currentCardIdx];
  if (c) speakText(c.phrase.replace(/sth/g, "something"), 0.7);
});
document.getElementById("btn-speak-example").addEventListener("click", () => {
  const c = getFilteredCards()[currentCardIdx];
  if (c) speakText(c.example, 0.92);
});
document.getElementById("btn-fc-master").addEventListener("click", () => {
  const c = getFilteredCards()[currentCardIdx];
  if (!c) return;
  if (!state.masteredVocab.includes(c.id)) {
    state.masteredVocab.push(c.id);
    addProgress(10, "🌟 +10 XP! Đã đánh dấu thành thạo cụm từ này.");
  }
  currentCardIdx++;
  renderFlashcard();
});
document.getElementById("btn-fc-again").addEventListener("click", () => {
  const c = getFilteredCards()[currentCardIdx];
  if (!c) return;
  state.masteredVocab = state.masteredVocab.filter((id) => id !== c.id);
  addProgress(3, "🔄 +3 XP! Đã giữ lại thẻ này để ôn tiếp.");
  currentCardIdx++;
  renderFlashcard();
});
document.getElementById("btn-fc-prev").addEventListener("click", () => { currentCardIdx--; renderFlashcard(); });
document.getElementById("btn-fc-next").addEventListener("click", () => { currentCardIdx++; renderFlashcard(); });
document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    currentCardIdx = 0;
    renderFlashcard();
  });
});

// =========================================================================
// QUIZ ENGINE
// =========================================================================
function renderQuiz() {
  const quizzes = getActiveQuizzes();
  document.getElementById("btn-reset-default-quiz").classList.toggle("hidden", !state.usingCustomQuiz);
  document.getElementById("quiz-container").classList.remove("hidden");
  document.getElementById("quiz-result").classList.add("hidden");
  document.getElementById("quiz-feedback").classList.add("hidden");
  quizLocked = false;

  const q = quizzes[quizIndex];
  document.getElementById("quiz-category").textContent = q.category;
  document.getElementById("quiz-progress").textContent = `Câu ${quizIndex + 1} / ${quizzes.length}`;
  document.getElementById("quiz-wrong-text").textContent = q.wrongSentence;
  document.getElementById("quiz-prompt").textContent = q.prompt;

  const optsEl = document.getElementById("quiz-options");
  optsEl.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleQuizAnswer(idx, btn));
    optsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIdx, btnEl) {
  if (quizLocked) return;
  quizLocked = true;
  const quizzes = getActiveQuizzes();
  const q = quizzes[quizIndex];
  const allBtns = document.querySelectorAll(".quiz-opt");
  if (selectedIdx === q.correctIndex) {
    btnEl.classList.add("correct");
    quizScore++;
    addProgress(15, "✅ Chính xác! +15 XP");
    document.getElementById("feedback-title").textContent = "✅ Chính xác! Quá chuẩn công sở!";
    document.getElementById("feedback-title").style.color = "#047857";
  } else {
    btnEl.classList.add("wrong");
    allBtns[q.correctIndex].classList.add("correct");
    addProgress(5, "💡 +5 XP cho nỗ lực!");
    document.getElementById("feedback-title").textContent = "💡 Chưa đúng — xem lại điểm này nhé:";
    document.getElementById("feedback-title").style.color = "#b91c1c";
  }
  document.getElementById("feedback-body").textContent = q.explanation;
  document.getElementById("feedback-source").innerHTML = q.sourceUrl
    ? `Nguồn đối chứng: <a href="${q.sourceUrl}" target="_blank" rel="noopener">${q.source} ↗</a>`
    : `Nguồn: ${q.source}`;
  document.getElementById("quiz-feedback").classList.remove("hidden");
  document.getElementById("btn-quiz-next").textContent =
    quizIndex + 1 < quizzes.length ? "Câu tiếp theo →" : "Xem tổng kết 🎉";
}

document.getElementById("btn-quiz-next").addEventListener("click", () => {
  const quizzes = getActiveQuizzes();
  quizIndex++;
  if (quizIndex < quizzes.length) {
    renderQuiz();
  } else {
    const total = quizzes.length;
    const pct = Math.round((quizScore / total) * 100);
    if (pct > state.bestQuizScore) {
      state.bestQuizScore = pct;
      saveState();
      renderDashboard();
    }
    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("quiz-result").classList.remove("hidden");
    document.getElementById("result-score").textContent = `${quizScore} / ${total} (${pct}%)`;
    document.getElementById("result-msg").textContent =
      pct >= 85
        ? "Xuất sắc Vann ơi! Bạn đã nắm cực chắc các lỗi trọng tâm này rồi!"
        : "Rất tốt! Hãy làm lại 1 lượt nữa để nhớ chắc 100% nhé.";
    if (pct >= 75) launchConfetti();
  }
});

document.getElementById("btn-gen-quiz").addEventListener("click", async () => {
  if (!getGeminiKey()) {
    showToast("🔑 Hãy dán mã Gemini API Key miễn phí ở tab 'Hôm nay' để AI tự tạo 5 câu Quiz mới từ lỗi của bạn!");
    switchTab("view-home");
    document.querySelector(".ai-key-card").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const btn = document.getElementById("btn-gen-quiz");
  btn.disabled = true;
  btn.textContent = "⏳ AI đang tạo 5 câu Quiz mới theo lỗi của bạn...";
  try {
    const prompt = `Tạo ĐÚNG 5 câu trắc nghiệm tiếng Anh thực chiến (chủ đề công sở / Brand Marketing) nhắm thẳng vào việc sửa các lỗi gần đây của Vann: ${JSON.stringify(state.adaptiveErrors)}.
KHÔNG dùng Wikipedia. Trả về JSON dạng mảng gồm 5 phần tử:
[
  {
    "category": "<Tên nhóm lỗi ngắn>",
    "wrongSentence": "<1 câu tiếng Anh sai điển hình hoặc tình huống tiếng Việt>",
    "prompt": "<Câu hỏi tiếng Việt ngắn gọn>",
    "options": ["<Đáp án A>", "<Đáp án B>", "<Đáp án C>", "<Đáp án D>"],
    "correctIndex": <0 hoặc 1 hoặc 2 hoặc 3>,
    "explanation": "<Giải thích tiếng Việt dễ hiểu, chính xác>",
    "source": "Quiz cá nhân hóa theo lỗi của Vann"
  }
]`;
    const res = await callGeminiFree([{ text: prompt }]);
    if (Array.isArray(res) && res.length > 0) {
      state.customQuizzes = res;
      state.usingCustomQuiz = true;
      saveState();
      quizIndex = 0;
      quizScore = 0;
      renderQuiz();
      showToast("✨ Đã tạo xong 5 câu Quiz cá nhân hóa mới!");
    }
  } catch {
    showToast("⚠️ Không tạo được Quiz mới. Kiểm tra lại mã API Key nhé!");
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ Tạo 5 câu Quiz mới từ lỗi gần đây của tôi";
  }
});

document.getElementById("btn-reset-default-quiz").addEventListener("click", () => {
  state.usingCustomQuiz = false;
  saveState();
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
  showToast("↩️ Đã chuyển về bộ 8 câu Quiz gốc từ Bài 00A & 00B.");
});

document.getElementById("btn-quiz-restart").addEventListener("click", () => {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
});

// =========================================================================
// PRONUNCIATION DRILLS (WITH 1-TAP VOICE CHECK!) & ROADMAP
// =========================================================================
function testWordPronunciation(targetWord, resultEl) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast("Trình duyệt này chưa hỗ trợ chấm phát âm trực tiếp.");
    return;
  }
  const rec = new SpeechRec();
  rec.lang = "en-US";
  resultEl.textContent = "🎧 Đang nghe bạn đọc...";
  rec.onresult = (e) => {
    const heard = e.results[0][0].transcript.toLowerCase().trim();
    const match = heard.includes(targetWord.toLowerCase());
    resultEl.innerHTML = match
      ? `<span class="err-fix">✅ Chuẩn! Máy nhận ra: "${heard}"</span>`
      : `<span class="err-del">Chưa khớp lắm: "${heard}"</span> → Thử đọc lại rõ âm cuối/trọng âm nhé!`;
    if (match) addProgress(8, `🎉 Đọc chuẩn từ "${targetWord}"! +8 XP`);
  };
  rec.onerror = () => { resultEl.textContent = "Không nghe rõ, thử lại nhé!"; };
  rec.start();
}

function renderPronunciation() {
  const listEl = document.getElementById("pron-list");
  listEl.innerHTML = window.VANN_DATA.pronunciationDrills
    .map((p) => {
      const done = state.masteredPron.includes(p.id);
      return `
      <div class="pron-card ${done ? "done" : ""}" id="card-${p.id}">
        <div class="pron-top">
          <div>
            <div class="pron-word">${p.word}</div>
            <div class="pron-ipa">${p.ipa}</div>
            <div class="pron-stress">${p.stress}</div>
          </div>
          <a href="${p.sourceUrl}" target="_blank" rel="noopener" class="chip-soft" style="text-decoration:none">Cambridge ↗</a>
        </div>
        <p class="pron-mistake">❌ Lỗi hay gặp: ${p.commonMistake}</p>
        <p class="pron-tip">✅ Mẹo sửa: ${p.tip}</p>
        <div class="pron-sentence">💬 "${p.sampleSentence}"</div>
        <div class="pron-actions">
          <button class="btn-audio" data-speak="${p.word}" data-rate="0.92">🔊 Từ</button>
          <button class="btn-audio slow" data-speak="${p.word}" data-rate="0.65">🐢 Chậm</button>
          <button class="btn-audio slow" data-test-word="${p.word}" data-res-id="res-${p.id}">🎙️ Đọc thử</button>
          <button class="btn-check-pron" data-pron-id="${p.id}">${done ? "✓ Đã chuẩn" : "Đánh dấu"}</button>
        </div>
        <div id="res-${p.id}" style="font-size:12px;margin-top:6px;"></div>
      </div>`;
    })
    .join("");

  listEl.querySelectorAll("[data-speak]").forEach((btn) => {
    btn.addEventListener("click", () => speakText(btn.dataset.speak, parseFloat(btn.dataset.rate || "0.92")));
  });
  listEl.querySelectorAll("[data-test-word]").forEach((btn) => {
    btn.addEventListener("click", () =>
      testWordPronunciation(btn.dataset.testWord, document.getElementById(btn.dataset.resId))
    );
  });
  listEl.querySelectorAll("[data-pron-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pronId;
      if (state.masteredPron.includes(id)) {
        state.masteredPron = state.masteredPron.filter((x) => x !== id);
        saveState();
      } else {
        state.masteredPron.push(id);
        addProgress(10, "🎙️ +10 XP! Đã chinh phục thêm 1 âm khó!");
      }
      renderPronunciation();
      renderDashboard();
    });
  });
}

function renderRoadmap() {
  document.getElementById("roadmap-list").innerHTML = window.VANN_DATA.roadmap
    .map(
      (r) => `
    <div class="road-item ${r.status}">
      <div class="road-phase">${r.status === "done" ? "✅ " : r.status === "current" ? "🔥 Đang học · " : "⏳ "}${r.phase}</div>
      <div class="road-title">${r.title}</div>
      <p class="road-desc">${r.desc}</p>
    </div>`
    )
    .join("");
}

// =========================================================================
// BACKUP & RESTORE
// =========================================================================
document.getElementById("btn-backup").addEventListener("click", async () => {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  try {
    await navigator.clipboard.writeText(code);
    showToast("📤 Đã copy mã sao lưu! Dán cất vào Zalo Cloud của bạn nhé.");
  } catch {
    prompt("Copy mã sao lưu này:", code);
  }
});

document.getElementById("btn-restore").addEventListener("click", () => {
  const code = prompt("Dán mã sao lưu bạn đã cất trước đó vào đây:");
  if (!code) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    state = { ...state, ...parsed };
    saveState();
    renderAll();
    showToast("📥 Đã khôi phục toàn bộ tiến độ thành công!");
  } catch {
    showToast("❌ Mã sao lưu chưa đúng!");
  }
});

// =========================================================================
// WEEKLY INTERACTIVE ROADMAP (3 STAGES · 24 WEEKS · 40 DETAILED LESSONS)
// =========================================================================
function renderWeeklyRoadmap() {
  const stages = window.VANN_ROADMAP || [];
  if (!stages.length) return;
  if (!Array.isArray(state.completedLessons)) state.completedLessons = [];
  const activeStageId = state.activeStageId || "stage-1";
  const stage = stages.find((s) => s.stageId === activeStageId) || stages[0];

  // Overall Stage 1 counter (40 lessons)
  const stage1Ids = stages[0].weeks.flatMap((w) => w.lessons.map((l) => l.id));
  const stage1Done = stage1Ids.filter((id) => state.completedLessons.includes(id)).length;
  document.getElementById("roadmap-total-progress").textContent = `Chặng 1: ${stage1Done}/${stage1Ids.length} buổi`;

  // Stage Tabs
  const tabsEl = document.getElementById("stage-tabs");
  tabsEl.innerHTML = stages
    .map(
      (s, i) => `
      <button class="stage-tab-btn ${s.stageId === stage.stageId ? "active" : ""}" data-stage-id="${s.stageId}">
        Chặng ${i + 1}<br/><small style="font-weight:600;opacity:0.9">Tuần ${s.weeks[0].weekNum}–${s.weeks[s.weeks.length - 1].weekNum}</small>
      </button>`
    )
    .join("");
  tabsEl.querySelectorAll("[data-stage-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeStageId = btn.dataset.stageId;
      const targetStage = stages.find((x) => x.stageId === state.activeStageId);
      if (targetStage && targetStage.weeks.length) {
        state.openWeekId = targetStage.weeks[0].weekId;
      }
      saveState();
      renderWeeklyRoadmap();
    });
  });

  // Stage Banner
  document.getElementById("stage-banner").innerHTML = `
    <div class="stage-banner-title">${stage.badge} — ${stage.title}</div>
    <p class="stage-banner-goal">🎯 ${stage.goal}</p>
  `;

  // Weeks Accordion
  const accEl = document.getElementById("weeks-accordion");
  const tabLabelMap = {
    "view-write": "✍️ Mở tab Viết",
    "view-speak": "🎙️ Mở tab Nói",
    "view-vocab": "🃏 Mở Từ vựng",
    "view-quiz": "🎯 Làm Quiz"
  };

  accEl.innerHTML = stage.weeks
    .map((w) => {
      const isOpen = state.openWeekId === w.weekId;
      const hasDetailed = Array.isArray(w.lessons) && w.lessons.length > 0;
      let progText = "";
      let isWeekDone = false;

      if (hasDetailed) {
        const doneCount = w.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
        progText = `${doneCount}/${w.lessons.length}`;
        isWeekDone = doneCount === w.lessons.length;
      } else {
        isWeekDone = state.completedLessons.includes(w.weekId);
        progText = isWeekDone ? "✓ Xong" : "5 buổi";
      }

      const bodyHtml = hasDetailed
        ? w.lessons
            .map((l) => {
              const done = state.completedLessons.includes(l.id);
              return `
              <div class="lesson-item ${done ? "done" : ""}">
                <div class="lesson-top-row">
                  <span class="lesson-num-badge">Buổi ${l.num} · ${l.skill}</span>
                  ${l.review3 ? `<span class="lesson-milestone">⭐ Kiểm tra 3 buổi</span>` : ""}
                  ${l.review12 ? `<span class="lesson-milestone eval12">📊 Đánh giá 12 buổi</span>` : ""}
                </div>
                <div class="lesson-title">${l.title}</div>
                <p class="lesson-goal">${l.goal}</p>
                <div class="lesson-source">📚 Nguồn đối chứng: ${l.source}</div>
                <div class="lesson-actions">
                  <button class="btn-jump-tab" data-jump-tab="${l.tab}">${tabLabelMap[l.tab] || "Bắt đầu"}</button>
                  <button class="btn-lesson-done" data-done-id="${l.id}" data-xp="20">${done ? "✓ Đã xong" : "Đánh dấu xong (+20 XP)"}</button>
                </div>
              </div>`;
            })
            .join("")
        : `
          <div class="lesson-item ${isWeekDone ? "done" : ""}">
            <p class="lesson-goal" style="color:var(--text);font-weight:600;">${w.summary}</p>
            <div class="lesson-source">📚 Sách gốc D:\\1. ENGLISH: ${w.source}</div>
            <div class="lesson-actions">
              <button class="btn-jump-tab" data-jump-tab="view-write">✍️ Viết AI</button>
              <button class="btn-jump-tab" data-jump-tab="view-speak">🎙️ Nói AI</button>
              <button class="btn-lesson-done" data-done-id="${w.weekId}" data-xp="50">${isWeekDone ? "✓ Xong tuần" : "Hoàn thành tuần (+50 XP)"}</button>
            </div>
          </div>`;

      return `
        <div class="week-box ${isOpen ? "open" : ""}">
          <button class="week-header" data-toggle-week="${w.weekId}">
            <div class="week-header-left">
              <span class="week-num-tag">Tuần ${w.weekNum}</span>
              <span class="week-title-text">${w.title}</span>
            </div>
            <div class="week-header-right">
              <span class="week-prog-pill ${isWeekDone ? "done" : ""}">${progText}</span>
              <span class="week-chevron">▼</span>
            </div>
          </button>
          <div class="week-body">${bodyHtml}</div>
        </div>`;
    })
    .join("");

  accEl.querySelectorAll("[data-toggle-week]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wid = btn.dataset.toggleWeek;
      state.openWeekId = state.openWeekId === wid ? "" : wid;
      saveState();
      renderWeeklyRoadmap();
    });
  });

  accEl.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
  });

  accEl.querySelectorAll("[data-done-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.doneId;
      const xp = parseInt(btn.dataset.xp || "20", 10);
      if (state.completedLessons.includes(id)) {
        state.completedLessons = state.completedLessons.filter((x) => x !== id);
        saveState();
        renderWeeklyRoadmap();
      } else {
        state.completedLessons.push(id);
        addProgress(xp, `🎉 Tuyệt vời! Hoàn thành tiến độ lộ trình (+${xp} XP)!`);
        renderWeeklyRoadmap();
      }
    });
  });
}

function renderAll() {
  initWritingLab();
  initSpeakingLab();
  renderDashboard();
  renderWeeklyRoadmap();
  renderFlashcard();
  renderQuiz();
  renderPronunciation();
  renderRoadmap();
}

renderAll();
