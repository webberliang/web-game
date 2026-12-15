/* 遊戲引擎：場景、選項、上下頁、回顧、寫信讀信、翻書、鋼琴、結尾。劇本在 story.js。 */

const ICONS = { idcard: "▣", notebook: "▤", household: "▤", document: "▤", piano: "♬", radio: "◉", poster: "▮", letter19: "✉", arrestNews: "▤", returned: "✉", burned: "♨", satchel: "▣", bible: "✚", writtenLetter: "✉", cradle: "✦", photo: "▣", execNews: "▤", note: "✎", weddingPhoto: "▣", altar: "▣", letterBundle: "✉" };
const SHORT = { idcard: "身分證", notebook: "筆記本", household: "戶口名簿", document: "公文", piano: "鋼琴", radio: "收音機", poster: "", letter19: "第十九封信", arrestNews: "舊報紙", returned: "被退回的信", burned: "燒掉的信", satchel: "小皮包", bible: "聖經", writtenLetter: "寫好的信", cradle: "搖籃裡的光兒", photo: "光兒的相片", execNews: "槍決報紙", note: "字條", weddingPhoto: "結婚照", altar: "靈堂照", letterBundle: "家書" };

const $ = (s) => document.querySelector(s);
const el = {
  title: $("#titleScreen"), game: $("#game"), sceneBox: $("#sceneBox"), stage: $("#stage"), art: $("#sceneArt"), hotspots: $("#hotspots"),
  rain: $("#rain"), fx: $("#fxLayer"), badgeDate: $("#badgeDate"), badgeTime: $("#badgeTime"), badgeWeather: $("#badgeWeather"),
  chapter: $("#chapter"), location: $("#location"), tapHint: $("#tapHint"), mail: $("#mailNotice"), mailFrom: $("#mailFrom"), mailTitle: $("#mailTitle"),
  narrative: $("#narrative"), choices: $("#choices"), gate: $("#gateHint"), scroll: $("#storyScroll"), pageTurn: $("#pageTurn"),
  prev: $("#prevPage"), next: $("#nextPage"), pageNo: $("#pageNo"), letterCount: $("#letterCount"), sound: $("#soundButton"),
  toast: $("#toast")
};

/* ---------- 狀態與上下頁 ---------- */
const fresh = () => ({ node: "n1", flags: {}, log: [], letters: [], eggs: [], finalNote: "" });
let S = fresh();
let past = [];
let future = [];
let busy = false;
let currentScene = null;

const snapshot = () => JSON.stringify(S);
const restore = (json) => { S = JSON.parse(json); };

function toast(text, ms = 3200) {
  el.toast.textContent = text;
  el.toast.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.toast.classList.remove("show"), ms);
}

function addEgg(id, text) {
  if (!S.eggs.includes(id)) S.eggs.push(id);
  toast(text, 4200);
}

/* ---------- 場景佈局：舞台維持 10:7，並隨劇情把鏡頭移向重點物件 ---------- */
// 直式手機：整張圖放在上下兩條資訊帶之間；其他螢幕：最多只裁掉左右 12%，其餘留黑邊。
const PORTRAIT = window.matchMedia("(max-width: 759px) and (orientation: portrait)");
const MAX_CROP = () => (window.innerWidth >= 760 && window.innerHeight >= 600 ? 0.22 : 0.12);
function layoutStage(focusX = 50) {
  const W = el.sceneBox.clientWidth, H = el.sceneBox.clientHeight;
  const portrait = PORTRAIT.matches;
  const top = portrait ? 62 : 0, bottom = portrait ? 50 : 0;
  const h = H - top - bottom;
  const s = Math.min(Math.max(W / ART_W, h / ART_H), W / (ART_W * (1 - MAX_CROP())));
  const sw = ART_W * s, sh = ART_H * s;
  const offX = Math.min(Math.max(focusX / 100 * sw - W / 2, 0), sw - W);
  el.stage.style.width = `${sw}px`;
  el.stage.style.height = `${sh}px`;
  el.stage.style.transform = `translate(${-offX}px, ${top + (h - sh) / 2}px)`;
}
PORTRAIT.addEventListener?.("change", () => layoutStage(lastFocus));
let lastFocus = 50;
window.addEventListener("resize", () => layoutStage(lastFocus));

