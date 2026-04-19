/* ============================================================
   Interactividad completa del sitio — CORTIS Edition
   ============================================================ */

/* ======= MODAL ROMÁNTICO ======= */
const mensajeBtn = document.getElementById("mensajeBtn");
const modal      = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

mensajeBtn.addEventListener("click", () => {
    alert("obvio no nadmas es este mensaje corazon, despues de este mensaje bonito que viene le das para abajo en la pagina 🔥🔥");
    modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => modal.classList.add("hidden"));

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});

/* ======= ANIMACIÓN FADE-IN PARA SECCIONES ======= */
const secciones = document.querySelectorAll(".section");

function mostrarSecciones() {
    secciones.forEach(sec => {
        if (sec.getBoundingClientRect().top < window.innerHeight - 100)
            sec.style.animation = "fadeIn 1.5s forwards";
    });
}
window.addEventListener("scroll", mostrarSecciones);

/* ======= LLUVIA DE ESTRELLAS FUGACES ======= */
const canvas = document.getElementById("starsCanvas");
const ctx    = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class ShootingStar {
    constructor() { this.reset(true); }

    reset(initial = false) {
        this.len     = Math.random() * 120 + 60;
        this.speed   = Math.random() * 6 + 4;
        this.opacity = Math.random() * 0.8 + 0.2;
        this.angle   = Math.PI / 4;
        this.dx      = Math.cos(this.angle) * this.speed;
        this.dy      = Math.sin(this.angle) * this.speed;

        if (initial) {
            // Distribuidas por toda la pantalla al arrancar
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 0.5;
        } else {
            // Al reiniciar: nacen desde arriba o desde la izquierda
            if (Math.random() > 0.5) {
                this.x = Math.random() * canvas.width;
                this.y = -10;
            } else {
                this.x = -10;
                this.y = Math.random() * canvas.height * 0.4;
            }
        }
    }

    draw() {
        ctx.save();
        const grad = ctx.createLinearGradient(
            this.x, this.y,
            this.x - this.len * Math.cos(this.angle),
            this.y - this.len * Math.sin(this.angle)
        );
        // Color verde lima / blanco para coincidir con paleta CORTIS
        grad.addColorStop(0, `rgba(200, 255, 180, ${this.opacity})`);
        grad.addColorStop(1, "rgba(200, 255, 180, 0)");

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
            this.x - this.len * Math.cos(this.angle),
            this.y - this.len * Math.sin(this.angle)
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1.5;
        ctx.stroke();
        ctx.restore();
    }

    update() {
        this.x += this.dx;
        this.y += this.dy;
        if (this.x > canvas.width + 100 || this.y > canvas.height + 100)
            this.reset(false);
    }
}

// Estrellas estáticas de fondo
const staticStars = Array.from({ length: 180 }, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    r:  Math.random() * 1.2 + 0.3,
    op: Math.random() * 0.7 + 0.3,
}));

function drawStaticStars() {
    staticStars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.op})`;
        ctx.fill();
    });
}

// 15 estrellas fugaces
const shootingStars = Array.from({ length: 15 }, () => new ShootingStar());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStaticStars();
    shootingStars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
}
animate();

/* ======= DISCOGRAFÍA — EFECTO 3D + NOTIFICACIÓN CORTIS ======= */
document.querySelectorAll('.vinyl-container').forEach(container => {

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const rotX = ((e.clientY - rect.top)  - rect.height / 2) / 10;
        const rotY = (rect.width / 2 - (e.clientX - rect.left)) / 10;
        container.style.transform =
            `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.05)`;
    });

    container.addEventListener('mouseleave', () => {
        container.style.transform =
            'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });

    container.addEventListener('click', function () {
        const title = this.closest('.vinyl-wrapper')
                          .querySelector('.album-title').textContent;

        document.querySelectorAll('.disc-notification').forEach(n => n.remove());

        const notif = document.createElement('div');
        notif.className  = 'disc-notification';
        notif.textContent = `▶ ${title}`;
        notif.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #aaff00, #00e5ff);
            color: #000;
            padding: 16px 28px;
            border-radius: 50px;
            box-shadow: 0 0 25px rgba(170, 255, 0, 0.6);
            z-index: 9999;
            font-weight: bold;
            font-size: 0.95rem;
            animation: notifIn 0.3s ease;
        `;
        document.body.appendChild(notif);

        // Inyectar keyframes solo una vez
        if (!document.getElementById('notif-style')) {
            const s = document.createElement('style');
            s.id = 'notif-style';
            s.textContent = `
                @keyframes notifIn  { from { transform:translateX(300px); opacity:0; }
                                      to   { transform:translateX(0);     opacity:1; } }
                @keyframes notifOut { from { transform:translateX(0);     opacity:1; }
                                      to   { transform:translateX(300px); opacity:0; } }
            `;
            document.head.appendChild(s);
        }

        setTimeout(() => {
            notif.style.animation = 'notifOut 0.3s ease forwards';
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    });
});

