/* ================= ตั้งค่าตรงนี้ ================= */
const CONFIG = {
  password: "30062000",      // ← รหัสเข้าเว็บ
  hintCode: "1111",          // ← รหัสดู Hint (ที่จะบอกเองหลังหอมแก้ม)
  hint: "เป็นวันที่ วัน/เดือน/ปี ค.ศ. รวม 8 ตัว", // ← คำใบ้ที่จะโชว์
  mePhoto: "images/me.jpg",  // ← รูปเราในหน้าขอเป็นแฟน
};

// รูปใน timeline: เอาไฟล์รูปใส่โฟลเดอร์ images แล้วแก้ชื่อไฟล์/ข้อความตรงนี้
// เพิ่มหรือลบแถวได้ตามจำนวนรูป
const TIMELINE = [
  { img: "images/1.jpg", date: "ไอติมคนละโคน",      text: "แดดดีๆ กับรถไอติมน่ารักๆ" },
  { img: "images/2.jpg", date: "เซลฟี่ใต้ร่ม",        text: "ฟ้าสวยนะ แต่คนข้างๆ สวยกว่า" },
  { img: "images/3.jpg", date: "มื้อ Fish & Chips",  text: "ยิ้มนี้อร่อยกว่าของในจานอีก" },
  { img: "images/4.jpg", date: "ไปดูปลากัน",         text: "ปลามีเป็นสิบ แต่มองอยู่คนเดียว" },
  { img: "images/5.jpg", date: "จานใหญ่มากกก",      text: "แต่ยิ้มใหญ่กว่า" },
  { img: "images/6.jpg", date: "ซบกันแป๊บนึง",       text: "รูปนี้ดูกี่ทีก็ยิ้มตาม" },
  { img: "images/7.jpg", date: "สวยเฉยเลย",         text: "ท่าเท้าคางนี้คือยอมแล้ว" },
  { img: "images/8.jpg", date: "โหมดหน้างอ",        text: "งอนแล้วก็ยังน่ารักอยู่ดี" },
];
/* ================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- เปลี่ยนหน้า (เลื่อน) ---------- */
let current = $(".screen.active");

function go(id) {
  const next = document.getElementById(id);
  if (!next || next === current) return;
  current.classList.remove("active");
  current.classList.add("left");
  current.setAttribute("aria-hidden", "true");
  next.classList.remove("left");
  next.classList.add("active");
  next.removeAttribute("aria-hidden");
  current = next;
  setTimeout(() => next.focus({ preventScroll: true }), 60);
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-go]");
  if (!b || b.disabled) return;
  if (b.classList.contains("choice")) {
    b.classList.add("picked");
    $$(".choice", b.parentElement).forEach((x) => (x.disabled = true));
    // ถ้ามีข้อความ (data-note) ให้โชว์ก่อนแล้วค่อยไปต่อ
    const note = b.dataset.note && $(".note", b.closest(".card"));
    if (note) note.textContent = b.dataset.note;
    setTimeout(() => go(b.dataset.go), note ? 1800 : 400);
  } else {
    go(b.dataset.go);
  }
});

/* ---------- หัวใจลอยพื้นหลัง ---------- */
const bg = $(".hearts-bg");
for (let i = 0; i < 18; i++) {
  const s = document.createElement("span");
  s.textContent = "♥";
  s.style.left = Math.random() * 100 + "%";
  s.style.fontSize = 12 + Math.random() * 22 + "px";
  s.style.opacity = (0.15 + Math.random() * 0.25).toFixed(2);
  s.style.animationDuration = 10 + Math.random() * 14 + "s";
  s.style.animationDelay = -Math.random() * 20 + "s";
  bg.appendChild(s);
}

function placeholder(path) {
  const d = document.createElement("div");
  d.className = "ph";
  d.innerHTML = "<span>📷</span><small></small>";
  d.querySelector("small").textContent = "ใส่รูปที่ " + path;
  return d;
}

/* ---------- 1. ใส่รหัส ---------- */
function shake(el) {
  el.classList.remove("shake");
  void el.offsetWidth; // เริ่ม animation ใหม่
  el.classList.add("shake");
}