/* ---------- 繪製 ---------- */
function render({ sceneChanged = true } = {}) {
  const node = NODES[S.node];
  const scene = SCENES[node.scene];
  document.body.dataset.mood = node.mood || "calm";
  document.body.dataset.route = routeOf();
  el.chapter.textContent = node.chapter;
  el.location.textContent = node.label || scene.label;
  const [d, t, w] = node.badge || ["", "", ""];
  el.badgeDate.textContent = d; el.badgeTime.textContent = `${weekday(d)}・${t}`; el.badgeWeather.textContent = w;
  el.narrative.textContent = node.text;
  el.narrative.classList.remove("text-in"); void el.narrative.offsetWidth; el.narrative.classList.add("text-in");
  el.rain.style.opacity = node.rain || 0;
  Sound.setMood(node.mood || "calm");
  Sound.setRain(node.rain || 0);

  if (sceneChanged || currentScene !== node.scene) {
    currentScene = node.scene;
    el.art.innerHTML = `<svg viewBox="0 0 ${ART_W} ${ART_H}" preserveAspectRatio="none" role="presentation">${scene.art}<g id="watcherSlot"></g></svg>`;
  }

  // 物件標籤
  el.hotspots.replaceChildren();
  const xs = [];
  (val(node.hotspots) || []).forEach((id) => {
    const p = (SCENE_POS[node.scene] || {})[id];
    if (!p) return;
    xs.push(p[0]);
    const b = document.createElement("button");
    b.type = "button";
    const secret = id === "poster";
    b.className = `hotspot${secret ? " hotspot-secret" : ""}${S.eggs.includes(id) || seen.includes(id) ? " hotspot-seen" : ""}`;
    b.style.left = `${p[0]}%`; b.style.top = `${p[1]}%`;
    b.innerHTML = `<span class="hotspot-icon" aria-hidden="true"></span><span class="hotspot-label"></span>`;
    b.querySelector(".hotspot-icon").textContent = ICONS[id] || "◆";
    b.querySelector(".hotspot-label").textContent = SHORT[id] || "";
    b.setAttribute("aria-label", `查看${ITEMS[id].title}`);
    b.addEventListener("click", () => showItem(id));
    el.hotspots.append(b);
  });
  // 窗戶彩蛋
  const win = WINDOWS[node.scene];
  if (win) {
    const [x, y, w2, h] = win;
    const b = document.createElement("button");
    b.type = "button"; b.className = "window-hit";
    b.style.left = `${x / ART_W * 100}%`; b.style.top = `${y / ART_H * 100}%`; b.style.width = `${w2 / ART_W * 100}%`; b.style.height = `${h / ART_H * 100}%`;
    b.setAttribute("aria-label", "看看窗外");
    b.addEventListener("click", () => peekWindow(win));
    el.hotspots.append(b);
  }
  el.tapHint.hidden = !xs.length;
  lastFocus = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 50;
  layoutStage(lastFocus);

  // 信件通知：讀完才能繼續
  const pending = pendingLetters(node);
  const waiting = pending.length > 0;
  el.mail.hidden = !waiting;
  if (waiting) {
    el.mailTitle.textContent = pending.length > 1 ? `還有 ${pending.length} 封信` : "收到一封信";
    el.mailFrom.textContent = node.letterFrom || (LETTERS[pending[0]].postmark || "").replace("\n", " ");
    el.mail.classList.remove("in"); void el.mail.offsetWidth; el.mail.classList.add("in");
  }
  const gated = node.gate && !S.flags[node.gate.flag];
  el.gate.hidden = !(waiting || gated);
  el.gate.textContent = gated ? node.gate.hint : "先拆開剛送到的信，再繼續。";

  // 選項
  el.choices.replaceChildren();
  node.choices.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "choice"; b.disabled = waiting || gated;
    b.innerHTML = `<span class="choice-number">${i + 1}</span><span class="choice-text"></span><span class="choice-arrow" aria-hidden="true">›</span>`;
    b.querySelector(".choice-text").textContent = c.text;
    if (c.route) b.insertAdjacentHTML("beforeend", `<span class="choice-route" title="這個選擇會影響故事走向">◆ 影響走向</span>`);
    b.addEventListener("click", () => choose(c));
    el.choices.append(b);
  });

  if (gated) {
    const a = document.createElement("button");
    a.type = "button"; a.className = "choice choice-action";
    a.innerHTML = `<span class="choice-number">♬</span><span class="choice-text"></span><span class="choice-arrow" aria-hidden="true">›</span>`;
    a.querySelector(".choice-text").textContent = node.gate.text;
    a.addEventListener("click", () => showItem(node.gate.item));
    el.choices.prepend(a);
  }
  el.prev.disabled = !past.length;
  el.next.disabled = !future.length;
  el.pageNo.textContent = `第 ${past.length + 1} 頁`;
  el.letterCount.textContent = S.letters.length;
  el.scroll.scrollTop = 0;
}

