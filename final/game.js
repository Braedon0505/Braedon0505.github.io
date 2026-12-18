const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
document.addEventListener("keydown", keyDown);
document.addEventListener("keyup", keyUp);
let ballX = 250;
let ballY = 300;
let speedX = 3;
let speedY = -3;
let paddleX = 200;
let paddleWidth = 100;
let score = 0;
let right = false;
let left = false;
let gameOver = false;
let b00 = true;
let b01 = true;
let b02 = true; 
let b03 = true;
let b04 = true;
let b05 = true;
let b06 = true;
let b07 = true;
let b10 = true;
let b11 = true;
let b12 = true;
let b13 = true;
let b14 = true;
let b15 = true;
let b16 = true;
let b17 = true;
let b20 = true;
let b21 = true;
let b22 = true;
let b23 = true;
let b24 = true;
let b25 = true;
let b26 = true;
let b27 = true;
let b30 = true;
let b31 = true;
let b32 = true;
let b33 = true;
let b34 = true;
let b35 = true;
let b36 = true;
let b37 = true;
let b40 = true;
let b41 = true;
let b42 = true;
let b43 = true;
let b44 = true;
let b45 = true;
let b46 = true;
let b47 = true;
function keyDown(e) {
    if (e.key === "ArrowRight") right = true;
    if (e.key === "ArrowLeft") left = true;
}
function keyUp(e) {
    if (e.key === "ArrowRight") right = false;
    if (e.key === "ArrowLeft") left = false;
}
function drawBall() {
    ctx.beginPath();
    ctx.arc(ballX, ballY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();
}
function drawPaddle() {
    ctx.fillStyle = "blue";
    ctx.fillRect(paddleX, 370, paddleWidth, 12);
}
function drawBricks() {
    let x = 10;
    let y = 30;
    ctx.fillStyle = "red";
    if (b00) ctx.fillRect(x, y, 55, 15);
    if (b01) ctx.fillRect(x + 60, y, 55, 15);
    if (b02) ctx.fillRect(x + 120, y, 55, 15);
    if (b03) ctx.fillRect(x + 180, y, 55, 15);
    if (b04) ctx.fillRect(x + 240, y, 55, 15);
    if (b05) ctx.fillRect(x + 300, y, 55, 15);
    if (b06) ctx.fillRect(x + 360, y, 55, 15);
    if (b07) ctx.fillRect(x + 420, y, 55, 15);
    y = 50;
    if (b10) ctx.fillRect(x, y, 55, 15);
    if (b11) ctx.fillRect(x + 60, y, 55, 15);
    if (b12) ctx.fillRect(x + 120, y, 55, 15);
    if (b13) ctx.fillRect(x + 180, y, 55, 15);
    if (b14) ctx.fillRect(x + 240, y, 55, 15);
    if (b15) ctx.fillRect(x + 300, y, 55, 15);
    if (b16) ctx.fillRect(x + 360, y, 55, 15);
    if (b17) ctx.fillRect(x + 420, y, 55, 15);
    y = 70;
    if (b20) ctx.fillRect(x, y, 55, 15);
    if (b21) ctx.fillRect(x + 60, y, 55, 15);
    if (b22) ctx.fillRect(x + 120, y, 55, 15);
    if (b23) ctx.fillRect(x + 180, y, 55, 15);
    if (b24) ctx.fillRect(x + 240, y, 55, 15);
    if (b25) ctx.fillRect(x + 300, y, 55, 15);
    if (b26) ctx.fillRect(x + 360, y, 55, 15);
    if (b27) ctx.fillRect(x + 420, y, 55, 15);
    y = 90;
    if (b30) ctx.fillRect(x, y, 55, 15);
    if (b31) ctx.fillRect(x + 60, y, 55, 15);
    if (b32) ctx.fillRect(x + 120, y, 55, 15);
    if (b33) ctx.fillRect(x + 180, y, 55, 15);
    if (b34) ctx.fillRect(x + 240, y, 55, 15);
    if (b35) ctx.fillRect(x + 300, y, 55, 15);
    if (b36) ctx.fillRect(x + 360, y, 55, 15);
    if (b37) ctx.fillRect(x + 420, y, 55, 15);
    y = 110;
    if (b40) ctx.fillRect(x, y, 55, 15);
    if (b41) ctx.fillRect(x + 60, y, 55, 15);
    if (b42) ctx.fillRect(x + 120, y, 55, 15);
    if (b43) ctx.fillRect(x + 180, y, 55, 15);
    if (b44) ctx.fillRect(x + 240, y, 55, 15);
    if (b45) ctx.fillRect(x + 300, y, 55, 15);
    if (b46) ctx.fillRect(x + 360, y, 55, 15);
    if (b47) ctx.fillRect(x + 420, y, 55, 15);
}
function checkBrick(x, y) {
    if (ballX > x && ballX < x + 55 &&
        ballY - 8 < y + 15 &&
        ballY + 8 > y) {
        speedY = -speedY;
        score = score + 1;
        document.getElementById("score").innerHTML = score;
        return true;
    }
    return false;
}
function checkAllBricks() {
    if (b00 && checkBrick(10, 30)) b00 = false;
    if (b01 && checkBrick(70, 30)) b01 = false;
    if (b02 && checkBrick(130, 30)) b02 = false;
    if (b03 && checkBrick(190, 30)) b03 = false;
    if (b04 && checkBrick(250, 30)) b04 = false;
    if (b05 && checkBrick(310, 30)) b05 = false;
    if (b06 && checkBrick(370, 30)) b06 = false;
    if (b07 && checkBrick(430, 30)) b07 = false;
    if (b10 && checkBrick(10, 50)) b10 = false;
    if (b11 && checkBrick(70, 50)) b11 = false;
    if (b12 && checkBrick(130, 50)) b12 = false;
    if (b13 && checkBrick(190, 50)) b13 = false;
    if (b14 && checkBrick(250, 50)) b14 = false;
    if (b15 && checkBrick(310, 50)) b15 = false;
    if (b16 && checkBrick(370, 50)) b16 = false;
    if (b17 && checkBrick(430, 50)) b17 = false;
    if (b20 && checkBrick(10, 70)) b20 = false;
    if (b21 && checkBrick(70, 70)) b21 = false;
    if (b22 && checkBrick(130, 70)) b22 = false;
    if (b23 && checkBrick(190, 70)) b23 = false;
    if (b24 && checkBrick(250, 70)) b24 = false;
    if (b25 && checkBrick(310, 70)) b25 = false;
    if (b26 && checkBrick(370, 70)) b26 = false;
    if (b27 && checkBrick(430, 70)) b27 = false;
    if (b30 && checkBrick(10, 90)) b30 = false;
    if (b31 && checkBrick(70, 90)) b31 = false;
    if (b32 && checkBrick(130, 90)) b32 = false;
    if (b33 && checkBrick(190, 90)) b33 = false;
    if (b34 && checkBrick(250, 90)) b34 = false;
    if (b35 && checkBrick(310, 90)) b35 = false;
    if (b36 && checkBrick(370, 90)) b36 = false;
    if (b37 && checkBrick(430, 90)) b37 = false;
    if (b40 && checkBrick(10, 110)) b40 = false;
    if (b41 && checkBrick(70, 110)) b41 = false;
    if (b42 && checkBrick(130, 110)) b42 = false;
    if (b43 && checkBrick(190, 110)) b43 = false;
    if (b44 && checkBrick(250, 110)) b44 = false;
    if (b45 && checkBrick(310, 110)) b45 = false;
    if (b46 && checkBrick(370, 110)) b46 = false;
    if (b47 && checkBrick(430, 110)) b47 = false;
}
function moveBall() {
    ballX = ballX + speedX;
    ballY = ballY + speedY;
    if (ballX + 8 > canvas.width ||
        ballX - 8 < 0) {
        speedX = -speedX;
    }
    if (ballY - 8 < 0) {
        speedY = -speedY;
    }
    if (ballY + 8 >= 370 &&
        ballX >= paddleX &&
        ballX <= paddleX + paddleWidth &&
        speedY > 0) {

        speedY = -speedY;
    }
    if (ballY > canvas.height) {
        gameOver = true;
    }
    checkAllBricks();
}
function movePaddle() {
    if (right && paddleX + paddleWidth < canvas.width) {
        paddleX = paddleX + 6;
    }
    if (left && paddleX > 0) {
        paddleX = paddleX - 6;
    }
}
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawBall();
    drawPaddle();
    if (gameOver === false && score < 40) {
        moveBall();
        movePaddle();
        requestAnimationFrame(draw);
    } else if (score === 40) {
        ctx.fillStyle = "lime";
        ctx.font = "30px Arial";
        ctx.fillText("YOU WIN!", 170, 220);
    } else {
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.fillText("GAME OVER!", 155, 220);
    }
}
draw();
function retryGame() {
    ballX = 250;
    ballY = 300;
    speedX = 3;
    speedY = -3;
    paddleX = 200;
    score = 0;
    document.getElementById("score").innerHTML = score;
    gameOver = false;
    b00 = true;
    b01 = true;
    b02 = true; 
    b03 = true;
    b04 = true; 
    b05 = true; 
    b06 = true; 
    b07 = true;
    b10 = true; 
    b11 = true; 
    b12 = true; 
    b13 = true;
    b14 = true; 
    b15 = true; 
    b16 = true; 
    b17 = true;
    b20 = true; 
    b21 = true; 
    b22 = true; 
    b23 = true;
    b24 = true; 
    b25 = true; 
    b26 = true; 
    b27 = true;
    b30 = true; 
    b31 = true; 
    b32 = true; 
    b33 = true;
    b34 = true; 
    b35 = true; 
    b36 = true; 
    b37 = true;
    b40 = true; 
    b41 = true; 
    b42 = true; 
    b43 = true;
    b44 = true; 
    b45 = true; 
    b46 = true; 
    b47 = true;
    draw();
}