// ปุ่มดู Hint → ต้องใส่รหัส Hint ก่อน
const hintBtn = $("#hintBtn");
const hintBox = $("#hintBox");
hintBtn.addEventListener("click", () => {
  const open = hintBox.hidden;
  hintBox.hidden = !open;
  hintBtn.setAttribute("aria-expanded", String(open));
  if (open && !$("#hintForm").hidden) $("#hintPass").focus();
});

$("#hintForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#hintPass");
  const err = $("#hintError");
  if (input.value.trim() === String(CONFIG.hintCode)) {
    err.textContent = "";
    $("#hintForm").hidden = true;
    $(".hint-msg").hidden = true;
    const t = $("#hintText");
    t.textContent = "Hint: " + CONFIG.hint;
    t.hidden = false;
  } else {
    shake(input);
    err.textContent = input.value ? "ยังไม่ได้หอมแก้มใช่มั้ย 😤" : "ใส่รหัสดู Hint ก่อนน้า";
    input.select();
  }
});

$("#lockForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#pass");
  const err = $("#lockError");
  if (input.value.trim() === String(CONFIG.password)) {
    $("#lockIcon").textContent = "🔓";
    err.textContent = "";
    input.blur();
    setTimeout(() => go("gallery"), 500);
  } else {
    shake($(".lock-card"));
    err.textContent = input.value ? "รหัสไม่ถูกน้า ลองใหม่อีกที" : "ใส่รหัสก่อนน้า";
    input.select();
  }
});

/* ---------- 2-3. Gallery timeline ---------- */
const gallery = $("#gallery");
const tl = $("#timeline");

TIMELINE.forEach((item, i) => {
  const li = document.createElement("li");
  li.className = "tl-item reveal " + (i % 2 ? "right" : "left");
  li.innerHTML = `
    <span class="tl-dot" aria-hidden="true"></span>
    <article class="tl-card">
      <div class="tl-photo"><img></div>
      <p class="tl-date"></p>
      <p class="tl-text"></p>
    </article>`;
  const img = $("img", li);
  img.alt = item.date;
  img.onerror = () => img.parentElement.replaceChildren(placeholder(item.img));
  img.src = item.img;
  $(".tl-date", li).textContent = item.date;
  $(".tl-text", li).textContent = item.text;
  tl.appendChild(li);
});

const reveals = $$("#gallery .reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      // โผล่ตัวนี้ + ตัวก่อนหน้าทั้งหมด (กันกรณีเลื่อนเร็วจนข้าม)
      const idx = reveals.indexOf(en.target);
      reveals.slice(0, idx + 1).forEach((el) => {
        el.classList.add("in");
        io.unobserve(el);
      });
    });
  },
  { root: gallery, threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
);
reveals.forEach((el) => io.observe(el));

// เส้น timeline แบบโค้งไปมา + ค่อยๆ วาดตามที่เลื่อน
const wrap = $(".timeline-wrap");
const basePath = $(".tl-base");
const drawPath = $(".tl-draw");
const heart = $(".tl-heart");
let pathLen = 0;
let samples = []; // [y, ความยาวเส้นถึงจุดนั้น]

function buildPath() {
  const W = wrap.clientWidth;
  const H = wrap.clientHeight;
  const items = $$(".tl-item", tl);
  if (!items.length || !H) return;
  const mobile = matchMedia("(max-width: 720px)").matches;

  // จุดกลมของแต่ละรูป (offset ไม่โดน transform ของ animation)
  const pts = items.map((li) => {
    const d = $(".tl-dot", li);
    return {
      x: li.offsetLeft + d.offsetLeft + d.offsetWidth / 2,
      y: li.offsetTop + d.offsetTop + d.offsetHeight / 2,
    };
  });
  const cx = pts[0].x;
  pts.push({ x: cx, y: H });

  // คอม: โค้งใหญ่ไปฝั่งที่ว่างของแต่ละแถว / มือถือ: คลื่นเล็กๆ ถี่ๆ
  const amp = mobile ? 11 : Math.min(120, W * 0.13);
  const wave = mobile ? 90 : Infinity;
  let side = 1;
  let d = `M ${cx} 0 L ${cx} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const y0 = pts[i].y;
    const h = pts[i + 1].y - y0;
    const n = Math.max(1, Math.round(h / wave));
    const step = h / n;
    for (let k = 0; k < n; k++) {
      const a = y0 + step * k;
      const b = a + step;
      const bx = cx + side * amp * (4 / 3);
      d += ` C ${bx} ${a + step * 0.25}, ${bx} ${b - step * 0.25}, ${cx} ${b}`;
      side = -side;
    }
  }
  basePath.setAttribute("d", d);
  drawPath.setAttribute("d", d);

  pathLen = drawPath.getTotalLength();
  drawPath.style.strokeDasharray = pathLen;
  samples = [];
  for (let l = 0; l < pathLen; l += 6) samples.push([drawPath.getPointAtLength(l).y, l]);
  samples.push([H, pathLen]);
  updateDraw();
}

function lengthAtY(y) {
  if (y <= samples[0][0]) return 0;
  const last = samples[samples.length - 1];
  if (y >= last[0]) return last[1];
  let lo = 0;
  let hi = samples.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid][0] <= y) lo = mid;
    else hi = mid;
  }
  const [y0, l0] = samples[lo];
  const [y1, l1] = samples[hi];
  return l0 + ((y - y0) / (y1 - y0 || 1)) * (l1 - l0);
}

function updateDraw() {
  if (!pathLen) return;
  const y = gallery.clientHeight * 0.6 - wrap.getBoundingClientRect().top;
  const len = lengthAtY(y);
  drawPath.style.strokeDashoffset = pathLen - len;
  const p = drawPath.getPointAtLength(len);
  heart.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`;
}