const seen = []; // 查看過的物件（不隨上一頁倒回）

// 1950 年的星期
function weekday(md) {
  const m = /^(\d+)\/(\d+)$/.exec(md || "");
  return m ? `週${"日一二三四五六"[new Date(1950, m[1] - 1, m[2]).getDay()]}` : "";
}
const val = (v) => (typeof v === "function" ? v(S) : v);
function pendingLetters(node) {
  const v = val(node.letterIn);
  return (Array.isArray(v) ? v : v ? [v] : []).filter((id) => !S.letters.includes(id));
}

function routeOf() {
  const f = S.flags;
  if (!f.p7) return "";
  if (!(f.p5 === "b" && f.p7 === "b")) return "red";
  if (S.node === "n19o" || S.node === "n20o") return "orange";
  if (S.node === "n19g" || S.node === "n20g") return "green";
  return "blue";
}

/* ---------- 選擇與過場 ---------- */
async function choose(choice) {
  if (busy) return;
  if (choice.write) {
    const ok = await writeLetter(choice.write);
    if (!ok) return;
  }
  busy = true;
  past.push(snapshot());
  future = [];
  const node = NODES[S.node];
  S.log.push({ node: S.node, chapter: node.chapter, text: node.text, choice: choice.text, route: routeOf() });
  Object.assign(S.flags, choice.set || {});
  const next = typeof choice.next === "function" ? choice.next(S) : choice.next;
  if (choice.fx) await runFx(choice.fx);
  if (next === "end") { busy = false; startEnding(node.ending); return; }
  S.node = next;
  turnPage("forward");
  render();
  enterFx(NODES[next].fx);
  busy = false;
}

function turnPage(dir) {
  Sound.play("page");
  el.pageTurn.className = "page-turn";
  void el.pageTurn.offsetWidth;
  el.pageTurn.classList.add(dir === "back" ? "turn-back" : "turn");
}

el.prev.addEventListener("click", goBack);
el.next.addEventListener("click", goForward);
function goBack() {
  if (!past.length || busy) return;
  future.push(snapshot());
  restore(past.pop());
  turnPage("back");
  render();
}
function goForward() {
  if (!future.length || busy) return;
  past.push(snapshot());
  restore(future.pop());
  turnPage("forward");
  render();
}

function fullFx(cls, total, switchAt) {
  const d = document.createElement("div");
  d.className = `full-fx ${cls}`;
  document.body.append(d);
  setTimeout(() => d.remove(), total);
  return new Promise((r) => setTimeout(r, switchAt));
}

