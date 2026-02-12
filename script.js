const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const card = document.getElementById('main-card');
const questionScreen = document.getElementById('question-screen');
const successScreen = document.getElementById('success-screen');

let yesScale = 1; // Escala inicial del botón SÍ

// Mover el botón NO y hacer crecer el SÍ
noBtn.addEventListener('mouseover', () => {
    // 1. Hacer crecer el botón SÍ
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // 2. Mover el botón NO evitando el área del botón SÍ
    const cardRect = card.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    
    // Margen de seguridad para que no se encimen
    const margin = 20;

    let randomX, randomY;
    let isOverlapping = true;

    // Intentar encontrar una posición que no choque con el botón SÍ
    while (isOverlapping) {
        randomX = Math.random() * (cardRect.width - noRect.width - 40) + 20;
        randomY = Math.random() * (cardRect.height - noRect.height - 40) + 20;

        // Convertir coordenadas relativas a absolutas respecto a la card para comparar
        const absoluteNoX = cardRect.left + randomX;
        const absoluteNoY = cardRect.top + randomY;

        // Verificar si la nueva posición del NO choca con el rectángulo actual del SÍ
        const overlapX = absoluteNoX < yesRect.right + margin && absoluteNoX + noRect.width > yesRect.left - margin;
        const overlapY = absoluteNoY < yesRect.bottom + margin && absoluteNoY + noRect.height > yesRect.top - margin;

        if (!(overlapX && overlapY)) {
            isOverlapping = false;
        }
    }

    noBtn.style.left = randomX + 'px'; 
    noBtn.style.top = randomY + 'px';
});

// Click en SÍ
yesBtn.addEventListener('click', () => {
    questionScreen.classList.add('hidden');
    successScreen.classList.remove('hidden');
    startConfetti();
});

// Confeti (Tonos azules)
function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#0288D1', '#29B6F6', '#81D4FA', '#B3E5FC', '#01579B', '#FFFFFF'];

    for (let i = 0; i < 300; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 5 + 2,
            angle: Math.random() * 360,
            spin: Math.random() * 0.2 - 0.1
        });
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach((p) => {
            ctx.save();
            ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
            ctx.rotate(p.angle);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
            p.y += p.speed;
            p.angle += p.spin;
            if (p.y > canvas.height) { p.y = -20; p.x = Math.random() * canvas.width; }
        });
        requestAnimationFrame(update);
    }
    update();
}