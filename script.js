/* ===== BOOT ===== */

const bootText = document.getElementById("boot-text");
const bootScreen = document.getElementById("boot-screen");

const messages = [
  "dang check thong tin...",
  "hay doi 1 chut...",
  "done ban la quangloc ✔"
];

let i=0;

function boot(){
  if(i < messages.length){
    bootText.innerText = messages[i];
    i++;
    setTimeout(boot,1500);
  } else {
    setTimeout(()=> bootScreen.style.display="none",1000);
  }
}
boot();

/* ===== CLOCK ===== */

function updateClock(){
  const now = new Date();
  document.getElementById("clock").innerText =
  now.toLocaleTimeString();
}
setInterval(updateClock,1000);
updateClock();

/* ===== RANDOM BARS ===== */

function updateBars(){
  document.getElementById("cpu").style.width =
  Math.random()*100 + "%";

  document.getElementById("ram").style.width =
  Math.random()*100 + "%";

  document.getElementById("net").style.width =
  Math.random()*100 + "%";
}
setInterval(updateBars,2000);
updateBars();

/* ===== 3D TILT CARD ===== */

const card = document.getElementById("tilt-card");

document.addEventListener("mousemove",(e)=>{
  const x = (window.innerWidth/2 - e.clientX)/20;
  const y = (window.innerHeight/2 - e.clientY)/20;

  card.style.transform =
  `rotateY(${x}deg) rotateX(${y}deg)`;
});

/* RESET WHEN LEAVE */
document.addEventListener("mouseleave",()=>{
  card.style.transform="rotateY(0deg) rotateX(0deg)";
});