function runFx(name) {
  switch (name) {
    case "blink": return fullFx("fx-blink", 2000, 900);
    case "sleep": return fullFx("fx-sleep", 2400, 1100);
    case "blackout": Sound.play("heart"); return fullFx("fx-blackout", 4200, 2600);
    case "flash": Sound.play("shutter"); return fullFx("fx-flash", 900, 350);
    case "burn": {
      Sound.play("fire");
      el.fx.className = "fx-layer fx-burn"; setTimeout(() => (el.fx.className = "fx-layer"), 2400);
      return new Promise((r) => setTimeout(r, 1800));
    }
    case "envelope": Sound.play("envelope"); return new Promise((r) => setTimeout(r, 250));
    case "lullaby": Sound.play("lullaby"); return fullFx("fx-sleep", 2400, 1100);
    case "page": Sound.play("page"); return Promise.resolve();
    default: return Promise.resolve();
  }
}

function enterFx(name) {
  if (name === "knock") {
    setTimeout(() => { Sound.play("knock"); shake(); }, 500);
  } else if (name === "broadcast") {
    setTimeout(() => { Sound.broadcast(14); toast("不知道哪戶人家的收音機開著，雜訊裡傳來莊嚴的樂聲。"); }, 900);
  } else if (name === "shake") {
    setTimeout(() => { Sound.play("sting"); shake(); }, 600);
  }
}
function shake() {
  el.sceneBox.classList.remove("shake"); void el.sceneBox.offsetWidth; el.sceneBox.classList.add("shake");
}

/* ---------- 窗外的人（彩蛋） ---------- */
function peekWindow(win) {
  const slot = document.querySelector("#watcherSlot");
  if (!slot || slot.childElementCount) return;
  slot.innerHTML = watcherSvg(win);
  Sound.play("sting");
  addEgg("window", "窗外……好像有人一直在看著這裡。");
  setTimeout(() => { slot.innerHTML = ""; }, 3600);
}

/* ---------- 物件 ---------- */
function showItem(id) {
  const item = ITEMS[id];
  if (!item.special && !seen.includes(id)) seen.push(id);
  document.querySelector(`.hotspot[aria-label="查看${item.title}"]`)?.classList.add("hotspot-seen");
  if (item.special === "piano") return openPiano();
  if (item.special === "radio") { Sound.broadcast(12); addEgg("radio", "收音機裡，雜訊之間傳來莊嚴的樂聲，卻走了調。"); return; }
  if (item.special === "poster") { addEgg("poster", "「保密防諜，人人有責。」那幾年，這句話貼滿了每一個街角。"); return; }
  if (item.letter) return openLetter(item.letter, "view", item.title);
  openBook(item);
}

const book = { item: null, page: 0 };
const bookDialog = $("#bookDialog");
function openBook(item) {
  book.item = item; book.page = 0;
  $("#bookTitle").textContent = item.title;
  const slot = $("#photoSlot");
  slot.innerHTML = ""; slot.className = "photo-slot";
  document.querySelector(".photo-hint")?.remove();
  drawBookPage();
  const b = $("#book"); b.classList.remove("opening"); void b.offsetWidth; b.classList.add("opening");
  bookDialog.showModal();
  Sound.play("page");
  // 史料圖片優先；沒有的話用插畫
  const photos = item.images?.length
    ? item.images.map((src) => `<img src="${src}" alt="${item.title}（史料圖片）"><span class="photo-cap">史料</span>`)
    : item.photo ? [PHOTOS[item.photo]] : [];
  if (photos.length) {
    slot.innerHTML = photos.map((inner, i) => `<button type="button" class="photo" style="--i:${i}" aria-label="放大照片">${inner}</button>`).join("");
    slot.insertAdjacentHTML("afterend", `<span class="photo-hint">點照片可以放大</span>`);
    setTimeout(() => { slot.classList.add("out"); Sound.play("envelope"); }, 750);
  }
}
function drawBookPage() {
  const pages = book.item.pages;
  $("#bookText").textContent = pages[book.page];
  $("#bookFolio").textContent = `${book.page + 1} / ${pages.length}`;
  $("#bookPrev").disabled = book.page === 0;
  $("#bookNext").disabled = book.page === pages.length - 1;
}
function flipBook(dir) {
  const n = book.page + dir;
  if (n < 0 || n >= book.item.pages.length) return;
  const leaf = $("#flipLeaf");
  leaf.className = "flip-leaf"; void leaf.offsetWidth;
  leaf.classList.add(dir > 0 ? "flip-next" : "flip-prev");
  Sound.play("page");
  setTimeout(() => { book.page = n; drawBookPage(); }, 260);
}
$("#photoSlot").addEventListener("click", (e) => {
  const ph = e.target.closest(".photo");
  if (!ph) return;
  const zoom = $("#zoomBox");
  zoom.innerHTML = ph.innerHTML;
  zoom.hidden = false;
  Sound.play("page");
});
$("#zoomBox").addEventListener("click", (e) => { e.currentTarget.hidden = true; });
bookDialog.addEventListener("close", () => { $("#zoomBox").hidden = true; });
$("#bookPrev").addEventListener("click", () => flipBook(-1));
$("#bookNext").addEventListener("click", () => flipBook(1));

