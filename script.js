// ── NAVBAR ──
function toggleDrawer() {
  document.getElementById('drawer').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}
function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ── THEME TOGGLE ──
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
  // redraw graph with new bg
  if (typeof drawGraph === 'function') drawGraph();
}
// Apply saved theme on load
(function() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

// ── READING PROGRESS BAR ──
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById('readProgress').style.width = pct + '%';
});

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ── FLOATING PARTICLES ──
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#00e5cc', '#a855f7', '#f472b6', '#fbbf24', '#34d399'];
  const SYMBOLS = ['f⁻¹', 'x', 'y', '∘', '→', 'f', '∀', '∃', '∈'];

  for (let i = 0; i < 28; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 3 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      alpha: Math.random() * 0.4 + 0.1,
      isSymbol: Math.random() > 0.6,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.globalAlpha = isDark ? p.alpha : p.alpha * 0.5;
      if (p.isSymbol) {
        ctx.fillStyle = p.color;
        ctx.font = `${p.size * 5 + 8}px JetBrains Mono, monospace`;
        ctx.fillText(p.symbol, p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
})();

// active nav pill on scroll
const sections = ['materi','sifat','contoh','latihan','grafik','kuis'];
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY + 80; // offset navbar height
  let cur = sections[0];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollTop) cur = id;
  });
  document.querySelectorAll('.nav-pills a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
});

