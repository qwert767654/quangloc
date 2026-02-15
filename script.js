// Clock
function updateClock(){
let now = new Date();
let time = now.toLocaleTimeString();
document.getElementById("clock").innerText = time;
}
setInterval(updateClock,1000);
updateClock();


// 3D Rotate
const card = document.getElementById("card");

document.addEventListener("mousemove",(e)=>{
let x = (window.innerWidth/2 - e.pageX)/30;
let y = (window.innerHeight/2 - e.pageY)/30;
card.style.transform = `
translate(-50%,-50%)
rotateY(${x}deg)
rotateX(${-y}deg)
`;
});


// Random Music
const songs = [
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
];

const music = document.getElementById("music");
music.src = songs[Math.floor(Math.random()*songs.length)];


// Galaxy + Laser
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for(let i=0;i<200;i++){
stars.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2
});
}

function draw(){
ctx.fillStyle="black";
ctx.fillRect(0,0,canvas.width,canvas.height);

// stars
ctx.fillStyle="white";
stars.forEach(s=>{
ctx.beginPath();
ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
ctx.fill();
});

// random laser
ctx.strokeStyle="white";
ctx.lineWidth=2;

for(let i=0;i<3;i++){
ctx.beginPath();
ctx.moveTo(Math.random()*canvas.width,0);
ctx.lineTo(Math.random()*canvas.width,canvas.height);
ctx.stroke();
}

requestAnimationFrame(draw);
}

draw();