/* ---------- 信件：讀信、寫信 ---------- */
const letterDialog = $("#letterDialog");
const L = { id: null, mode: null, shown: 0, resolve: null, done: false };

function setupLetter(id, mode) {
  const data = LETTERS[id];
  Object.assign(L, { id, mode, shown: 0, done: false });
  const env = $("#envelope");
  env.className = `envelope mode-${mode}`;
  $("#letterHead").textContent = `${data.title}｜${data.from} → ${data.to}`;
  $("#envStamp").textContent = data.postmark ? `${data.postmark}\n檢查訖` : "臺南";
  $("#envTo").textContent = `${data.to} 收`;
  const lines = $("#letterLines");
  lines.replaceChildren(...data.lines.map((t) => { const p = document.createElement("p"); p.textContent = t; return p; }));
  $("#freeLine").hidden = true;
  $("#freeText").value = "";
}

function openLetter(id, mode = "view") {
  setupLetter(id, mode);
  const action = $("#letterAction");
  if (mode === "read") {
    $("#letterHint").textContent = "點信封，拆開來讀。";
    action.textContent = "拆開信封";
  } else {
    $("#envelope").classList.add("opened", "reading");
    [...$("#letterLines").children].forEach((p) => p.classList.add("shown"));
    $("#letterHint").textContent = "";
    action.textContent = "收好";
  }
  letterDialog.showModal();
  return new Promise((r) => { L.resolve = r; });
}

function writeLetter(id) {
  setupLetter(id, "write");
  $("#envelope").classList.add("opened", "reading");
  $("#letterHint").textContent = "點信紙，一筆一筆寫下去。";
  $("#letterAction").textContent = "落筆";
  letterDialog.showModal();
  return new Promise((r) => { L.resolve = r; });
}

function letterStep() {
  if (L.done) return;
  const data = LETTERS[L.id];
  const env = $("#envelope");
  if (L.mode === "read" && !env.classList.contains("opened")) {
    Sound.play("envelope");
    env.classList.add("opened");
    setTimeout(() => {
      env.classList.add("reading");
      [...$("#letterLines").children].forEach((p, i) => setTimeout(() => p.classList.add("shown"), 120 * i));
    }, 900);
    $("#letterHint").textContent = "";
    $("#letterAction").textContent = "收進信匣";
    return;
  }
  if (L.mode === "write") {
    const ps = [...$("#letterLines").children];
    if (L.shown < ps.length) {
      ps[L.shown].classList.add("shown", "writing");
      ps[L.shown].scrollIntoView({ block: "nearest", behavior: "smooth" });
      L.shown += 1;
      Sound.play("pen");
      if (L.shown === ps.length) {
        if (data.freeLine) { $("#freeLine").hidden = false; }
        $("#letterAction").textContent = L.id === "final" ? "輕輕放在靈前" : "封好信封";
        $("#letterHint").textContent = "寫完了。";
      }
      return;
    }
    // 封信
    if (L.id === "final") S.finalNote = $("#freeText").value.trim();
    L.done = true;
    env.classList.add("sealing");
    Sound.play("envelope");
    setTimeout(() => letterDialog.close(), 1100);
    return;
  }
  L.done = true;
  letterDialog.close();
}
$("#letterAction").addEventListener("click", letterStep);
$("#letterPaper").addEventListener("click", (e) => {
  if (L.mode === "write" && L.shown < LETTERS[L.id].lines.length && !e.target.closest("#freeLine")) letterStep();
});
$("#envelope").addEventListener("click", (e) => { if (L.mode === "read" && !e.currentTarget.classList.contains("opened")) letterStep(); });
letterDialog.addEventListener("close", () => {
  const done = L.done || L.mode === "view";
  if (L.mode === "write" && done && !S.letters.includes(L.id) && L.id !== "final") S.letters.push(L.id);
  if (L.mode === "read") {
    if (!S.letters.includes(L.id)) S.letters.push(L.id);
    render({ sceneChanged: false });
  }
  if (L.resolve) { L.resolve(done); L.resolve = null; }
});