let drawQueued = false;
gallery.addEventListener(
  "scroll",
  () => {
    if (drawQueued) return;
    drawQueued = true;
    requestAnimationFrame(() => {
      drawQueued = false;
      updateDraw();
    });
  },
  { passive: true }
);

// สร้างเส้นใหม่ทุกครั้งที่ขนาดเปลี่ยน (รูปโหลดเสร็จ / ย่อขยายจอ)
new ResizeObserver(() => buildPath()).observe(wrap);

/* ---------- 4.2 ให้ดาว ---------- */
const stars = $$("#stars button");
const starText = ["", "1 ดาวเองหรอ 🥲", "2 ดาว ไม่เป็นไร...", "3 ดาว โอเคอยู่", "4 ดาว เกือบเต็มแล้ว!", "5 ดาว เย้ ขอบคุณน้า 💖"];
let rating = 0;
const paint = (n) => stars.forEach((s, i) => s.classList.toggle("on", i < n));

stars.forEach((s, i) => {
  s.addEventListener("mouseenter", () => paint(i + 1));
  s.addEventListener("click", () => {
    rating = i + 1;
    paint(rating);
    stars.forEach((x, j) => x.setAttribute("aria-checked", String(j === i)));
    $("#starLabel").textContent = starText[rating];
    $("#starNext").disabled = false;
  });
});
$("#stars").addEventListener("mouseleave", () => paint(rating));

/* ---------- 7. ขอเป็นแฟน ---------- */
const meImg = $("#mePhoto");
meImg.onerror = () => meImg.parentElement.replaceChildren(placeholder(CONFIG.mePhoto));
meImg.src = CONFIG.mePhoto;

const ask = $("#ask");
const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");
let detached = false;
let lastNear = 0;

const overlaps = (x, y, w, h, r, m) =>
  x < r.right + m && x + w > r.left - m && y < r.bottom + m && y + h > r.top - m;

