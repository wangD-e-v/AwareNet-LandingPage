/* SCROLL REVEAL */

const reveals=document.querySelectorAll(".reveal")

window.addEventListener("scroll",()=>{

reveals.forEach(r=>{

const top=r.getBoundingClientRect().top

if(top<window.innerHeight-100){

r.classList.add("active")

}

})

})



/* PARTICLE SYSTEM */

const canvas=document.getElementById("particles")

const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let particles=[]

for(let i=0;i<80;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2

})

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="#00ff9d"

particles.forEach(p=>{

ctx.beginPath()
ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
ctx.fill()

p.y-=0.2

if(p.y<0)p.y=canvas.height

})

requestAnimationFrame(animate)

}

animate()

// DOWNLOAD APK VIA FETCH + BLOB
const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {
  const apkUrl = "https://www.mediafire.com/file/gvc8kwgad4yvpsn/AwareNet+v1.6.apk/file";
  // Open MediaFire link in a new tab safely
  window.open(apkUrl, "_blank");
});