el.mail.addEventListener("click", () => {
  const node = NODES[S.node];
  el.mail.hidden = true;
  openLetter(pendingLetters(node)[0], "read");
});

/* ---------- 鋼琴 ---------- */
const pianoDialog = $("#pianoDialog");
const KEYS = [
  { n: "C", f: 261.63, k: "a" }, { n: "C#", f: 277.18, k: "w", black: true }, { n: "D", f: 293.66, k: "s" }, { n: "D#", f: 311.13, k: "e", black: true },
  { n: "E", f: 329.63, k: "d" }, { n: "F", f: 349.23, k: "f" }, { n: "F#", f: 369.99, k: "t", black: true }, { n: "G", f: 392.0, k: "g" },
  { n: "G#", f: 415.3, k: "y", black: true }, { n: "A", f: 440.0, k: "h" }, { n: "A#", f: 466.16, k: "u", black: true }, { n: "B", f: 493.88, k: "j" },
  { n: "C5", f: 523.25, k: "k" }
];
// 《歡樂頌》（貝多芬，公共領域）—— 婚禮上彈的曲子
const MELODY = ["E", "E", "F", "G", "G", "F", "E", "D", "C", "C", "D", "E", "E", "D", "D"];
const JIANPU = { C: "1", D: "2", E: "3", F: "4", G: "5", A: "6", B: "7" };
let mPos = 0;
let autoTimer = null;
function autoPlay() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => {
    if (!pianoDialog.open || mPos >= MELODY.length) { clearInterval(autoTimer); return; }
    pressKey(KEYS.find((k) => k.n === MELODY[mPos]));
  }, 420);
}
$("#pianoAuto").addEventListener("click", autoPlay);
pianoDialog.addEventListener("close", () => { clearInterval(autoTimer); Sound.duck(false); });
function openPiano() {
  mPos = 0;
  const wrap = $("#keys");
  wrap.replaceChildren();
  let white = 0;
  KEYS.forEach((key) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = key.black ? "key black" : "key white";
    b.dataset.note = key.n;
    b.setAttribute("aria-label", key.n);
    if (key.black) b.style.left = `calc(${white} * (100% / 8) - 3.2%)`;
    else white += 1;
    b.innerHTML = `<span>${key.k.toUpperCase()}</span>`;
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); pressKey(key); });
    wrap.append(b);
  });
  drawScore();
  Sound.duck(true);
  pianoDialog.showModal();
}
function drawScore() {
  $("#pianoScore").innerHTML = MELODY.map((n, i) => `<span class="${i < mPos ? "done" : i === mPos ? "now" : ""}">${JIANPU[n]}</span>`).join("");
  document.querySelectorAll(".key").forEach((k) => k.classList.toggle("glow", k.dataset.note === MELODY[mPos]));
}
function pressKey(key) {
  Sound.resume();
  Sound.piano(key.f, { vel: 0.7 });
  const b = document.querySelector(`.key[data-note="${key.n}"]`);
  b?.classList.add("down"); setTimeout(() => b?.classList.remove("down"), 160);
  if (mPos < MELODY.length && key.n === MELODY[mPos]) {
    mPos += 1; drawScore();
    if (mPos === MELODY.length) {
      setTimeout(() => { Sound.play("applause"); toast("掌聲響起。曲子彈完了。"); }, 500);
      S.flags.piano = true;
      setTimeout(() => { pianoDialog.close(); render({ sceneChanged: false }); }, 1800);
    }
  }
}
document.addEventListener("keydown", (e) => {
  if (!pianoDialog.open || e.repeat) return;
  const key = KEYS.find((k) => k.k === e.key.toLowerCase());
  if (key) pressKey(key);
});

