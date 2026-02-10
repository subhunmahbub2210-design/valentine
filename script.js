// ===================== FLOATERS =====================
const layer = document.getElementById("floatLayer");
const FLOAT_SET = ["🩷","💗","💖","💘","🎀","🧸"];

function spawnFloater() {
  if (!layer) return;
  const el = document.createElement("div");
  el.className = "floater";
  el.textContent = FLOAT_SET[Math.floor(Math.random() * FLOAT_SET.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = (18 + Math.random() * 26) + "px";
  el.style.animationDuration = (6 + Math.random() * 3.5) + "s";
  el.style.animationDelay = (Math.random() * 1.2) + "s";
  layer.appendChild(el);
  setTimeout(() => el.remove(), 9500);
}
for (let i = 0; i < 22; i++) spawnFloater();
setInterval(spawnFloater, 520);

// ===================== SPARKLES ON CURSOR =====================
function sparkleAt(x, y) {
  const s = document.createElement("div");
  s.className = "sparkle";
  s.textContent = "✨";
  s.style.left = x + "px";
  s.style.top = y + "px";
  s.style.fontSize = (14 + Math.random() * 12) + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 650);
}

let lastSpark = 0;
document.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastSpark > 35) {
    sparkleAt(e.clientX, e.clientY);
    lastSpark = now;
  }
});

// ===================== PAGE 2 FADE-IN + STAGGER REVEAL =====================
document.addEventListener("DOMContentLoaded", () => {
  // Whole page fade-in
  document.body.classList.add("loaded");

  // Stagger reveal inside the card
  const title = document.getElementById("title");
  const message = document.getElementById("message");
  const loveLine = document.getElementById("loveLine");
  const firstButtons = document.getElementById("firstButtons");

  const seq = [title, message, loveLine, firstButtons];
  seq.forEach((el, i) => {
    if (!el) return;
    setTimeout(() => el.classList.remove("hidden"), 400 + i * 320);
  });
});

// ===================== BUTTON LOGIC =====================
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.getElementById("card");

// confetti burst
function confettiBurst() {
  const EMO = ["💗","🩷","✨","🎀","💘"];
  for (let i = 0; i < 22; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = EMO[Math.floor(Math.random() * EMO.length)];
    c.style.left = (Math.random() * 100) + "vw";
    c.style.top = (20 + Math.random() * 60) + "vh";
    c.style.fontSize = (18 + Math.random() * 18) + "px";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1100);
  }
}

// smooth navigation helper
function goTo(url) {
  // fade out card, then navigate
  if (card) card.classList.add("fade-out");
  setTimeout(() => { window.location.href = url; }, 520);
}

if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    confettiBurst();
    goTo("letter.html");
  });
}

// "NO" button dodges
function dodge(btn) {
  const pad = 18;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const bw = btn.offsetWidth;
  const bh = btn.offsetHeight;

  const x = pad + Math.random() * (vw - bw - pad * 2);
  const y = pad + Math.random() * (vh - bh - pad * 2);

  btn.style.position = "fixed";
  btn.style.left = x + "px";
  btn.style.top = y + "px";
}

if (noBtn) {
  noBtn.addEventListener("mouseenter", () => dodge(noBtn));
  noBtn.addEventListener("click", () => dodge(noBtn));
}


