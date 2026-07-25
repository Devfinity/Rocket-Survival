const menu = document.getElementById("start-menu"); // getting the elements from html
const canvas = document.getElementById("game-object");
const over = document.getElementById("game-over");
const restart = document.getElementById("restart-button");

canvas.width = window.innerWidth; //to resize 
canvas.height = window.innerHeight; // to resize 
//without those two lines the canvas won't go fullscreen even tho we have done that in css

let x = canvas.width / 2; // to get the center
let y = canvas.height / 2; // to get the center
let start; //timer start for the chasing rockets
let collision = false;
let gameover = false;
let lives = 3;
let current; //refer to line 125
let respawnstart; //intialized inside checkCollision 

menu.addEventListener("click", hide);

function hide() {
    menu.style.display = "none"
    canvas.style.cursor = "none"
    requestAnimationFrame(GameLoop); //this is here so the game doesn't loop till 
    start = Date.now();              //player clicks the same 
    //same reason why start is there so the timer is accurate
}

const heart = new Image(32, 32);
const rocket = new Image(24, 32); // creates rocket image
const rocks = new Array(5); // creates rock
const rockx = new Array(5); // x coordinate for rock
const rocky = new Array(5); // y coordinate for rock
const targetx = new Array(5); // next x coordinate for rock
const targety = new Array(5); // next y coordinate for rock
const rockspeed = new Array(5); // rocks speed to tarvel from on position to another

for (let i = 0; i < 5; i++) { //for all rocks image creation and location
    rocks[i] = new Image(100, 100);

    rocks[i].src = "looks/rock" + (i + 1) + ".png" //this is new "+"
}

const ctx = canvas.getContext("2d");

rocket.addEventListener("load", drawRocket);
rocket.src = "looks/Rocket.png";
heart.src = "looks/heart.png";

function drawRocket() {
    ctx.drawImage(rocket, x, y, 30, 38);
}

function drawHearts() {
    for (let i = 0; i < lives; i++) {
        ctx.drawImage(heart, (i * 20), 0, 20, 20);
    }
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

for (let i = 0; i < 5; i++) { //this is used so value of x and y doesn't change every frame
    rockx[i] = random(0, (canvas.width - 36));
    rocky[i] = random(0, (canvas.height - 36));
}


function drawRocks() { //drawing 5 rocks 
    for (let i = 0; i < 5; i++) {
        ctx.drawImage(rocks[i], rockx[i], rocky[i], 36, 36);
    }
}

canvas.addEventListener("mousemove", Movement);

function Movement(e) {
    if (collision == false) {
        x = e.offsetX; //takes the posiyion fmouse relative to mouse
        y = e.offsetY; //takes the posiyion fmouse relative to mouse
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawHearts();
    drawRocket();
    drawRocks();
}

function assignTarget(value) {
    targetx[value] = random(0, (canvas.width - 36));
    targety[value] = random(0, (canvas.height - 36));
}

for (i = 0; i < 5; i++) {
    assignTarget(i);
}

function movingspeed(index) {
    rockspeed[index] = random(1, 4);
    return rockspeed[index];
}

for (i = 0; i < 5; i++) {
    movingspeed(i);
}

function moving(xy, target, index) {
    if (Math.abs(xy - target) < rockspeed[index]) {
        xy = target;
    }

    if (xy < target) {
        xy += rockspeed[index];
    }
    else if (xy > target) {
        xy -= rockspeed[index];
    }
    return xy;
}

function chase() {
    if (current - start >= 10000) {
        for (i = 0; i < Math.floor(random(0, 5)); i++) {
            let chasingRock = Math.floor(random(0, 5));

            targetx[chasingRock] = x;
            targety[chasingRock] = y;
        }

        start = Date.now();
    }
}

function checkCollision(index) {
    if ((x + 24 > rockx[index]) && (x < rockx[index] + 36)
        && (y + 32 > rocky[index]) && (y < rocky[index] + 36)) {
        collision = true;
        lives--;
        respawnstart = Date.now();
    }
}

function update() {
    for (i = 0; i < 5; i++) {
        rockx[i] = moving(rockx[i], targetx[i], i);
        rocky[i] = moving(rocky[i], targety[i], i);

        if (collision == false) {
            checkCollision(i);
        }

        if (rockx[i] == targetx[i] && rocky[i] == targety[i]) {
            assignTarget(i);
            movingspeed(i);
        }
    }
    current = Date.now();

    if (collision == true) {
        x = canvas.width / 2;
        y = canvas.height / 2;

        if (current - respawnstart > 2000) {
            collision = false;
            respawnstart = Date.now();
        }

        if (lives <= 0) {
            gameover = true;
        }
    }
    chase();
}

function GameLoop() {
    update();
    render();

    if (gameover == true) {
        over.style.display = "flex";
        return;
    }

    requestAnimationFrame(GameLoop);
}

function resetGame() {
    x = canvas.width / 2;
    y = canvas.height / 2;
    start = Date.now();
    collision = false;
    gameover = false;
    lives = 3;

    over.style.display = "none";
    requestAnimationFrame(GameLoop);
}

restart.addEventListener("click", resetGame);