/* ---------- 回顧（劇情／選項紀錄／信匣） ---------- */
const reviewDialog = $("#reviewDialog");
const ROUTE_NAME = { red: "紅", blue: "藍", orange: "橘", green: "綠" };
function openReview(tab = "story") {
  setTab(tab);
  reviewDialog.showModal();
}
function setTab(tab) {
  document.querySelectorAll(".tabs [data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
  const body = $("#reviewBody");
  body.replaceChildren();
  if (tab === "story") {
    S.log.forEach((e) => {
      const div = document.createElement("div"); div.className = "log-entry";
      div.innerHTML = `<p class="log-chapter"></p><p class="log-text"></p><p class="log-choice"></p>`;
      div.querySelector(".log-chapter").textContent = e.chapter;
      div.querySelector(".log-text").textContent = e.text;
      div.querySelector(".log-choice").textContent = `→ ${e.choice}`;
      body.append(div);
    });
    const now = document.createElement("div"); now.className = "log-entry log-now";
    now.innerHTML = `<p class="log-chapter"></p><p class="log-text"></p>`;
    now.querySelector(".log-chapter").textContent = `${NODES[S.node].chapter}（目前）`;
    now.querySelector(".log-text").textContent = NODES[S.node].text;
    body.append(now);
    setTimeout(() => (body.scrollTop = body.scrollHeight), 30);
  } else if (tab === "choices") {
    if (!S.log.length) { body.innerHTML = `<p class="empty">還沒有做出任何選擇。</p>`; return; }
    const ol = document.createElement("ol"); ol.className = "choice-log";
    S.log.forEach((e) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="cl-chapter"></span><span class="cl-text"></span>`;
      li.querySelector(".cl-chapter").textContent = e.chapter + (e.route ? `・${ROUTE_NAME[e.route]}線` : "");
      li.querySelector(".cl-text").textContent = e.choice;
      if (e.route) li.dataset.route = e.route;
      ol.append(li);
    });
    body.append(ol);
  } else if (tab === "items") {
    if (!seen.length) { body.innerHTML = `<p class="empty">還沒有查看過任何物件。點選畫面中的標籤就能查看。</p>`; return; }
    const grid = document.createElement("div"); grid.className = "item-grid";
    seen.forEach((iid) => {
      const it = ITEMS[iid];
      const b = document.createElement("button"); b.type = "button"; b.className = "item-chip";
      const thumb = it.images?.length ? `<img src="${it.images[0]}" alt="">` : `<span class="item-icon">${ICONS[iid] || "◆"}</span>`;
      b.innerHTML = `${thumb}<span class="item-name"></span>${it.images?.length ? `<span class="item-tag">史料</span>` : ""}`;
      b.querySelector(".item-name").textContent = it.title;
      b.addEventListener("click", () => { reviewDialog.close(); showItem(iid); });
      grid.append(b);
    });
    body.append(grid);
  } else {
    if (!S.letters.length) { body.innerHTML = `<p class="empty">信匣還是空的。</p>`; return; }
    S.letters.forEach((lid) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "letter-chip";
      const d = LETTERS[lid];
      b.textContent = `✉ ${d.title}　${d.from} → ${d.to}`;
      b.addEventListener("click", () => { reviewDialog.close(); openLetter(lid, "view"); });
      body.append(b);
    });
  }
}
document.querySelectorAll(".tabs [data-tab]").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
$("#reviewButton").addEventListener("click", () => openReview("story"));
$("#letterboxButton").addEventListener("click", () => openReview("letters"));

/* ---------- 共用：關閉、聲音、鍵盤 ---------- */
document.querySelectorAll("dialog").forEach((d) => {
  d.querySelector("[data-close]")?.addEventListener("click", () => d.close());
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
});
el.sound.addEventListener("click", () => {
  Sound.setEnabled(!Sound.enabled);
  el.sound.textContent = Sound.enabled ? "聲音・開" : "聲音・關";
  el.sound.setAttribute("aria-pressed", String(Sound.enabled));
});
document.addEventListener("keydown", (e) => {
  if (document.querySelector("dialog[open]") || el.game.hidden || e.repeat) return;
  if (/^[1-3]$/.test(e.key)) document.querySelectorAll(".choice")[Number(e.key) - 1]?.click();
  else if (e.key === "ArrowLeft") goBack();
  else if (e.key === "ArrowRight") goForward();
  else if (e.key.toLowerCase() === "r") openReview("story");
});

/* ---------- 結尾：黑幕、那句話、片尾名單 ---------- */
const endingEl = $("#ending");
function startEnding(route) {
  const end = ENDINGS[route] || ENDINGS.red;
  Sound.stopBroadcast();
  Sound.setRain(0);
  Sound.setMood("ending");
  endingEl.hidden = false;
  endingEl.className = "ending";
  $("#endingActions").hidden = true;
  $("#quoteText").textContent = QUOTE.text;
  $("#quoteBy").textContent = QUOTE.by;
  const roll = $("#creditsRoll");
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  roll.innerHTML = `
    <p class="cr-ending">${esc(end.name)}</p>
    <p class="cr-note">${esc(end.note)}</p>
    ${S.finalNote ? `<p class="cr-final">你寫給阿貴的話<br>「${esc(S.finalNote)}」</p>` : ""}
    <h2 class="cr-title">家書裡的名字</h2>
    ${CREDITS.map((c) => `<div class="cr-row"><span>${esc(c.role)}</span>${c.names.map((n) => `<b>${esc(n)}</b>`).join("")}</div>`).join("")}
    <h3 class="cr-sub">你的選擇</h3>
    <ol class="cr-choices">${S.log.map((e) => `<li><span>${esc(e.chapter)}</span>${esc(e.choice)}</li>`).join("")}</ol>
    <p class="cr-dedication">謹以此作，紀念白色恐怖時期的受難者，<br>以及那些一直在等信的家人。</p>`;
  roll.style.animation = "none";
  requestAnimationFrame(() => endingEl.classList.add("show-quote"));
  clearTimeout(startEnding.t1); clearTimeout(startEnding.t2);
  startEnding.t1 = setTimeout(() => {
    endingEl.classList.add("show-credits");
    const h = roll.scrollHeight + $("#credits").clientHeight;
    roll.style.animation = `roll ${Math.max(28, h / 38)}s linear forwards`;
  }, 8000);
  roll.onanimationend = finishCredits;
}
function finishCredits() {
  clearTimeout(startEnding.t1);
  endingEl.classList.add("show-credits", "credits-done");
  $("#creditsRoll").style.animation = "none";
  $("#endingActions").hidden = false;
}
$("#skipCredits").addEventListener("click", finishCredits);
$("#restartButton").addEventListener("click", () => {
  endingEl.hidden = true;
  S = fresh(); past = []; future = []; seen.length = 0;
  render();
});
$("#endingReview").addEventListener("click", () => openReview("choices"));

/* ---------- 開始 ---------- */
$("#startButton").addEventListener("click", () => {
  Sound.resume();
  Sound.play("page");
  el.title.classList.add("leaving");
  setTimeout(() => { el.title.hidden = true; }, 900);
  el.game.hidden = false;
  render();
});
