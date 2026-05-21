// ── TYPING EFFECT ──
const roles = [
  'Backend Developer',
  'Flutter Developer',
  'RESTful API Builder',
  'CodeIgniter Specialist',
  'ML App Creator'
];
let ri = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingEl');

function typeLoop() {
  if (!typingEl) return;
  const word = roles[ri];
  if (!deleting) {
    typingEl.textContent = word.slice(0, ci + 1);
    ci++;
    if (ci === word.length) {
      deleting = true;
      setTimeout(typeLoop, 2000);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, ci - 1);
    ci--;
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 55 : 95);
}
typeLoop();

// ── NAV SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── TERMINAL CLOCK ──
function updateClock() {
  const el = document.getElementById('tb-time');
  if (!el) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  el.textContent = `${h}:${m}:${s}`;
}
updateClock();
setInterval(updateClock, 1000);

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ── SKILL BARS (animate on scroll) ──
const sbFills = document.querySelectorAll('.sb-fill, .edu-gpa-fill');
const sbObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const w = el.style.getPropertyValue('--w') || el.style.getPropertyValue('--pct');
      el.style.width = w;
      sbObs.unobserve(el);
    }
  });
}, { threshold: 0.4 });
sbFills.forEach(el => {
  el.style.width = '0';
  sbObs.observe(el);
});

// ── MOBILE NAV ──
function openMobileNav() {
  document.getElementById('mobileNav').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.body.style.overflow = '';
}

// ── STAGGER CARDS ──
document.querySelectorAll('.proj-card, .cert-row, .soft-item, .tech-bubble').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.06) + 's';
});

// ── ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) cur = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--cyan)' : '';
  });
});

// ── HOVER GLOW ON CARDS ──
document.querySelectorAll('.proj-card, .exp-card, .cert-row').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,229,255,0.04) 0%, var(--card) 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});
