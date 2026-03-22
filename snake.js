const kushCanvas = document.getElementById('snakegame');
const ctx = kushCanvas.getContext('2d');
const sz = 20; // grid size
const tc = 20; // tile count

let snake = [{ x: 10, y: 10 }];
let d = 'RIGHT';
let apple = { x: 15, y: 15 };
let score = 0;
let kushHigh = localStorage.getItem("kushHighScore") || 0;
let spd = 200;

// Sounds
const eatSound = new Audio('realsound.mp3');
const deadSound = new Audio('sound3.mp3');

function drawMain() {
    // Background
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, kushCanvas.width, kushCanvas.height);

    // Grid lines
    ctx.strokeStyle = '#222'; 
    for (let i = 0; i < kushCanvas.width; i += sz) {
        ctx.strokeRect(i, 0, sz, kushCanvas.height);
        ctx.strokeRect(0, i, kushCanvas.width, sz);
    }

    // Draw snake body
    ctx.fillStyle = '#00FF00';
    for (let j = 0; j < snake.length; j++) {
        let p = snake[j];
        ctx.fillRect(p.x * sz, p.y * sz, sz - 2, sz - 2);
    }

    // Draw food
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(apple.x * sz, apple.y * sz, sz - 2, sz - 2);

    // Scores
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("Score: " + score, 10, 25);
    ctx.fillText("High: " + kushHigh, 10, 45);
}

function updatePos() {
    let nx = snake[0].x;
    let ny = snake[0].y;

    if (d == 'UP') ny--;
    if (d == 'DOWN') ny++;
    if (d == 'RIGHT') nx++;
    if (d == 'LEFT') nx--;
    
    let head = { x: nx, y: ny };
    snake.unshift(head);

    // Eat logic
    if (nx == apple.x && ny == apple.y) {
        score++;
        eatSound.play(); 
        
        if (spd > 50) {
            spd = spd - 5;
        }
        resetApple();
    } else {
        snake.pop();
    }
}

document.addEventListener('keydown', function(e) {
    let k = e.key;
    if (k === 'ArrowDown' && d !== 'UP') d = 'DOWN';
    if (k === 'ArrowUp' && d !== 'DOWN') d = 'UP';
    if (k === 'ArrowRight' && d !== 'LEFT') d = 'RIGHT';
    if (k === 'ArrowLeft' && d !== 'RIGHT') d = 'LEFT';
});

function checkHit() {
    let h = snake[0];
    
    // Bounds
    if (h.x < 0 || h.x >= tc || h.y < 0 || h.y >= tc) {
        return true;
    }
    
    // Self
    for (let i = 1; i < snake.length; i++) {
        if (h.x === snake[i].x && h.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function resetApple() {
    apple.x = Math.floor(Math.random() * tc);
    apple.y = Math.floor(Math.random() * tc);
}

function kushLoop() {
    updatePos();
    
    if (checkHit()) {
        deadSound.play();

        if (score > kushHigh) {
            kushHigh = score;
            localStorage.setItem("kushHighScore", kushHigh);
        }

        alert("Game Over! Score: " + score); 
        
        // Reset
        snake = [{ x: 10, y: 10 }];
        d = 'RIGHT';
        score = 0;
        spd = 200;
        resetApple();
    }
    
    drawMain();
    setTimeout(kushLoop, spd);
}

// Start
resetApple();
kushLoop();