/* ======= PREVIEW DE CANCIONES — SPOTIFY + NEÓN ======= */

const songIds = ['song1','song2','song3','song4','song5'];

function createVisualizer(id, n = 20) {
    const c = document.getElementById(`viz-${id}`);
    if (!c) return;
    c.innerHTML = '';
    for (let i = 0; i < n; i++) {
        const b = document.createElement('div');
        b.className = 'bar';
        b.style.height = '15%';
        c.appendChild(b);
    }
}
songIds.forEach(id => createVisualizer(id));

function animateViz(songId, flag) {
    const bars = document.querySelectorAll(`#viz-${songId} .bar`);
    const iv = setInterval(() => {
        if (!flag.on) { clearInterval(iv); bars.forEach(b => b.style.height = '15%'); return; }
        bars.forEach(b => b.style.height = (Math.random() * 85 + 15) + '%');
    }, 90);
    return iv;
}

let curAudio = null, curIv = null, curFlag = null;
const PREVIEW = 15;

function resetCard(audio, btn, card, fill, timeEl, curEl) {
    audio.pause(); audio.currentTime = 0;
    btn.textContent = '▶';
    btn.removeAttribute('data-playing');
    card.classList.remove('playing');
    fill.style.width = '0%';
    timeEl.textContent = '0:15';
    if (curEl) curEl.textContent = '0:00';
    // Resetea el play-indicator del vinilo
    const pi = card.querySelector('.play-indicator');
    if (pi) pi.textContent = '▶';
    if (curFlag) curFlag.on = false;
    clearInterval(curIv);
    curAudio = null; curFlag = null;
}

function togglePlay(songId, btn) {
    const audio = document.getElementById(`audio-${songId}`);
    const card  = btn.closest('.song-card');
    const fill  = document.getElementById(`progress-${songId}`);
    const tEl   = document.getElementById(`time-${songId}`);
    const cEl   = document.getElementById(`cur-${songId}`);
    const pi    = document.getElementById(`pi-${songId}`);

    // Detener canción anterior si hay una
    if (curAudio && curAudio !== audio) {
        const pc = document.querySelector('.song-card.playing');
        const pb = document.querySelector('.play-btn[data-playing]');
        const ps = pc?.dataset.preview;
        const pf = ps ? document.getElementById(`progress-${ps}`) : null;
        const pt = ps ? document.getElementById(`time-${ps}`) : null;
        const pc2= ps ? document.getElementById(`cur-${ps}`) : null;
        if (pb && pc && pf && pt) resetCard(curAudio, pb, pc, pf, pt, pc2);
    }

    if (audio.paused) {
        audio.play().catch(() => {});
        btn.textContent = '⏸';
        btn.setAttribute('data-playing', '1');
        if (pi) pi.textContent = '⏸';
        card.classList.add('playing');
        curAudio = audio;

        const flag = { on: true };
        curFlag = flag;
        curIv   = animateViz(songId, flag);

        const tick = setInterval(() => {
            if (audio.paused) { clearInterval(tick); return; }
            const e = audio.currentTime;
            const l = Math.max(0, PREVIEW - e);
            fill.style.width = Math.min((e / PREVIEW) * 100, 100) + '%';
            tEl.textContent  = `0:${Math.floor(l).toString().padStart(2,'0')}`;
            if (cEl) cEl.textContent = `0:${Math.floor(e).toString().padStart(2,'0')}`;
            if (e >= PREVIEW) {
                resetCard(audio, btn, card, fill, tEl, cEl);
                clearInterval(tick);
            }
        }, 100);

    } else {
        resetCard(audio, btn, card, fill, tEl, cEl);
        btn.textContent = '▶';
    }
}