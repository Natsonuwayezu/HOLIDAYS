/* ============================================================
   ECOLE LA FONTAINE — Auth + Interactions
   ============================================================ */

const DEMO_USERS = {
  student: { email: 'student@ecolelafontaine.edu', password: 'Student@123' },
  teacher: { email: 'teacher@ecolelafontaine.edu', password: 'Teacher@123' },
  admin: { email: 'admin@ecolelafontaine.edu', password: 'Admin@123' },
};

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 2;

let currentRole = 'student';
let failedAttempts = 0;
let lockUntil = 0;

/* ---------- Elements ---------- */
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const alertBox = document.getElementById('alertBox');
const loginBtn = document.getElementById('loginBtn');
const togglePass = document.getElementById('togglePassword');
const forgotLink = document.getElementById('forgotLink');
const tabIndicator = document.getElementById('tabIndicator');
const tiltCard = document.getElementById('tiltCard');
const tabs = [...document.querySelectorAll('.role-tab')];

/* ============================================================
   1. ROLE TABS + SLIDING INDICATOR
   ============================================================ */
function moveIndicator(i) {
  tabIndicator.style.transform = `translateX(${i * 100}%)`;
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentRole = tab.dataset.role;
    moveIndicator(i);
    clearAlert();
  });
});

/* ============================================================
   2. 3D TILT EFFECT ON CARD
   ============================================================ */
let tiltFrame;
tiltCard.addEventListener('mousemove', (e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cancelAnimationFrame(tiltFrame);
  tiltFrame = requestAnimationFrame(() => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform =
      `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
  });
});
tiltCard.addEventListener('mouseleave', () => {
  tiltCard.style.transform = 'rotateY(0) rotateX(0)';
});

/* ============================================================
   3. FLOATING PARTICLES (canvas)
   ============================================================ */
(function initParticles() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let dots = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    dots = Array.from({ length: Math.min(60, window.innerWidth / 25) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      o: Math.random() * 0.4 + 0.15,
    }));
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${d.o})`;
      ctx.fill();
    });
    requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', resize);
  loop();
})();

/* ============================================================
   4. NUMBER COUNT-UP ANIMATION
   ============================================================ */
(function countUp() {
  const nums = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const dur = 1600;
      const start = performance.now();
      function tick(now) {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  nums.forEach(n => io.observe(n));
})();

/* ============================================================
   5. PASSWORD SHOW/HIDE
   ============================================================ */
togglePass.addEventListener('click', () => {
  const isText = passwordInput.type === 'text';
  passwordInput.type = isText ? 'password' : 'text';
  togglePass.style.color = isText ? '' : 'var(--indigo)';
});

/* ============================================================
   6. HELPERS
   ============================================================ */
const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

function clearErrors() {
  emailError.textContent = '';
  passwordError.textContent = '';
  emailInput.classList.remove('invalid');
  passwordInput.classList.remove('invalid');
}
function showAlert(msg, type = 'error') {
  alertBox.textContent = msg;
  alertBox.className = `alert ${type}`;
  alertBox.hidden = false;
}
function clearAlert() { alertBox.hidden = true; alertBox.textContent = ''; }

function setLoading(on) {
  loginBtn.disabled = on;
  loginBtn.querySelector('.cta-text').textContent = on ? 'Signing in…' : 'Sign in';
  loginBtn.querySelector('.cta-spinner').hidden = !on;
  loginBtn.querySelector('.cta-arrow').style.opacity = on ? '0' : '1';
}

/* ============================================================
   7. REMEMBER ME
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('lf_email');
  if (saved) {
    emailInput.value = saved;
    document.getElementById('remember').checked = true;
  }
});

/* ============================================================
   8. LOGIN SUBMIT
   ============================================================ */
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();
  clearAlert();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  let ok = true;

  // Lockout
  if (Date.now() < lockUntil) {
    const s = Math.ceil((lockUntil - Date.now()) / 1000);
    showAlert(`Too many attempts. Try again in ${s}s.`);
    return;
  }

  if (!email) {
    emailError.textContent = 'Email is required.';
    emailInput.classList.add('invalid'); ok = false;
  } else if (!validateEmail(email)) {
    emailError.textContent = 'Enter a valid email address.';
    emailInput.classList.add('invalid'); ok = false;
  }

  if (!password) {
    passwordError.textContent = 'Password is required.';
    passwordInput.classList.add('invalid'); ok = false;
  } else if (password.length < 6) {
    passwordError.textContent = 'Must be at least 6 characters.';
    passwordInput.classList.add('invalid'); ok = false;
  }

  if (!ok) return;

  setLoading(true);
  await new Promise(r => setTimeout(r, 950));

  const user = DEMO_USERS[currentRole];
  if (email === user.email && password === user.password) {
    failedAttempts = 0;
    if (document.getElementById('remember').checked) {
      localStorage.setItem('lf_email', email);
    } else {
      localStorage.removeItem('lf_email');
    }
    sessionStorage.setItem('lf_user', JSON.stringify({
      email, role: currentRole, loginAt: new Date().toISOString(),
    }));
    showAlert('Welcome back! Redirecting…', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 950);
  } else {
    failedAttempts++;
    setLoading(false);
    if (failedAttempts >= MAX_ATTEMPTS) {
      lockUntil = Date.now() + LOCK_MINUTES * 60 * 1000;
      failedAttempts = 0;
      showAlert(`Account locked for ${LOCK_MINUTES} minutes.`);
    } else {
      showAlert(`Invalid credentials · ${MAX_ATTEMPTS - failedAttempts} attempt(s) left.`);
    }
  }
});

/* ============================================================
   9. FORGOT PASSWORD
   ============================================================ */
forgotLink.addEventListener('click', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!email || !validateEmail(email)) {
    showAlert('Enter your email above, then click "Forgot?".');
    emailInput.focus(); return;
  }
  showAlert(`Reset link sent to ${email}. Check your inbox.`, 'success');
});