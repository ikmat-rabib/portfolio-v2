
/* ============ YEAR ============ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ SCROLL PROGRESS + NAV ============ */
const progress = document.getElementById('progress');
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
  progress.style.width = (scrolled * 100) + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 40);
}, { passive: true });

/* ============ CUSTOM CURSOR ============ */
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let rx = mx, ry = my;
const hasHover = matchMedia('(hover: hover)').matches;

if (hasHover) {
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  (function animateRing() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button, .skill, .project, .fact-list li').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

/* ============ HERO CODE-TO-UI TYPING ANIMATION ============ */
(function heroTyping() {
  const codeEl = document.getElementById('heroCode');
  if (!codeEl) return;

  const parts = document.querySelectorAll('.preview > *');
  const lines = [
    'function ProfileCard() {\n  return (\n    <Card>\n',
    '      <Avatar />\n',
    '      <Name>Ikmatul</Name>\n',
    '      <Bio lines={2} />\n',
    '      <Button>Say hello</Button>\n',
    '    </Card>\n  );\n}'
  ];

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    codeEl.textContent = lines.join('');
    parts.forEach(p => p.classList.add('on'));
    return;
  }

  let l = 0, c = 0;
  (function type() {
    if (l === lines.length) {
      setTimeout(() => {
        l = c = 0;
        codeEl.textContent = '';
        parts.forEach(p => p.classList.remove('on'));
        type();
      }, 3500);
      return;
    }
    codeEl.textContent += lines[l][c++];
    if (c === lines[l].length) {
      if (l > 0 && parts[l - 1]) parts[l - 1].classList.add('on');
      l++; c = 0;
    }
    setTimeout(type, 38);
  })();
})();

/* ============ SCROLL REVEAL ============ */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));

document.querySelectorAll('.reveal-stagger').forEach(parent => {
  [...parent.children].forEach((child, i) => {
    child.style.transitionDelay = (i * 60) + 'ms';
  });
});

/* ============ MAGNETIC BUTTONS ============ */
if (hasHover) {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* ============ SKILL SPOTLIGHT ============ */
document.querySelectorAll('.skill').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});

/* ============ 3D TILT PROJECT CARDS ============ */
if (hasHover) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (px * 100) + '%');
      card.style.setProperty('--my', (py * 100) + '%');
      const rotateY = (px - 0.5) * 14;
      const rotateX = (0.5 - py) * 14;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.transition = 'transform .08s linear';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .5s var(--ease)';
    });
  });
}

/* ============ PARTICLE CANVAS ============ */
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); createParticles(); });

  function createParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        hue: Math.random() > 0.5 ? '110,231,183' : '124,158,255',
      });
    }
  }
  createParticles();

  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseout', () => { mouse.x = -9999; mouse.y = -9999; });

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      const dxm = p.x - mouse.x, dym = p.y - mouse.y;
      const dm = Math.hypot(dxm, dym);
      if (dm < 130) {
        const force = (130 - dm) / 130 * 0.6;
        p.x += (dxm / dm) * force;
        p.y += (dym / dm) * force;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},0.55)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(110,231,183,${(1 - dist / 120) * 0.12})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
