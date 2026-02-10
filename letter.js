// ===== Helper: get element by multiple possible ids =====
function byIds(...ids) {
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el) return el;
  }
  return null;
}

// ===== Elements =====
const deliveryOverlay = byIds("deliveryOverlay");
const envWrap = byIds("envWrap");
const envelope = byIds("envelope");
const seal = byIds("seal");
const openBtn = byIds("openBtn");
const pullBtn = byIds("pullBtn");
const letterPeek = byIds("letterPeek");
const finalLetter = byIds("finalLetter");
const fxLayer = byIds("fxLayer");

const backBtn = byIds("backBtn");
const backBtn2 = byIds("backBtn2");
const nextBtn = byIds("nextBtn");

const letterTextBox = byIds("letterText");

// ===== Delivery overlay =====
function hideDelivery() {
  if (!deliveryOverlay) return;
  deliveryOverlay.classList.add("hide");
  setTimeout(() => {
    if (deliveryOverlay && deliveryOverlay.parentNode) deliveryOverlay.remove();
  }, 650);
}
if (deliveryOverlay) {
  deliveryOverlay.addEventListener("click", hideDelivery);
  setTimeout(hideDelivery, 1200);
}

// ===== FX =====
function spawnParticle(emoji, x, y, cls) {
  if (!fxLayer) return;
  const el = document.createElement("div");
  el.className = `p2-particle ${cls || ""}`.trim();
  el.textContent = emoji;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

function sparkleBurstAround(node) {
  if (!node) return;
  const rect = node.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    const x = rect.left + rect.width * (0.2 + Math.random() * 0.6);
    const y = rect.top + rect.height * (0.15 + Math.random() * 0.7);
    spawnParticle("✨", x, y, "spark");
  }
}

function petalDrift() {
  const start = Date.now();
  const timer = setInterval(() => {
    if (Date.now() - start > 1800) return clearInterval(timer);
    const x = window.innerWidth * Math.random();
    const y = window.innerHeight * (0.25 + Math.random() * 0.5);
    spawnParticle("🌸", x, y, "petal");
  }, 130);
}

// ===== Fast line reveal =====
function revealLinesFast(container) {
  if (!container) return;
  const ps = Array.from(container.querySelectorAll("p"));
  ps.forEach((p) => p.classList.add("line"));
  ps.forEach((p, i) => {
    setTimeout(() => p.classList.add("show"), 120 + i * 120);
  });
}

// ===== State =====
let opened = false;
let pulled = false;

function crackSeal() {
  if (!seal) return;
  seal.classList.add("crack");
  setTimeout(() => seal.classList.remove("crack"), 700);
}

function openEnvelope() {
  if (opened) return;
  opened = true;

  crackSeal();
  sparkleBurstAround(seal);
  petalDrift();

  envelope.classList.add("opened");

  setTimeout(() => {
    letterPeek.classList.add("peek");       // includes bounce via CSS animation
    pullBtn.classList.add("show");
    pullBtn.disabled = false;
  }, 420);
}

function pullOutLetter() {
  if (!opened || pulled) return;
  pulled = true;

  sparkleBurstAround(envelope);
  petalDrift();

  letterPeek.classList.add("pull");

  setTimeout(() => envWrap.classList.add("fade-away"), 520);

  setTimeout(() => {
    finalLetter.classList.add("show-letter");
    revealLinesFast(letterTextBox);

    // ✅ “There’s more…” sooner: 6 seconds
    setTimeout(() => {
      nextBtn.classList.add("show");
      nextBtn.disabled = false;
    }, 6000);
  }, 820);
}

// initial disables
pullBtn.disabled = true;
nextBtn.disabled = true;

// click wiring
openBtn.addEventListener("click", openEnvelope);
seal.addEventListener("click", openEnvelope);
pullBtn.addEventListener("click", pullOutLetter);

// navigation
function goBack() {
  window.location.href = "index.html";
}
backBtn.addEventListener("click", goBack);
backBtn2.addEventListener("click", goBack);

nextBtn.addEventListener("click", () => {
  window.location.href = "valentine.html";
});
