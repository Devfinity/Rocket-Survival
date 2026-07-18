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
    canvas.style.cursor = "none"
}

const rocket = new Image(24, 32); // creates image
const rocks = new Array(5);
const randomx = new Array(5);
const randomy = new Array(5);

for (let i = 0; i < 5; i++) { //for all rocks image creation and location
    rocks[i] = new Image(100, 100);

    rocks[i].src = "looks/rock" + (i + 1) + ".png" //this is new "+"
}

const ctx = canvas.getContext("2d");

rocket.addEventListener("load", drawRocket);
rocket.src = "looks/Rocket.png";

function drawRocket() {
    ctx.drawImage(rocket, x, y, 24, 32);
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

for (let i = 0; i < 5; i++) { //this is used so value of x and y doesn't change every frame
    randomx[i] = random(0, (canvas.width - 36));
    randomy[i] = random(0, (canvas.height - 36));
}


function drawRocks() { //drawing 5 rocks 
    for (let i = 0; i < 5; i++) {
        ctx.drawImage(rocks[i], randomx[i], randomy[i], 36, 36);
    }
}

canvas.addEventListener("mousemove", Movement);

function Movement(e) {
    x = e.offsetX; //takes the posiyion fmouse relative to mouse
    y = e.offsetY; //takes the posiyion fmouse relative to mouse
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawRocket();
    drawRocks();
}

function GameLoop() {
    render();

    requestAnimationFrame(GameLoop);
}

requestAnimationFrame(GameLoop);




