/* Floating emojis (no hearts) */
const FLOAT_SET = ["🧸","🎀","💌","✨"];
const floatLayer = document.getElementById("floatLayer");

function spawn(){
  const el=document.createElement("div");
  el.className="floater";
  el.textContent=FLOAT_SET[Math.floor(Math.random()*FLOAT_SET.length)];
  el.style.left=Math.random()*100+"vw";
  el.style.fontSize=(18+Math.random()*22)+"px";
  el.style.animationDuration=(7+Math.random()*4)+"s";
  floatLayer.appendChild(el);
  setTimeout(()=>el.remove(),9000);
}
for(let i=0;i<20;i++) spawn();
setInterval(spawn,600);

/* Fade text lines */
const lines=document.querySelectorAll(".fade");
lines.forEach((line,i)=>{
  setTimeout(()=>{ line.classList.add("show"); },600+i*900);
});

/* Show buttons */
setTimeout(()=>{
  document.getElementById("btnWrap").classList.add("show");
},600+lines.length*900);

/* YES */
document.getElementById("yesBtn").addEventListener("click",()=>{
  window.location.href="final.html";
});

/* NO dramatic */
document.getElementById("noBtn").addEventListener("click",function(){
  this.classList.add("shatter");
  setTimeout(()=>{
    this.style.transition="all .6s ease";
    this.style.transform="scale(0) rotate(720deg)";
    this.style.opacity="0";
  },300);
});