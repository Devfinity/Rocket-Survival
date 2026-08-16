const menu = document.getElementById("start-menu"); // getting the elements from html
const canvas = document.getElementById("game-object");
const over = document.getElementById("game-over");
const restart = document.getElementById("restart-button");
const score = document.getElementById("Score");
const highScore = document.getElementById("HighScore");
const waveAlert = document.getElementById("Wave");
const overScore = document.getElementById("gameOverScore");
const overHighScore = document.getElementById("gameOverHighScore");
const overWave = document.getElementById("gameOverWave");
const gamePause = document.getElementById("paused");
const gameContinue = document.getElementById("resumeGame");

canvas.width = window.innerWidth; //to resize 
canvas.height = window.innerHeight; // to resize 
//without those two lines the canvas won't go fullscreen even tho we have done that in css

let x = canvas.width / 2; // to get the center
let y = canvas.height / 2; // to get the center
let start; //timer start for the chasing rockets
let current; //refer to line 125
let respawnstart; //intialized inside checkCollision 
let lastRock; //for spawning new rocks
let collision = false;
let gameover = false;
let pauseCheck = false;
let lives = 3;
let wave = 0; //handles dificulity
let rockCount = 5;
let oldrockCount = 0; //for dynamic rock spawning every wave
let scoreStart;
let scoreValue = 0;
let highScoreValue = 0;
let rocketx;
let rockety;
let rocketAngle = 0;
let targettedRocketAngle = 0;
let pauseStart;
let resumeTime;
let pauseTime;

menu.addEventListener("click", hide);

function hide() {
    menu.style.display = "none"
    canvas.style.cursor = "none"
    requestAnimationFrame(GameLoop); //this is here so the game doesn't loop till 
    start = Date.now();              //player clicks the same 
    //same reason why start is there so the timer is accurate
    lastRock = Date.now(); //tracking, so we know when to spawn new rock
    scoreStart = Date.now();

    waveAlert.textContent = "Wave: " + (wave + 1); // changes the wave showen number
    waveAlert.style.display = "block";
    setTimeout(() => { // "=>" means i want you to run this function
        waveAlert.style.display = "none";
    }, 1000);
}

const heart = new Image(32, 32);
const rocket = new Image(24, 32); // creates rocket image
const rocks = new Array(5); // creates rock 
const rockx = []; // x coordinate for rock
const rocky = []; // y coordinate for rock
const targetx = []; // next x coordinate for rock
const targety = []; // next y coordinate for rock
const rockspeed = []; // rocks speed to tarvel from on position to another
const rockImage = []; //used so rocks don't change 60 times per second
//array = [] creating it this way makes it dynamic

document.addEventListener("keydown", pauseGame);

function pauseGame(e) {
    if (e.key == "Escape") {
        gamePause.style.display = "flex";
        pauseCheck = true;
        pauseStart = Date.now();
    }
}

gameContinue.addEventListener("click", resumeGame);

function resumeGame() {
    gamePause.style.display = "none";
    resumeTime = Date.now();
    pauseCheck = false;

    pauseTime = resumeTime - pauseStart;

    scoreStart += pauseTime;
    lastRock += pauseTime;
    start += pauseTime;
    respawnstart += pauseTime;

    requestAnimationFrame(GameLoop);
}

for (let i = 0; i < 5; i++) { //for all rocks image creation and location
    rocks[i] = new Image(100, 100);

    rocks[i].src = "looks/rock" + (i + 1) + ".png" //this is new "+"
}

function assignTarget(value) { //kept cause is being used to assign new loctions continously
    targetx[value] = random(0, (canvas.width - 36));
    targety[value] = random(0, (canvas.height - 36));
}

for (i = 0; i < rockCount; i++) {
    assignTarget(i);
}

function movingspeed(index) { //kept cause is being used to assign new speed every new location
    rockspeed[index] = random(1, 4);
}

for (i = 0; i < rockCount; i++) {
    movingspeed(i);
}

function createRocks(index) {

    rockImage[index] = rocks[Math.floor(random(0, 5))]; //makes so the rock know which image they are

    rockx[index] = random(0, (canvas.width - 36)); //so x and y don't change every frame
    rocky[index] = random(0, (canvas.height - 36));

    assignTarget(index);
    movingspeed(index);
}

for (let i = 0; i < rockCount; i++) {
    createRocks(i);
}

