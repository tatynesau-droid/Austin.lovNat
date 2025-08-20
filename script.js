document.addEventListener('DOMContentLoaded', () => {

    // --- Animación de la barra de progreso ---
    const progressBar = document.querySelector('.progress');
    const percentageText = document.querySelector('.percentage');
    const loveMeter = document.querySelector('.love-meter');
    const targetPercentage = parseInt(progressBar.dataset.progress);
    
    let currentPercentage = 0;
    const interval = setInterval(() => {
        if (currentPercentage >= targetPercentage) {
            clearInterval(interval);
            loveMeter.classList.add('completed');
        } else {
            currentPercentage++;
            progressBar.style.width = `${currentPercentage}%`;
            percentageText.textContent = `${currentPercentage}%`;
            if (currentPercentage === targetPercentage) {
                percentageText.style.transform = 'scale(1.2)';
            }
        }
    }, 30); // Incrementa cada 30ms para una animación suave

    // --- Animación de Fuegos Artificiales (Interactiva) ---
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.pointerEvents = 'auto'; // Habilita la interacción con el mouse/touch

    let particles = [];
    const colors = ['255,105,180', '255,255,0', '147,112,219', '255,165,0', '173,216,230'];

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.vx = (Math.random() - 0.5) * 8;
            this.vy = (Math.random() - 0.5) * 8;
            this.size = Math.random() * 5 + 1;
            this.color = color;
            this.alpha = 1;
            this.decay = 0.02;
            this.gravity = 0.05;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += this.gravity;
            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.fill();
            ctx.restore();
        }
    }

    function createFirework(x, y) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 150; i++) {
            particles.push(new Particle(x, y, color));
        }
    }

    function animateFireworks() {
        requestAnimationFrame(animateFireworks);
        ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles = particles.filter(p => p.alpha > 0.01);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
    }

    canvas.addEventListener('click', (e) => {
        createFirework(e.clientX, e.clientY);
    });

    animateFireworks();
    
    // --- Efecto de corazones que caen (opcional) ---
    // Puedes descomentar este código si quieres corazones flotando
    // let hearts = [];
    // function createHeart() {
    //     hearts.push({
    //         x: Math.random() * canvas.width,
    //         y: -20,
    //         size: Math.random() * 20 + 10,
    //         vy: Math.random() * 2 + 1,
    //         opacity: 1
    //     });
    // }
    // setInterval(createHeart, 500);
    //
    // function drawHearts() {
    //     hearts.forEach(h => {
    //         ctx.fillStyle = 'rgba(255, 105, 180, ' + h.opacity + ')';
    //         ctx.font = h.size + 'px Arial';
    //         ctx.fillText('❤️', h.x, h.y);
    //         h.y += h.vy;
    //         h.opacity -= 0.005;
    //     });
    //     hearts = hearts.filter(h => h.y < canvas.height && h.opacity > 0);
    // }
    //
    // function animateAll() {
    //     requestAnimationFrame(animateAll);
    //     // Mantén el canvas limpio para los fuegos artificiales y dibuja los corazones
    //     drawHearts();
    // }
    // animateAll();
});