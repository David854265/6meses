/* ============================================================
   Timeline CORTIS — JS Corregido
   ============================================================ */

/* ✅ openEra recibe el elemento directamente como parámetro */
function openEra(eraName, el) {
    document.querySelectorAll('.era-detail').forEach(m => m.classList.remove('active'));

    const modal = document.getElementById('modal-' + eraName);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    document.querySelectorAll('.era').forEach(e => e.classList.remove('active'));
    if (el) el.classList.add('active');
}

function closeEra() {
    document.querySelectorAll('.era-detail').forEach(m => m.classList.remove('active'));
    document.querySelectorAll('.era').forEach(e => e.classList.remove('active'));
    document.body.style.overflow = 'auto';
}

document.querySelectorAll('.era-detail').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) closeEra();
    });
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeEra();
});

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
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 0.5;
        } else {
            if (Math.random() > 0.5) { this.x = Math.random() * canvas.width; this.y = -10; }
            else                      { this.x = -10; this.y = Math.random() * canvas.height * 0.4; }
        }
    }
    draw() {
        ctx.save();
        const grad = ctx.createLinearGradient(
            this.x, this.y,
            this.x - this.len * Math.cos(this.angle),
            this.y - this.len * Math.sin(this.angle)
        );
        grad.addColorStop(0, `rgba(200,255,180,${this.opacity})`);
        grad.addColorStop(1, "rgba(200,255,180,0)");
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.len * Math.cos(this.angle), this.y - this.len * Math.sin(this.angle));
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1.5;
        ctx.stroke();
        ctx.restore();
    }
    update() {
        this.x += this.dx; this.y += this.dy;
        if (this.x > canvas.width + 100 || this.y > canvas.height + 100) this.reset(false);
    }
}

const staticStars = Array.from({ length: 180 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.2 + 0.3,
    op: Math.random() * 0.7 + 0.3,
}));

