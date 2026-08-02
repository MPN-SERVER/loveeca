const love=document.getElementById("love");
const title=document.getElementById("title");

let auto=0;
let hover=false;

function animate(){

if(!hover){

auto+=0.5;

love.style.transform=
`rotateY(${auto}deg) rotateX(8deg)`;

title.style.transform=
`translateX(-50%)`;

}

requestAnimationFrame(animate);

}

animate();

document.addEventListener("mousemove",(e)=>{

const rect=love.getBoundingClientRect();

const inside=

e.clientX>rect.left-120&&
e.clientX<rect.right+120&&
e.clientY>rect.top-120&&
e.clientY<rect.bottom+120;

if(inside){

hover=true;

let rx=(e.clientX-window.innerWidth/2)/20;
let ry=(e.clientY-window.innerHeight/2)/20;

love.style.transform=

`rotateY(${rx}deg)
 rotateX(${-ry}deg)`;

title.style.transform=

`translateX(-50%)
 rotateY(${rx}deg)
 rotateX(${-ry}deg)`;

}else{

hover=false;

}

});