// ── ACCORDION ──
function toggleAcc(id) {
  const item = document.getElementById(id);
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── SIFAT MODAL ──
const sifatData = {
  1: {
    title: "Invers dari Invers",
    formula: "(f⁻¹)⁻¹ = f",
    explanation: "Jika kita mengambil invers dari fungsi invers, kita akan kembali ke fungsi aslinya.",
    example: `<strong>Contoh:</strong><br>
      Diketahui f(x) = 3x + 2<br><br>
      <strong>Langkah 1:</strong> Cari f⁻¹(x)<br>
      y = 3x + 2 → x = 3y + 2 → y = (x - 2)/3<br>
      <span class="mh mh-cyan">f⁻¹(x) = (x - 2)/3</span><br><br>
      <strong>Langkah 2:</strong> Cari (f⁻¹)⁻¹(x)<br>
      y = (x - 2)/3 → x = (y - 2)/3 → 3x = y - 2 → y = 3x + 2<br>
      <span class="mh mh-green">(f⁻¹)⁻¹(x) = 3x + 2 = f(x) ✓</span>`
  },
  2: {
    title: "Refleksi Grafik",
    formula: "Grafik f⁻¹ adalah cerminan f terhadap y = x",
    explanation: "Setiap titik (a, b) pada grafik f akan menjadi titik (b, a) pada grafik f⁻¹.",
    example: `<strong>Contoh:</strong><br>
      f(x) = 2x - 1 melewati titik-titik:<br>
      • (0, -1)<br>
      • (1, 1)<br>
      • (2, 3)<br><br>
      f⁻¹(x) = (x + 1)/2 melewati titik-titik:<br>
      • (-1, 0) ← cerminan dari (0, -1)<br>
      • (1, 1) ← cerminan dari (1, 1)<br>
      • (3, 2) ← cerminan dari (2, 3)<br><br>
      <span class="mh mh-purple">Titik yang berada di garis y = x tidak berubah posisi!</span>`
  },
  3: {
    title: "Komposisi = Identitas",
    formula: "f(f⁻¹(x)) = f⁻¹(f(x)) = x",
    explanation: "Komposisi fungsi dengan inversnya selalu menghasilkan fungsi identitas I(x) = x.",
    example: `<strong>Contoh:</strong><br>
      f(x) = 5x - 3, maka f⁻¹(x) = (x + 3)/5<br><br>
      <strong>Cek 1:</strong> f(f⁻¹(x))<br>
      = f((x + 3)/5)<br>
      = 5 · (x + 3)/5 - 3<br>
      = (x + 3) - 3<br>
      <span class="mh mh-cyan">= x ✓</span><br><br>
      <strong>Cek 2:</strong> f⁻¹(f(x))<br>
      = f⁻¹(5x - 3)<br>
      = ((5x - 3) + 3)/5<br>
      = 5x/5<br>
      <span class="mh mh-green">= x ✓</span>`
  },
  4: {
    title: "Domain & Range Tukar",
    formula: "Domain f⁻¹ = Range f, Range f⁻¹ = Domain f",
    explanation: "Domain dan range saling bertukar posisi antara fungsi dan inversnya.",
    example: `<strong>Contoh:</strong><br>
      f: A → B dengan f(x) = 2x + 1<br>
      Domain f = A = {1, 2, 3}<br>
      Range f = B = {3, 5, 7}<br><br>
      f⁻¹: B → A dengan f⁻¹(x) = (x - 1)/2<br>
      <span class="mh mh-cyan">Domain f⁻¹ = {3, 5, 7} = Range f</span><br>
      <span class="mh mh-purple">Range f⁻¹ = {1, 2, 3} = Domain f</span><br><br>
      <strong>Pemetaan:</strong><br>
      f: 1→3, 2→5, 3→7<br>
      f⁻¹: 3→1, 5→2, 7→3`
  },
  5: {
    title: "Invers Komposisi",
    formula: "(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹",
    explanation: "Invers dari komposisi dua fungsi adalah komposisi inversnya dengan urutan terbalik.",
    example: `<strong>Contoh:</strong><br>
      f(x) = 2x, g(x) = x + 3<br>
      f⁻¹(x) = x/2, g⁻¹(x) = x - 3<br><br>
      <strong>Cara 1 (Langsung):</strong><br>
      (g∘f)(x) = g(2x) = 2x + 3<br>
      (g∘f)⁻¹(x) = (x - 3)/2<br><br>
      <strong>Cara 2 (Rumus):</strong><br>
      (g∘f)⁻¹ = f⁻¹∘g⁻¹<br>
      = f⁻¹(g⁻¹(x))<br>
      = f⁻¹(x - 3)<br>
      = (x - 3)/2 ✓<br><br>
      <span class="mh mh-yellow">Ingat: Urutan TERBALIK!</span>`
  },
  6: {
    title: "Fungsi Ganjil",
    formula: "Jika f ganjil dan bijektif, maka f⁻¹ juga ganjil",
    explanation: "Fungsi ganjil memenuhi f(-x) = -f(x). Sifat ini dipertahankan oleh inversnya.",
    example: `<strong>Contoh:</strong><br>
      f(x) = x³ adalah fungsi ganjil karena:<br>
      f(-x) = (-x)³ = -x³ = -f(x) ✓<br><br>
      Inversnya: f⁻¹(x) = ∛x<br><br>
      <strong>Cek apakah f⁻¹ ganjil:</strong><br>
      f⁻¹(-x) = ∛(-x) = -∛x = -f⁻¹(x) ✓<br><br>
      <span class="mh mh-green">Terbukti f⁻¹ juga fungsi ganjil!</span><br><br>
      <strong>Contoh lain:</strong> f(x) = x (fungsi identitas)<br>
      f⁻¹(x) = x (juga ganjil)`
  }
};

function showSifatModal(num) {
  const data = sifatData[num];
  const body = document.getElementById('sifatModalBody');
  body.innerHTML = `
    <div class="modal-header">
      <div class="modal-icon">${num}</div>
      <h2>${data.title}</h2>
    </div>
    <div class="modal-formula">${data.formula}</div>
    <div class="modal-explanation">${data.explanation}</div>
    <div class="modal-example">${data.example}</div>
  `;
  document.getElementById('sifatModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeSifatModal() {
  document.getElementById('sifatModal').classList.remove('show');
  document.body.style.overflow = '';
}

// ── PEMBAHASAN ──
function togglePembahasan(btn) {
  const p = btn.nextElementSibling;
  p.classList.toggle('show');
  btn.textContent = p.classList.contains('show') ? '\u{1F441} Sembunyikan' : '\u{1F441} Lihat Pembahasan';
}

// ── LATIHAN: CEK JAWABAN ──
function cekJawaban(btn) {
  const area = btn.closest('.jawab-area');
  const input = area.querySelector('.jawab-input');
  const soalBody = btn.closest('.soal-body');
  const pembahasan = soalBody.querySelector('.pembahasan');

  if (!input.value.trim()) {
    input.focus();
    input.style.borderColor = 'var(--red)';
    input.placeholder = 'Isi jawaban dulu ya!';
    setTimeout(() => { input.style.borderColor = ''; }, 1500);
    return;
  }

  // disable input & button
  input.disabled = true;
  btn.disabled = true;
  btn.textContent = '✓ Jawaban Tersimpan';

  // show feedback
  let feedback = soalBody.querySelector('.jawab-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'jawab-feedback sudah';
    area.after(feedback);
  }
  feedback.innerHTML = '✏️ Jawabanmu: <span style="color:var(--cyan)">' + input.value + '</span> — Yuk cek pembahasannya!';
  feedback.style.display = 'block';

  // show pembahasan
  pembahasan.classList.add('show');
}

// ── KUIS DATA ──
const soalKuis = [
  {
    q: "Jika f(x) = 4x \u2212 8, maka f\u207B\u00B9(x) adalah...",
    opts: ["(x + 8)/4", "(x \u2212 8)/4", "4x + 8", "(x + 4)/8"],
    ans: 0,
    explain: "y = 4x\u22128 \u2192 4y = x+8 \u2192 f\u207B\u00B9(x) = (x+8)/4"
  },
  {
    q: "Diketahui f(x) = 3x + 6. Nilai f\u207B\u00B9(15) adalah...",
    opts: ["1", "2", "3", "4"],
    ans: 2,
    explain: "f\u207B\u00B9(x) = (x\u22126)/3. f\u207B\u00B9(15) = (15\u22126)/3 = 9/3 = 3."
  },
  {
    q: "Pernyataan yang BENAR tentang fungsi invers adalah...",
    opts: ["Semua fungsi memiliki invers", "f\u207B\u00B9(x) = 1/f(x)", "Hanya fungsi bijektif yang memiliki invers", "Grafik f\u207B\u00B9 adalah refleksi terhadap sumbu-x"],
    ans: 2,
    explain: "Hanya fungsi bijektif yang memiliki invers. f\u207B\u00B9(x) \u2260 1/f(x), dan refleksinya terhadap y=x bukan sumbu-x."
  },
  {
    q: "f(x) = (x+5)/(2x\u22121), x\u22601/2. Maka f\u207B\u00B9(x) adalah...",
    opts: ["(x+5)/(2x\u22121)", "(x+5)/(1\u22122x)", "(2x+5)/(x\u22121)", "(x+5)/(2\u2212x)"],
    ans: 0,
    explain: "Setelah ditukar dan diselesaikan: y(2x\u22121) = x+5 \u2192 y = (x+5)/(2x\u22121). Fungsi ini adalah inversnya sendiri (involusi)!"
  },
  {
    q: "Nilai dari f(f\u207B\u00B9(7)) adalah...",
    opts: ["0", "1", "7", "49"],
    ans: 2,
    explain: "Sifat invers: f(f\u207B\u00B9(x)) = x untuk semua x. Jadi f(f\u207B\u00B9(7)) = 7."
  },
  {
    q: "g(x) = 5x\u22123, h(x) = x+2. Nilai (g\u2218h)\u207B\u00B9(12) adalah...",
    opts: ["0", "1", "2", "3"],
    ans: 1,
    explain: "(g\u2218h)(x) = 5x+7. (g\u2218h)\u207B\u00B9(x) = (x\u22127)/5. (g\u2218h)\u207B\u00B9(12) = 5/5 = 1."
  },
  {
    q: "Diketahui f\u207B\u00B9(x) = 3x\u22121. Maka f(x) adalah...",
    opts: ["3x+1", "(x+1)/3", "x/3\u22121", "(x\u22121)/3"],
    ans: 1,
    explain: "f = (f\u207B\u00B9)\u207B\u00B9. y=3x\u22121 \u2192 3y=x+1 \u2192 f(x) = (x+1)/3."
  },
  {
    q: "Syarat agar f(x) = x\u00B2 memiliki invers adalah...",
    opts: ["Tidak ada syarat, selalu punya invers", "Domain dibatasi, misal x\u22650", "Kodomain harus bilangan bulat", "Didefinisikan di semua bilangan real"],
    ans: 1,
    explain: "f(x)=x\u00B2 tidak injektif di \u211D. Jika domain dibatasi x\u22650, inversnya f\u207B\u00B9(x)=\u221Ax."
  },
  {
    q: "Untuk f(x)=(ax+b)/(cx+d), rumus f\u207B\u00B9(x) yang benar adalah...",
    opts: ["(cx+d)/(ax+b)", "(dx\u2212b)/(a\u2212cx)", "(ax\u2212b)/(cx\u2212d)", "(\u2212dx+b)/(cx\u2212a)"],
    ans: 1,
    explain: "Dengan menukar x,y dan menyelesaikan: f\u207B\u00B9(x) = (dx\u2212b)/(a\u2212cx), syarat ad\u2212bc\u22600."
  },
  {
    q: "Diketahui f(2x\u22121) = 6x+5. Nilai f\u207B\u00B9(17) adalah...",
    opts: ["3", "4", "5", "6"],
    ans: 0,
    explain: "u=2x\u22121 \u2192 x=(u+1)/2. f(u)=3(u+1)+5=3u+8. f(x)=3x+8. f\u207B\u00B9(x)=(x\u22128)/3. f\u207B\u00B9(17)=9/3=3."
  }
];

let currentQ = 0, score = 0, answered = false, selectedOpt = -1;

function renderQuestion() {
  const s = soalKuis[currentQ];
  document.getElementById('q-num').textContent = 'SOAL ' + (currentQ+1) + ' / ' + soalKuis.length;
  document.getElementById('q-text').textContent = s.q;
  document.getElementById('progress-bar').style.width = ((currentQ / soalKuis.length) * 100 + 10) + '%';
  const c = document.getElementById('q-options');
  c.innerHTML = '';
  ['A','B','C','D'].forEach((lbl, i) => {
    const d = document.createElement('div');
    d.className = 'kuis-opt';
    d.innerHTML = '<div class="opt-lbl">' + lbl + '</div><div class="opt-txt">' + s.opts[i] + '</div>';
    d.onclick = () => selectOpt(i);
    c.appendChild(d);
  });
  answered = false; selectedOpt = -1;
  document.getElementById('btn-submit').style.display = 'inline-flex';
  document.getElementById('btn-next').style.display = 'none';
  const fb = document.getElementById('kuis-feedback');
  fb.style.display = 'none'; fb.className = 'kuis-fb';
}

function selectOpt(idx) {
  if (answered) return;
  selectedOpt = idx;
  document.querySelectorAll('.kuis-opt').forEach((el, i) => el.classList.toggle('selected', i === idx));
}

function submitAnswer() {
  if (selectedOpt === -1) { alert('Pilih jawaban dulu!'); return; }
  answered = true;
  const s = soalKuis[currentQ];
  const opts = document.querySelectorAll('.kuis-opt');
  const fb = document.getElementById('kuis-feedback');
  if (selectedOpt === s.ans) {
    score++;
    opts[selectedOpt].classList.add('correct');
    fb.className = 'kuis-fb ok';
    fb.innerHTML = '<strong>&#10003; Benar!</strong> ' + s.explain;
  } else {
    opts[selectedOpt].classList.add('wrong');
    opts[s.ans].classList.add('correct');
    fb.className = 'kuis-fb ng';
    fb.innerHTML = '<strong>&#10007; Kurang tepat.</strong> Jawaban: ' + ['A','B','C','D'][s.ans] + '. ' + s.explain;
  }
  fb.style.display = 'block';
  document.getElementById('btn-submit').style.display = 'none';
  document.getElementById('btn-next').style.display = 'inline-flex';
  if (currentQ === soalKuis.length - 1) document.getElementById('btn-next').textContent = 'Lihat Hasil \u2192';
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= soalKuis.length) showHasil();
  else renderQuestion();
}

function showHasil() {
  document.getElementById('kuis-body').style.display = 'none';
  const h = document.getElementById('kuis-hasil');
  h.style.display = 'block';
  const pct = Math.round((score / soalKuis.length) * 100);
  let stars = '\u2B50', msg = 'Terus semangat! Pelajari lagi materinya ya.';
  if (pct >= 80) { stars = '\u2B50\u2B50\u2B50'; msg = 'Luar biasa! Kamu sudah menguasai fungsi invers.'; }
  else if (pct >= 60) { stars = '\u2B50\u2B50'; msg = 'Bagus! Masih ada beberapa konsep yang perlu diperkuat.'; }
  h.innerHTML = '<div class="hasil-stars">' + stars + '</div>'
    + '<div class="hasil-score">' + score + '/' + soalKuis.length + '</div>'
    + '<div class="hasil-label">Nilai: ' + pct + '</div>'
    + '<div class="hasil-msg">' + msg + '</div>'
    + '<button class="btn-restart" onclick="restartKuis()">\u{1F504} Ulangi Kuis</button>';
  document.getElementById('progress-bar').style.width = '100%';
}

function restartKuis() {
  currentQ = 0; score = 0; answered = false; selectedOpt = -1;
  document.getElementById('kuis-body').style.display = 'block';
  document.getElementById('kuis-hasil').style.display = 'none';
  document.getElementById('btn-next').textContent = 'Soal Berikutnya \u2192';
  renderQuestion();
}

renderQuestion();

// ══════════════════════════════
// GRAFIK INTERAKTIF
// ══════════════════════════════
let funcType = 'linear';

function setFuncType(type, btn) {
  funcType = type;
  document.querySelectorAll('.gfk-type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('inp-linear').style.display  = type === 'linear'  ? 'flex' : 'none';
  document.getElementById('inp-pecahan').style.display = type === 'pecahan' ? 'flex' : 'none';
  document.getElementById('inp-kuadrat').style.display = type === 'kuadrat' ? 'flex' : 'none';
  drawGraph();
}

function getParams() {
  const g = id => parseFloat(document.getElementById(id).value) || 0;
  return {
    a: g(funcType === 'linear' ? 'la' : funcType === 'pecahan' ? 'pa' : 'ka'),
    b: g(funcType === 'linear' ? 'lb' : funcType === 'pecahan' ? 'pb' : 'kb'),
    c: funcType === 'pecahan' ? g('pc') : 0,
    d: funcType === 'pecahan' ? g('pd') : 0,
    xmin: g('xmin'),
    xmax: g('xmax')
  };
}

function evalF(x, p) {
  if (funcType === 'linear')  return p.a * x + p.b;
  if (funcType === 'kuadrat') return x < 0 ? null : p.a * x * x + p.b;
  if (funcType === 'pecahan') {
    const denom = p.c * x + p.d;
    if (Math.abs(denom) < 1e-9) return null;
    return (p.a * x + p.b) / denom;
  }
}

function evalFInv(x, p) {
  if (funcType === 'linear') {
    if (Math.abs(p.a) < 1e-9) return null;
    return (x - p.b) / p.a;
  }
  if (funcType === 'kuadrat') {
    const val = (x - p.b);
    if (Math.abs(p.a) < 1e-9 || val < 0) return null;
    return Math.sqrt(val / p.a);
  }
  if (funcType === 'pecahan') {
    const denom = p.a - p.c * x;
    if (Math.abs(denom) < 1e-9) return null;
    return (p.d * x - p.b) / denom;
  }
}

function fxLabel(p) {
  if (funcType === 'linear') {
    const b = p.b >= 0 ? '+ ' + p.b : '- ' + Math.abs(p.b);
    return 'f(x) = ' + p.a + 'x ' + b;
  }
  if (funcType === 'kuadrat') {
    const b = p.b >= 0 ? '+ ' + p.b : '- ' + Math.abs(p.b);
    return 'f(x) = ' + p.a + 'x\u00B2 ' + b + '  (x\u22650)';
  }
  if (funcType === 'pecahan') {
    return 'f(x) = (' + p.a + 'x + ' + p.b + ') / (' + p.c + 'x + ' + p.d + ')';
  }
}

function fInvLabel(p) {
  if (funcType === 'linear') {
    if (Math.abs(p.a) < 1e-9) return 'f\u207B\u00B9: tidak ada (a = 0)';
    return 'f\u207B\u00B9(x) = (x - ' + p.b + ') / ' + p.a;
  }
  if (funcType === 'kuadrat') {
    if (Math.abs(p.a) < 1e-9) return 'f\u207B\u00B9: tidak ada (a = 0)';
    return 'f\u207B\u00B9(x) = \u221A((x - ' + p.b + ') / ' + p.a + ')';
  }
  if (funcType === 'pecahan') {
    const det = p.a * p.d - p.b * p.c;
    if (Math.abs(det) < 1e-9) return 'f\u207B\u00B9: tidak ada (ad-bc = 0)';
    return 'f\u207B\u00B9(x) = (' + p.d + 'x - ' + p.b + ') / (' + p.a + ' - ' + p.c + 'x)';
  }
}

function drawGraph() {
  const canvas = document.getElementById('gfk-canvas');
  const wrap   = canvas.parentElement;
  const size   = Math.min(wrap.clientWidth || 480, wrap.clientHeight || 480);
  canvas.width  = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const p   = getParams();

  updatePreviews(p);

  const PAD = 52;
  const W = size - PAD * 2;
  const H = size - PAD * 2;
  const steps = 600;

  // determine y range
  let ymin = Infinity, ymax = -Infinity;
  for (let i = 0; i <= steps; i++) {
    const x = p.xmin + (p.xmax - p.xmin) * i / steps;
    const y  = evalF(x, p);
    const yi = evalFInv(x, p);
    if (y  !== null && isFinite(y))  { ymin = Math.min(ymin, y);  ymax = Math.max(ymax, y); }
    if (yi !== null && isFinite(yi)) { ymin = Math.min(ymin, yi); ymax = Math.max(ymax, yi); }
  }
  ymin = Math.min(ymin, p.xmin);
  ymax = Math.max(ymax, p.xmax);
  if (!isFinite(ymin) || !isFinite(ymax) || ymin === ymax) { ymin = -10; ymax = 10; }
  const mg = (ymax - ymin) * 0.1;
  ymin -= mg; ymax += mg;

  const toX = x => PAD + (x - p.xmin) / (p.xmax - p.xmin) * W;
  const toY = y => PAD + (1 - (y - ymin) / (ymax - ymin)) * H;

  // background
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  ctx.fillStyle = isDark ? '#1e1e30' : '#f8faff';
  ctx.fillRect(0, 0, size, size);

  // grid
  const xStep = niceStep(p.xmax - p.xmin);
  const yStep = niceStep(ymax - ymin);
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1;
  for (let x = Math.ceil(p.xmin / xStep) * xStep; x <= p.xmax + xStep * 0.01; x += xStep) {
    const cx = toX(x); ctx.beginPath(); ctx.moveTo(cx, PAD); ctx.lineTo(cx, PAD + H); ctx.stroke();
  }
  for (let y = Math.ceil(ymin / yStep) * yStep; y <= ymax + yStep * 0.01; y += yStep) {
    const cy = toY(y); ctx.beginPath(); ctx.moveTo(PAD, cy); ctx.lineTo(PAD + W, cy); ctx.stroke();
  }

  // axes
  const ax0 = toX(0), ay0 = toY(0);
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1.5;
  if (ax0 >= PAD && ax0 <= PAD + W) { ctx.beginPath(); ctx.moveTo(ax0, PAD); ctx.lineTo(ax0, PAD + H); ctx.stroke(); }
  if (ay0 >= PAD && ay0 <= PAD + H) { ctx.beginPath(); ctx.moveTo(PAD, ay0); ctx.lineTo(PAD + W, ay0); ctx.stroke(); }

  // tick labels
  ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
  ctx.font = '10px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  for (let x = Math.ceil(p.xmin / xStep) * xStep; x <= p.xmax + xStep * 0.01; x += xStep) {
    if (Math.abs(x) < xStep * 0.1) continue;
    const cx = toX(x);
    const baseY = ay0 >= PAD && ay0 <= PAD + H ? ay0 + 14 : PAD + H + 14;
    ctx.fillText(fmtNum(x), cx, Math.min(baseY, size - 4));
  }
  ctx.textAlign = 'right';
  for (let y = Math.ceil(ymin / yStep) * yStep; y <= ymax + yStep * 0.01; y += yStep) {
    if (Math.abs(y) < yStep * 0.1) continue;
    const cy = toY(y);
    const baseX = ax0 >= PAD && ax0 <= PAD + W ? ax0 - 6 : PAD - 4;
    ctx.fillText(fmtNum(y), Math.max(baseX, PAD - 2), cy + 4);
  }

  // y = x
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  const yx1 = Math.max(p.xmin, ymin), yx2 = Math.min(p.xmax, ymax);
  ctx.moveTo(toX(yx1), toY(yx1));
  ctx.lineTo(toX(yx2), toY(yx2));
  ctx.stroke();
  ctx.setLineDash([]);

  // draw curve
  function drawCurve(evalFn, color, dashed) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.setLineDash(dashed ? [8, 4] : []);
    ctx.beginPath();
    let penDown = false, prevY = null;
    for (let i = 0; i <= steps; i++) {
      const x = p.xmin + (p.xmax - p.xmin) * i / steps;
      const y = evalFn(x, p);
      if (y === null || !isFinite(y) || y < ymin - (ymax - ymin) || y > ymax + (ymax - ymin)) {
        penDown = false; prevY = null; continue;
      }
      if (prevY !== null && Math.abs(y - prevY) > (ymax - ymin) * 0.5) {
        penDown = false;
      }
      const cx = toX(x), cy = toY(y);
      if (!penDown) { ctx.moveTo(cx, cy); penDown = true; }
      else ctx.lineTo(cx, cy);
      prevY = y;
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawCurve(evalF,    '#00e5cc', false);
  drawCurve(evalFInv, '#a855f7', true);

  // axis arrows & labels
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  const clampedAy = Math.min(Math.max(ay0, PAD), PAD + H);
  const clampedAx = Math.min(Math.max(ax0, PAD), PAD + W);
  // x arrow
  ctx.beginPath();
  ctx.moveTo(PAD + W + 6, clampedAy - 4);
  ctx.lineTo(PAD + W + 12, clampedAy);
  ctx.lineTo(PAD + W + 6, clampedAy + 4);
  ctx.closePath(); ctx.fill();
  // y arrow
  ctx.beginPath();
  ctx.moveTo(clampedAx - 4, PAD - 6);
  ctx.lineTo(clampedAx, PAD - 12);
  ctx.lineTo(clampedAx + 4, PAD - 6);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px Space Grotesk, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('x', PAD + W + 14, clampedAy + 4);
  ctx.textAlign = 'center';
  ctx.fillText('y', clampedAx, PAD - 16);
}

function niceStep(range) {
  const raw = range / 8;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  if (norm < 1.5) return mag;
  if (norm < 3.5) return 2 * mag;
  if (norm < 7.5) return 5 * mag;
  return 10 * mag;
}

function fmtNum(n) {
  if (Number.isInteger(n)) return String(n);
  return parseFloat(n.toFixed(1)).toString();
}

function updatePreviews(p) {
  const fl = fxLabel(p);
  const fi = fInvLabel(p);
  const html = fl + '<br><span style="color:#a855f7">' + fi + '</span>';
  if (funcType === 'linear')  document.getElementById('prev-linear').innerHTML  = html;
  if (funcType === 'pecahan') {
    const det = p.a * p.d - p.b * p.c;
    document.getElementById('prev-pecahan').innerHTML = html
      + '<br><span style="color:#64748b;font-size:.78rem">ad\u2212bc = ' + fmtNum(det)
      + (Math.abs(det) < 1e-9 ? ' \u26A0 tidak ada invers' : '') + '</span>';
  }
  if (funcType === 'kuadrat') document.getElementById('prev-kuadrat').innerHTML = html;

  document.getElementById('gfk-info').innerHTML =
    '<span style="color:#00e5cc">f(x)</span> = ' + fl.replace('f(x) = ','') +
    '<br><span style="color:#a855f7">f\u207B\u00B9(x)</span> = ' + fi.replace('f\u207B\u00B9(x) = ','');
}

window.addEventListener('load', () => { drawGraph(); });
window.addEventListener('resize', () => { drawGraph(); });
