const canvas = document.getElementById("colorCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== PARTICLE CLASS =====
class Particle {
    constructor(x, y, size, color, speedX, speedY) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.speedX = speedX;
        this.speedY = speedY;
        this.life = 100;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += 0.05;
        this.life--;
    }

    draw() {
        ctx.globalAlpha = this.life / 100;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1; 
    }
}

let particles = [];

// ===== COLORS (HOLI PALETTE) =====
const holiColors = [
    "#ff0080",
    "#ffcc00",
    "#00e5ff",
    "#ff5722",
    "#7c4dff",
    "#00ff95",
    "#f86cbe",
    "#ff002b"
];

function createBurst(x, y) {
    for (let i = 0; i < 80; i++) {
        const size = Math.random() * 8 + 2;
        const color =
            holiColors[Math.floor(Math.random() * holiColors.length)];

        const speedX = (Math.random() - 0.5) * 8;
        const speedY = (Math.random() - 0.5) * 8;

        particles.push(new Particle(x, y, size, color, speedX, speedY));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
        p.update();
        p.draw();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }
    });

    requestAnimationFrame(animate);
}

animate();

const btn = document.getElementById("colorBtn");

btn.addEventListener("click", () => {
    createBurst(
        canvas.width / 2,
        canvas.height / 2
    );

    // small extra bursts
    setTimeout(() => createBurst(Math.random()*canvas.width, Math.random()*canvas.height), 200);
    setTimeout(() => createBurst(Math.random()*canvas.width, Math.random()*canvas.height), 400);
});

window.addEventListener("mousemove", (e) => {
    if (Math.random() < 0.2) {
        createBurst(e.clientX, e.clientY);
    }
});