// ปุ่ม "ไม่ตกลง" หนีไปที่สุ่มบนจอ
function dodge(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (!detached) {
    const r = noBtn.getBoundingClientRect();
    const spacer = document.createElement("span");
    spacer.className = "no-spacer";
    spacer.style.width = r.width + "px";
    spacer.style.height = r.height + "px";
    noBtn.replaceWith(spacer);
    ask.appendChild(noBtn);
    noBtn.classList.add("runaway");
    noBtn.style.left = r.left + "px";
    noBtn.style.top = r.top + "px";
    noBtn.getBoundingClientRect(); // ให้ transition เริ่มจากที่เดิม
    detached = true;
  }
  const vw = ask.clientWidth;
  const vh = ask.clientHeight;
  const bw = noBtn.offsetWidth;
  const bh = noBtn.offsetHeight;
  const pad = 16;
  const cur = noBtn.getBoundingClientRect();
  const yes = yesBtn.getBoundingClientRect();
  const minJump = Math.min(vw, vh) * 0.3;
  let x, y, tries = 0;
  do {
    x = pad + Math.random() * Math.max(0, vw - bw - pad * 2);
    y = pad + Math.random() * Math.max(0, vh - bh - pad * 2);
    tries++;
  } while (
    tries < 80 &&
    (overlaps(x, y, bw, bh, yes, 20) || Math.hypot(x - cur.left, y - cur.top) < minJump)
  );
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("pointerdown", dodge);
noBtn.addEventListener("touchstart", dodge, { passive: false });
noBtn.addEventListener("click", dodge); // กดยังไงก็ไม่ได้

// เมาส์เข้าใกล้ก็หนีแล้ว
ask.addEventListener("mousemove", (e) => {
  const now = performance.now();
  if (now - lastNear < 150) return;
  const r = noBtn.getBoundingClientRect();
  const m = 28;
  if (e.clientX > r.left - m && e.clientX < r.right + m && e.clientY > r.top - m && e.clientY < r.bottom + m) {
    lastNear = now;
    dodge();
  }
});

// ย่อ/ขยายจอแล้วปุ่มต้องไม่หลุดจอ
addEventListener("resize", () => {
  if (!detached) return;
  const maxX = ask.clientWidth - noBtn.offsetWidth - 16;
  const maxY = ask.clientHeight - noBtn.offsetHeight - 16;
  noBtn.style.left = Math.max(16, Math.min(parseFloat(noBtn.style.left), maxX)) + "px";
  noBtn.style.top = Math.max(16, Math.min(parseFloat(noBtn.style.top), maxY)) + "px";
});

yesBtn.addEventListener("click", () => {
  $("#doneDate").textContent =
    "เริ่มนับวันแรก " +
    new Date().toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" });
  go("done");
  startFireworks();
});

/* ---------- 8. พลุ ---------- */
function startFireworks() {
  const canvas = $("#fireworks");
  const ctx = canvas.getContext("2d");
  const colors = ["#ff4d7e", "#ff8fb1", "#ffd166", "#ffffff", "#c77dff", "#7bdff2", "#ff6b6b"];
  const pick = (a) => a[(Math.random() * a.length) | 0];
  const G = 0.15;
  const rockets = [];
  const sparks = [];
  let W = 0, H = 0;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  function launch(x) {
    const h = H * (0.45 + Math.random() * 0.3); // สูงแค่ไหนก่อนระเบิด
    rockets.push({
      x: x ?? W * (0.12 + Math.random() * 0.76),
      y: H + 10,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -Math.sqrt(2 * G * h),
      color: pick(colors),
    });
  }

  function explode(r) {
    const c1 = pick(colors);
    const c2 = pick(colors);
    const heart = Math.random() < 0.35;
    const n = heart ? 80 : 90 + ((Math.random() * 40) | 0);
    const power = 3 + Math.random() * 2.5;
    for (let i = 0; i < n; i++) {
      let vx, vy;
      if (heart) {
        const t = (i / n) * Math.PI * 2;
        vx = 16 * Math.sin(t) ** 3;
        vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const k = (power / 16) * 1.15;
        vx *= k;
        vy *= k;
      } else {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const sp = power * (0.55 + Math.random() * 0.45);
        vx = Math.cos(a) * sp;
        vy = Math.sin(a) * sp;
      }
      sparks.push({
        x: r.x, y: r.y, vx, vy,
        life: 1,
        decay: 0.011 + Math.random() * 0.01,
        size: 1.6 + Math.random() * 1.6,
        color: Math.random() < 0.6 ? c1 : c2,
      });
    }
  }

  // แตะจอเพื่อจุดพลุเพิ่ม
  $("#done").addEventListener("pointerdown", (e) => launch(e.clientX));

  let last = performance.now();
  let nextLaunch = 0;
  for (let i = 0; i < 3; i++) setTimeout(() => launch(), 700 + i * 300);

  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.67);
    last = now;

    // ทำหางพลุจางๆ
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    nextLaunch -= dt * 16.67;
    if (nextLaunch <= 0) {
      launch();
      nextLaunch = reduceMotion ? 1800 : 450 + Math.random() * 700;
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += G * dt;
      ctx.globalAlpha = 1;
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      if (r.vy >= -0.8) {
        explode(r);
        rockets.splice(i, 1);
      }
    }

    const f = Math.pow(0.985, dt);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.vx *= f;
      s.vy *= f;
      s.vy += 0.035 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= s.decay * dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
