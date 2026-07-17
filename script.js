const menu = document.getElementById("start-menu"); // getting the elements from html
const canvas = document.getElementById("game-object");

canvas.width = window.innerWidth; //to resize 
canvas.height = window.innerHeight; // to resize 
//without those two lines the canvas won't go fullscreen even tho we have done that in css

let x = canvas.width / 2; // to get the center
let y = canvas.height / 2; // to get the center

menu.addEventListener("click", hide);

function hide() {
    menu.style.display = "none"
}

const rocket = new Image(24, 32); // creates image
rocket.addEventListener("load", drawRocket);
rocket.src = "looks/Rocket.png";

const ctx = canvas.getContext("2d");

function drawRocket() {
    ctx.drawImage(rocket, x, y, 24, 32);
}

canvas.addEventListener("mousemove", Movement);

function Movement(e) {
    x = e.offsetX; //takes the posiyion fmouse relative to mouse
    y = e.offsetY; //takes the posiyion fmouse relative to mouse

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRocket();
}