function drawStaticStars() {
    staticStars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.op})`;
        ctx.fill();
    });
}

const shootingStars = Array.from({ length: 15 }, () => new ShootingStar());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStaticStars();
    shootingStars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
}
animate();

/* ==================== QUIZ CORTIS ==================== */
const quizData = {
    members: {
        martin:     { name: "MARTIN",     role: "Rap • Desde 2025",  color: "#FF006E", photo: "martin.jpg",      desc: "Eres un líder nato. Tienes la capacidad de unir a las personas y crear algo nuevo. Eres audaz, creativo y no temes romper las reglas." },
        james:      { name: "JAMES",      role: "Rap • Desde 2025",  color: "#3A86FF", photo: "james.png",       desc: "Eres un artista en constante evolución. Combinas gracia y fuerza, con una disciplina inquebrantable para perfeccionar cada detalle." },
        juhoon:     { name: "JUHOON",     role: "Voz • Desde 2025",  color: "#FFBE0B", photo: "juhoon.jpg",      desc: "Eres un creador de mundos. Ves posibilidades donde otros ven límites. Tu mente funciona en melodías y ritmos únicos." },
        seonghyeon: { name: "SEONGHYEON", role: "Voz • Desde 2025",  color: "#8338EC", photo: "seonghyeon.png",  desc: "Eres pura energía y carisma. Tienes una presencia magnética que ilumina cualquier espacio. Auténtico y sin filtros." },
        keonho:     { name: "KEONHO",     role: "Voz • Desde 2025",  color: "#06FFA5", photo: "keonho.jpeg",     desc: "Eres la frescura que el mundo necesita. Juventud eterna con madurez sorprendente. Adaptable y siempre listo para aprender." }
    },
    questions: [
        { text: "Es sábado por la noche y tienes el apartamento para ti solo. ¿Qué haces?",
          options: [
            { text: "Organizo una sesión de creación con amigos", emoji: "🎨", member: "martin" },
            { text: "Practico mi hobby hasta perfeccionarlo",      emoji: "💪", member: "james" },
            { text: "Experimento con música/beats nuevos",         emoji: "🎧", member: "juhoon" },
            { text: "Me preparo para salir y brillar",             emoji: "✨", member: "seonghyeon" },
            { text: "Aprendo algo nuevo viendo tutoriales",        emoji: "📚", member: "keonho" }
          ]
        },
        { text: "En un proyecto grupal, ¿cuál es tu rol natural?",
          options: [
            { text: "El que dirige y toma decisiones",    emoji: "👑", member: "martin" },
            { text: "El que perfecciona cada detalle",    emoji: "🔍", member: "james" },
            { text: "El que propone ideas locas",         emoji: "💡", member: "juhoon" },
            { text: "El que motiva al equipo",            emoji: "🔥", member: "seonghyeon" },
            { text: "El que adapta y apoya donde se necesite", emoji: "🤝", member: "keonho" }
          ]
        },
        { text: "¿Qué tipo de música describe mejor tu personalidad?",
          options: [
            { text: "Hip-hop con mensaje poderoso",  emoji: "🎤", member: "martin" },
            { text: "R&B suave y técnico",           emoji: "🎵", member: "james" },
            { text: "Experimental y única",          emoji: "🎹", member: "juhoon" },
            { text: "Trap energético y audaz",       emoji: "🔊", member: "seonghyeon" },
            { text: "Pop fresco y versátil",         emoji: "🌟", member: "keonho" }
          ]
        },
        { text: "Tu mayor fortaleza es...",
          options: [
            { text: "Ver el panorama completo",            emoji: "🎯", member: "martin" },
            { text: "La disciplina inquebrantable",        emoji: "⏰", member: "james" },
            { text: "Pensar diferente a los demás",        emoji: "🧠", member: "juhoon" },
            { text: "Conectar con la gente al instante",   emoji: "💫", member: "seonghyeon" },
            { text: "Aprender y mejorar rápido",           emoji: "📈", member: "keonho" }
          ]
        },
        { text: "¿Cómo manejas el estrés o la presión?",
          options: [
            { text: "Tomo el control y organizo todo",  emoji: "🗂️", member: "martin" },
            { text: "Me enfoco en practicar más",       emoji: "🎭", member: "james" },
            { text: "Me aislo y creo algo nuevo",       emoji: "🎨", member: "juhoon" },
            { text: "Salgo y disfruto la vida",         emoji: "🎉", member: "seonghyeon" },
            { text: "Busco ayuda y aprendo del proceso",emoji: "🌱", member: "keonho" }
          ]
        },
        { text: "Tu estilo personal se describe como...",
          options: [
            { text: "Statement pieces que marcan tendencia", emoji: "👔", member: "martin" },
            { text: "Elegante y cuidado al detalle",        emoji: "👞", member: "james" },
            { text: "Único y vanguardista",                 emoji: "🎩", member: "juhoon" },
            { text: "Audaz y llamativo",                    emoji: "👑", member: "seonghyeon" },
            { text: "Cómodo pero con personalidad",         emoji: "👟", member: "keonho" }
          ]
        },
        { text: "¿Qué significa para ti 'Color Outside the Lines'?",
          options: [
            { text: "Liderar el cambio y romper barreras",      emoji: "🚀", member: "martin" },
            { text: "Perfeccionar el arte más allá de límites", emoji: "🎭", member: "james" },
            { text: "Crear algo que nunca existió antes",       emoji: "🌈", member: "juhoon" },
            { text: "Ser auténtico sin importar qué",           emoji: "🔥", member: "seonghyeon" },
            { text: "Crecer y evolucionar constantemente",      emoji: "✨", member: "keonho" }
          ]
        },
        { text: "Pregunta BONUS: ¿Qué superpoder creativo tendrías?",
          options: [
            { text: "Inspirar a masas a seguir mi visión",      emoji: "🌟", member: "martin" },
            { text: "Dominar cualquier habilidad en 24h",       emoji: "⚡", member: "james" },
            { text: "Materializar mis ideas al instante",       emoji: "🎨", member: "juhoon" },
            { text: "Contagiar energía positiva a distancia",   emoji: "⚡", member: "seonghyeon" },
            { text: "Adaptarme y brillar en cualquier situación", emoji: "🔄", member: "keonho" }
          ]
        }
    ]
};

let currentQ = 0;
let scores = { martin:0, james:0, juhoon:0, seonghyeon:0, keonho:0 };

function startQuiz() {
    document.getElementById('quizStart').style.display = 'none';
    document.getElementById('quizGame').style.display  = 'block';
    currentQ = 0;
    scores = { martin:0, james:0, juhoon:0, seonghyeon:0, keonho:0 };
    showQuestion();
}

function showQuestion() {
    const q = quizData.questions[currentQ];
    document.getElementById('currentQ').textContent  = currentQ + 1;
    document.getElementById('qNumber').textContent   = String(currentQ + 1).padStart(2,'0');
    document.getElementById('qText').textContent     = q.text;

    /* ✅ Usa los IDs renombrados */
    document.getElementById('quizProgressFill').style.width =
        ((currentQ / quizData.questions.length) * 100) + '%';

    const grid = document.getElementById('optionsGrid');
    grid.innerHTML = '';
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="emoji">${opt.emoji}</span> ${opt.text}`;
        btn.onclick = () => selectOption(opt.member);
        grid.appendChild(btn);
    });
}

