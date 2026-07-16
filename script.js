const menu = document.getElementById("start-menu");
const canvas = document.getElementById("game-object");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

menu.addEventListener("click", hide);

function hide() {
    menu.style.display = "none"
}

const rocket = new Image(20, 30);
rocket.addEventListener("load", drawRocket);
rocket.src = "looks/Rocket.png";

const ctx = canvas.getContext("2d");

function drawRocket() {
    console.log("Rocket loaded!");
    ctx.drawImage(rocket, 0, 0);
}

