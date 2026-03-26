// ── STARFIELD ──
(function() {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    const count = 140;
    for (let i = 0; i < count; i++) {
      const isGold = Math.random() < 0.2;
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.008 + 0.003,
        color: isGold ? `rgba(201,168,76,` : `rgba(245,240,232,`
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0) s.speed *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color + s.alpha.toFixed(2) + ')';
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  resize();
  createStars();
  drawStars();
  window.addEventListener('resize', () => { resize(); createStars(); });
})();

// ── INTERSECTION OBSERVER (reveal animations) ──
const revealEls = document.querySelectorAll('[data-reveal], .card:not(.visible)');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ── VIDEO PLAY (overlay dismiss) ──
function playVideo(n) {
  const overlay = document.getElementById('vo' + n);
  const iframe  = document.getElementById('if' + n);
  const base    = iframe.getAttribute('data-src');
  if (base) {
    iframe.src = base + '&autoplay=1';
  }
  overlay.style.transition = 'opacity 0.4s ease';
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
  setTimeout(() => { overlay.style.display = 'none'; }, 400);
}

// ── STAR BUTTON TOGGLE ──
document.querySelectorAll('.star-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = btn.textContent === '☆' ? '★' : '☆';
    btn.style.color = btn.textContent === '★' ? 'var(--gold)' : '';
    btn.style.background = btn.textContent === '★' ? 'rgba(201,168,76,0.15)' : '';
  });
});
