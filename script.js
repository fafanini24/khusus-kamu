// ============================================================
// script.js — Website Bucin 💖
// JavaScript: animasi partikel, interaksi DOM, jam, pesan
// ============================================================

// ── Data Pesan Semangat ───────────────────────────────────
const pesanSemangat = [
  "Kamu bikin hari jadi lebih berwarna! 🌈",
  "Semangat pagii~ kamu pasti bisa! 💪✨",
  "Jangan lupa sarapan yaaa, sayang! 🍳🧇",
  "Senyum dikit dong, cantik banget! 😊💕",
  "Kamu spesial banget tau gak sih! 💖🌟",
  "Have a wonderful day, bestie! 🌸☀️",
  "Tetep semangat ya, support 100%! 💌",
  "Kamu terhebat yang pernah ada! 🏆💗",
  "Hari ini pasti seru bareng kamu! 🎉",
  "Kamu cantik luar dalam, seriously! 🌺",
];

const pesanKucingRandom = [
  "Nyum nyum, sarapan dulu yuk! 🍳",
  "Hug virtual dari sini~ 🤗",
  "Jangan lupa minum air putih ya! 💧",
  "Kamu terbaik sedunia! 🌍💕",
  "Semangat, semangat, semangat! 🔥",
];

const HEART_EMOJIS = ['💖','💕','💗','💘','💝','🩷','❤️','💞','💓','💟'];

let pesanIdx    = 0;
let kucingIdx   = 0;
let clickCount  = 0;
let totalCinta  = 0;

// ── Jam Real-time ─────────────────────────────────────────
function updateJam() {
  const now  = new Date();
  const jam  = String(now.getHours()).padStart(2, '0');
  const mnt  = String(now.getMinutes()).padStart(2, '0');
  const dtk  = String(now.getSeconds()).padStart(2, '0');
  const el   = document.getElementById('jamDisplay');
  if (el) el.textContent = `⏰ ${jam}:${mnt}:${dtk}`;
}

// ── Greeting berdasarkan waktu (pagi/siang/sore/malam) ────
function getGreeting() {
  const jam = new Date().getHours();
  if (jam >= 5  && jam < 11) return { salam: "Selamat Pagi",   icon: "🌅", sub: "Hari yang cerah menunggumu!" };
  if (jam >= 11 && jam < 15) return { salam: "Selamat Siang",  icon: "☀️", sub: "Tetap semangat yaaa!" };
  if (jam >= 15 && jam < 18) return { salam: "Selamat Sore",   icon: "🌇", sub: "Sudah istirahat belum?" };
  return                             { salam: "Selamat Malam",  icon: "🌙", sub: "Jangan lupa istirahat ya!" };
}

// ── Tampilkan pesan greeting ──────────────────────────────
function tampilGreeting() {
  const g = getGreeting();
  const elTitle = document.getElementById('greetingTitle');
  const elSub   = document.getElementById('greetingSub');
  if (elTitle) elTitle.innerHTML = `Hai, ${g.salam} yaa<br>Cantik! ${g.icon}`;
  if (elSub)   elSub.textContent = g.sub;
}

// ── Kirim cinta: muncul hati terbang ─────────────────────
function kirimCinta() {
  clickCount++;
  totalCinta += Math.floor(Math.random() * 10) + 5;

  // Update pesan
  const msgEl = document.getElementById('msgBox');
  if (msgEl) {
    msgEl.textContent = pesanSemangat[pesanIdx % pesanSemangat.length];
    pesanIdx++;
    msgEl.style.transform = 'scale(1.04)';
    setTimeout(() => { msgEl.style.transform = 'scale(1)'; }, 200);
  }

  // Update counter
  const ctrEl = document.getElementById('cintaCounter');
  if (ctrEl) ctrEl.textContent = `💌 ${totalCinta.toLocaleString('id-ID')} cinta terkirim!`;

  // Terbangkan banyak hati
  const jumlah = Math.min(6 + clickCount, 16);
  for (let i = 0; i < jumlah; i++) {
    setTimeout(() => terbanginHati(), i * 90);
  }
}

// ── Mascot diklik ─────────────────────────────────────────
function klikMascot() {
  const msgEl = document.getElementById('msgBox');
  if (msgEl) {
    msgEl.textContent = pesanKucingRandom[kucingIdx % pesanKucingRandom.length];
    kucingIdx++;
  }
  // Hati kecil dari mascot
  for (let i = 0; i < 5; i++) {
    setTimeout(() => terbanginHati(true), i * 80);
  }
}

// ── Buat satu hati terbang (DOM manipulation) ─────────────
function terbanginHati(dariTengah = false) {
  const el = document.createElement('div');
  el.className = 'floating-love';

  // Pilih emoji acak
  el.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];

  // Posisi acak di bawah layar
  const startX = dariTengah
    ? 40 + Math.random() * 20
    : 10 + Math.random() * 80;

  el.style.left     = startX + '%';
  el.style.bottom   = '80px';
  el.style.fontSize = (14 + Math.random() * 20) + 'px';

  const dur = 1.8 + Math.random() * 1.4;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay   = '0s';

  document.body.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 100);
}

// ── Reset semua ───────────────────────────────────────────
function resetCinta() {
  clickCount = 0;
  totalCinta = 0;
  pesanIdx   = 0;

  const msgEl = document.getElementById('msgBox');
  if (msgEl) msgEl.textContent = '✨ Klik tombol di bawah untuk kirim semangat pagi!';

  const ctrEl = document.getElementById('cintaCounter');
  if (ctrEl) ctrEl.textContent = '';

  // Burst hati kecil
  for (let i = 0; i < 8; i++) {
    setTimeout(() => terbanginHati(), i * 60);
  }
}

// ── Canvas: Partikel hati melayang di background ──────────
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Buat partikel
  const particles = [];
  const TOTAL = 35;

  for (let i = 0; i < TOTAL; i++) {
    particles.push(buatPartikel(true));
  }

  function buatPartikel(acak = false) {
    return {
      x:     Math.random() * window.innerWidth,
      y:     acak
               ? Math.random() * window.innerHeight
               : window.innerHeight + 30,
      size:  10 + Math.random() * 18,
      speed: 0.5 + Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 0.5,
      rot:   Math.random() * Math.PI * 2,
      rspd:  (Math.random() - 0.5) * 0.03,
      sym:   HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      alpha: 0.35 + Math.random() * 0.45,
      wave:  Math.random() * Math.PI * 2,
    };
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;

    particles.forEach(p => {
      // Gerak naik + ombak kiri-kanan
      p.y    -= p.speed;
      p.wave += 0.02;
      p.x    += Math.sin(p.wave) * 0.4 + p.drift;
      p.rot  += p.rspd;

      // Reset jika keluar layar atas
      if (p.y < -40) {
        Object.assign(p, buatPartikel(false));
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.font        = p.size + 'px serif';
      ctx.textAlign   = 'center';
      ctx.textBaseline= 'middle';
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillText(p.sym, 0, 0);
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

// ── Init saat DOM siap ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  tampilGreeting();
  updateJam();
  setInterval(updateJam, 1000);

  // Pesan awal
  const msgEl = document.getElementById('msgBox');
  if (msgEl) msgEl.textContent = '✨ Klik tombol di bawah untuk kirim semangat pagi!';

  // Auto terbangkan hati kecil setiap 4 detik
  setInterval(() => {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => terbanginHati(), i * 200);
    }
  }, 4000);
});
