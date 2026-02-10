document.addEventListener("DOMContentLoaded", function(){
/* FLOATING EMOJIS */
const floatLayer = document.getElementById("floatLayer");
const FLOAT_SET = ["🩷","💗","💖","💘","🧸","🎀"];

function spawn(){
  if(!floatLayer) return;
  const el = document.createElement("div");
  el.className="floater";
  el.textContent = FLOAT_SET[Math.floor(Math.random()*FLOAT_SET.length)];
  el.style.left = Math.random()*100 + "vw";
  el.style.fontSize = (18 + Math.random()*26) + "px";
  el.style.animationDuration = (6 + Math.random()*4) + "s";
  floatLayer.appendChild(el);
  setTimeout(()=>el.remove(),9000);
}

for(let i=0;i<25;i++) spawn();
setInterval(spawn,600);
  // Make body visible
  document.body.classList.add("loaded");

  const title = document.getElementById("title");
  const message = document.getElementById("message");
  const loveLine = document.getElementById("loveLine");
  const buttons = document.getElementById("firstButtons");
  const pageCard = document.getElementById("page2Card");

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const backBtn = document.getElementById("backBtn");

  // Fade in card
  setTimeout(() => {
    if(pageCard) pageCard.classList.add("show");
  }, 200);

  // Fade in text sequence
  setTimeout(() => { title?.classList.add("show"); }, 600);
  setTimeout(() => { message?.classList.add("show"); }, 1100);
  setTimeout(() => { loveLine?.classList.add("show"); }, 1600);
  setTimeout(() => { buttons?.classList.add("show"); }, 2100);

  // YES
  yesBtn?.addEventListener("click", function(){
    document.body.classList.add("fade-out-page");
    setTimeout(()=>{
      window.location.href = "letter.html";
    }, 650);
  });

  // NO disappears
  noBtn?.addEventListener("click", function(){
    noBtn.style.opacity = "0";
    noBtn.style.pointerEvents = "none";
  });

  // BACK
  backBtn?.addEventListener("click", function(){
    document.body.classList.add("fade-out-page");
    setTimeout(()=>{
      window.location.href = "intro.html";
    }, 650);
  });

});