function selectOption(member) {
    scores[member]++;
    currentQ++;
    if (currentQ < quizData.questions.length) {
        const card = document.getElementById('questionCard');
        card.style.animation = 'none';
        setTimeout(() => { card.style.animation = 'slideIn 0.4s ease'; showQuestion(); }, 50);
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quizGame').style.display   = 'none';
    document.getElementById('quizResult').style.display = 'block';

    const sorted    = Object.entries(scores).sort((a,b) => b[1]-a[1]);
    const winnerKey = sorted[0][0];
    const runnerKey = sorted[1][0];
    const winner    = quizData.members[winnerKey];
    const runner    = quizData.members[runnerKey];
    const matchPct  = Math.round((sorted[0][1] / quizData.questions.length) * 100);

    const reveal = document.getElementById('memberReveal');
    reveal.style.borderColor = winner.color;

    document.getElementById('memberGlow').style.background  = winner.color;
    document.getElementById('memberImg').src                = winner.photo;
    document.getElementById('memberImg').style.borderColor  = winner.color;
    document.getElementById('memberName').textContent       = winner.name;
    document.getElementById('memberName').style.color       = winner.color;
    document.getElementById('memberRole').textContent       = winner.role;
    document.getElementById('memberDesc').textContent       = winner.desc;
    document.getElementById('matchPercent').textContent     = matchPct + '%';
    document.getElementById('matchPercent').style.color     = winner.color;
    document.getElementById('secondMember').textContent     = runner.name;
    document.getElementById('secondMember').style.color     = runner.color;

    createQuizConfetti(winner.color);

    /* Audio opcional */
    if (!window.quizAudio) {
        const audio = new Audio('whatyouwant (1).mp3');
        audio.volume = 0.3;
        audio.loop   = true;
        audio.play().catch(() => {});
        window.quizAudio = audio;
    }
}

function createQuizConfetti(color) {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const c = document.createElement('div');
            c.style.cssText = `
                position:fixed; left:${Math.random()*100}vw; top:-10px;
                width:10px; height:10px; background:${color};
                border-radius:50%; pointer-events:none; z-index:9999;
                animation:fall ${Math.random()*3+2}s linear forwards;
            `;
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 5000);
        }, i * 50);
    }
    if (!document.getElementById('confetti-style')) {
        const s = document.createElement('style');
        s.id = 'confetti-style';
        s.textContent = `@keyframes fall { to { transform: translateY(100vh) rotate(360deg); opacity:0; } }`;
        document.head.appendChild(s);
    }
}

function shareResult() {
    const name = document.getElementById('memberName').textContent;
    const text = `¡Mi bias en CORTIS es ${name}! 🎨✨ #CORTIS #ColorOutsideTheLines`;
    if (navigator.share) {
        navigator.share({ title: 'Mi Bias en CORTIS', text, url: window.location.href });
    } else {
        navigator.clipboard.writeText(text);
        alert('¡Resultado copiado al portapapeles!');
    }
}

function restartQuiz() {
    if (window.quizAudio) { window.quizAudio.pause(); window.quizAudio.currentTime = 0; window.quizAudio = null; }
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizStart').style.display  = 'block';
    currentQ = 0;
    scores = { martin:0, james:0, juhoon:0, seonghyeon:0, keonho:0 };
}

/* ==================== KONAMI CODE ==================== */
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;

document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === konamiCode[konamiIdx].toLowerCase()) {
        konamiIdx++;
        const hint = document.getElementById('konamiHint');
        hint.style.color = 'var(--green-neon)';
        setTimeout(() => hint.style.color = 'rgba(255,255,255,0.1)', 200);
        if (konamiIdx === konamiCode.length) { activateSecret(); konamiIdx = 0; }
    } else {
        konamiIdx = 0;
    }
});

function activateSecret() {
    document.body.style.animation = 'rainbowBg 5s ease';
    setTimeout(() => document.body.style.animation = '', 5000);
    const msg = document.createElement('div');
    msg.innerHTML = '🎮 SECRET UNLOCKED: RAINBOW MODE!';
    msg.style.cssText = `
        position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
        background:linear-gradient(45deg,#ff006e,#3a86ff,#ffbe0b,#8338ec,#06ffa5);
        padding:30px 50px; border-radius:20px; font-size:1.5rem;
        font-weight:bold; z-index:9999; animation:fadeInOut 3s ease;
    `;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
    if (!document.getElementById('rainbow-style')) {
        const s = document.createElement('style');
        s.id = 'rainbow-style';
        s.textContent = `
            @keyframes rainbowBg { 0%,100%{filter:hue-rotate(0deg)} 50%{filter:hue-rotate(180deg)} }
            @keyframes fadeInOut  { 0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.8)} 50%{opacity:1;transform:translate(-50%,-50%) scale(1)} }
        `;
        document.head.appendChild(s);
    }
}

/* ==================== NAVBAR ==================== */
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => document.getElementById('navLinks').classList.remove('active'));
});