const ctx = canvas.getContext("2d");

rocket.addEventListener("load", drawRocket);
rocket.src = "looks/Rocket.png";
heart.src = "looks/heart.png";

function drawRocket() {
    ctx.save(); //saves the original canvas origin

    ctx.translate(x + 12, y + 16); //changes the origin value of canvas
    ctx.rotate(rocketAngle + (Math.PI / 2));

    ctx.drawImage(rocket, -12, -16, 24, 32); //makes the rotated image

    ctx.restore(); //puts the canvas to value of save()
}

function drawHearts() {
    for (let i = 0; i < lives; i++) {
        ctx.drawImage(heart, (i * 20), 0, 20, 20);
    }
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function drawRocks() { //draws n number of rocks 
    for (let i = 0; i < rockCount; i++) {
        ctx.drawImage(rockImage[i], rockx[i], rocky[i], 36, 36);
    }
}

canvas.addEventListener("mousemove", Movement);

function Movement(e) {
    if (collision == false) {
        rocketx = x;
        rockety = y;

        x = e.offsetX; //takes the posiyion fmouse relative to mouse
        y = e.offsetY; //takes the posiyion fmouse relative to mouse

        let dx = x - rocketx;
        let dy = y - rockety;

        if (dx != 0 || dy != 0) {
            targettedRocketAngle = Math.atan2(dy, dx); //calculates angle in radians
        }
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawHearts();
    drawRocket();
    drawRocks();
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

function rotationOfRocket(nextLocation, current) {
    let difference = nextLocation - current;
    difference = (difference + Math.PI) % (2 * Math.PI) - Math.PI; //findest the shorest
    //of the circle, circle is the plane here, the rocket goes bongers with rotation otherwise

    if (Math.abs(difference) < 0.1) {
        rocketAngle = targettedRocketAngle;
    }
    else if (difference > 0) {
        rocketAngle += 0.1;
    }
    else {
        rocketAngle -= 0.1;
    }
}

function chase() {
    if (current - start >= 10000) {
        for (i = 0; i < Math.floor(random((0 + wave), (5 + wave))); i++) {
            let chasingRock = Math.floor(random(0, rockCount));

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
        canvas.style.cursor = "default"
        respawnstart = Date.now();
    }
}

function update() {
    current = Date.now();

    scoreValue = Math.floor((current - scoreStart) / 1000);
    score.textContent = "Score: " + scoreValue;
    overScore.textContent = "Score: " + scoreValue;

    for (i = 0; i < rockCount; i++) {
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

    if (current - lastRock > 10000) {
        oldrockCount = rockCount;
        wave++;
        rockCount += Math.floor(random(0, (5 + wave)));

        waveAlert.textContent = "Wave: " + (wave + 1);
        waveAlert.style.display = "block"; //shows the current wave
        setTimeout(() => {
            waveAlert.style.display = "none";
        }, 1000);

        for (let i = oldrockCount; i < rockCount; i++) {
            createRocks(i);
        }

        lastRock = Date.now(); //starts
    }
    rotationOfRocket(targettedRocketAngle, rocketAngle);

    if (collision == true) {
        x = canvas.width / 2;
        y = canvas.height / 2;

        if (current - respawnstart > 2000) {
            canvas.style.cursor = "none"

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

        score.style.display = "none";
        highScore.style.display = "none";
        if (scoreValue > highScoreValue) {
            highScoreValue = scoreValue;
            highScore.textContent = "High Score: " + highScoreValue;
            overHighScore.textContent = "High Score: " + highScoreValue;
        }
        overWave.textContent = "Wave: " + (wave + 1);
        return;
    }

    if (!pauseCheck) {
        requestAnimationFrame(GameLoop);
    }
}

function resetGame() {
    x = canvas.width / 2;
    y = canvas.height / 2;
    start = Date.now();
    scoreStart = Date.now();
    collision = false;
    gameover = false;
    lives = 3;

    score.style.display = "flex";
    highScore.style.display = "flex";

    rockCount = 5;
    wave = 0;
    oldrockCount = 0;
    scoreValue = 0;
    createRocks(rockCount); //creates them at few location again
    lastRock = Date.now();

    canvas.style.cursor = "none"
    over.style.display = "none";
    requestAnimationFrame(GameLoop);
}

restart.addEventListener("click", resetGame);




