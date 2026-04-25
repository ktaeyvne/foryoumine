/* ============================
   TENGAH MALAM — script.js
   ============================ */

// ─── TYPING EFFECT ───────────────────────────
const typingEl = document.getElementById('typingText');
const hookSub  = document.getElementById('hookSub');
const scrollHint = document.getElementById('scrollHint');

const phrases = [
  "lo pernah gak sih…",
  "tiba-tiba keinget seseorang.",
  "padahal lagi ngapa-ngapain.",
  "…dan itu ganggu banget."
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
let typingDone  = false;

// Helper untuk delay yang terasa lebih manusiawi
function typeDelay(base) {
  return base + Math.floor(Math.random() * 30) - 10;
}

function type() {
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    charIndex++;
    typingEl.innerHTML = current.slice(0, charIndex) + '<span class="cursor"></span>';
    if (charIndex === current.length) {
      if (phraseIndex === phrases.length - 1) {
        typingDone = true;
        setTimeout(showHookSub, 900);
        return;
      }
      isDeleting = true;
      setTimeout(type, 1100);
      return;
    }
    setTimeout(type, typeDelay(phraseIndex === 0 ? 90 : 80));
  } else {
    charIndex--;
    typingEl.innerHTML = current.slice(0, charIndex) + '<span class="cursor"></span>';
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex++;
      setTimeout(type, 800);
      return;
    }
    setTimeout(type, typeDelay(50));
  }
}

function showHookSub() {
  hookSub.textContent = "hal-hal kecil yang ternyata susah dilupain.";
  hookSub.classList.add('visible');
  setTimeout(() => scrollHint.classList.add('visible'), 1200);
}

// Typing akan dimulai setelah landing page ditutup (lihat event listener di bawah)


// ─── INTERSECTION OBSERVER HELPERS ──────────
function observeOnce(selector, callback, threshold = 0.3) {
  const els = typeof selector === 'string'
    ? document.querySelectorAll(selector)
    : [selector];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold });

  els.forEach(el => observer.observe(el));
}


// ─── SCENE 2: BUILD UP LINES ─────────────────
observeOnce('#scene-buildup', (scene) => {
  const lines = scene.querySelectorAll('.line');
  lines.forEach((line, i) => {
    const delay = parseInt(line.dataset.delay) || i * 500;
    setTimeout(() => {
      line.classList.add('visible');
    }, delay);
  });
}, 0.2);


// ─── SCENE 3: MEMORY CHIPS ───────────────────
observeOnce('#scene-visual', (scene) => {
  const chips = scene.querySelectorAll('.mem-chip');
  chips.forEach((chip, i) => {
    setTimeout(() => {
      chip.classList.add('visible');
    }, i * 180);
  });
}, 0.25);


// ─── SCENE 5: CLIMAX ─────────────────────────
observeOnce('#scene-climax', (scene) => {
  const lines   = scene.querySelectorAll('.climax-line');
  const divider = scene.querySelector('.climax-divider');

  lines.forEach((line, i) => {
    const delay = parseInt(line.dataset.delay) || i * 600;
    setTimeout(() => line.classList.add('visible'), delay);
  });

  setTimeout(() => {
    if (divider) divider.classList.add('visible');
  }, 900);
}, 0.3);


// ─── SCENE 6: ENDING ─────────────────────────
observeOnce('#scene-ending', (scene) => {
  const endingLines = [
    { id: 'e1', delay: 0 },
    { id: 'e2', delay: 700 },
    { id: 'e3', delay: 1800 },
    { id: 'e4', delay: 2400 },
    { id: 'e5', delay: 3200 },
    { id: 'e6', delay: 4400 },
  ];

  endingLines.forEach(({ id, delay }) => {
    const el = document.getElementById(id);
    if (!el) return;
    setTimeout(() => {
      el.classList.add('visible');
    }, delay);
  });
}, 0.25);


// ─── SCENE 4: BUTTON INTERACTION ────────────
const mainBtn     = document.getElementById('mainBtn');
const revealText  = document.getElementById('revealText');
const r1 = document.getElementById('r1');
const r2 = document.getElementById('r2');
const r3 = document.getElementById('r3');

// Create blur overlay
const blurOverlay = document.createElement('div');
blurOverlay.className = 'blur-overlay';
document.body.appendChild(blurOverlay);

mainBtn.addEventListener('click', () => {
  if (mainBtn.classList.contains('clicked')) return;

  mainBtn.classList.add('clicked');
  mainBtn.textContent = 'iya…';

  // Brief blur flash
  blurOverlay.classList.add('active');
  setTimeout(() => blurOverlay.classList.remove('active'), 600);

  // Show reveal text
  revealText.classList.add('visible');

  setTimeout(() => r1.classList.add('show'), 400);
  setTimeout(() => r2.classList.add('show'), 1100);
  setTimeout(() => r3.classList.add('show'), 2000);
});


// ─── PARALLAX: SUBTLE MOUSE DRIFT ─────────
const circles = document.querySelectorAll('.visual-circle');

document.addEventListener('mousemove', (e) => {
  const cx = (e.clientX / window.innerWidth  - 0.5) * 20;
  const cy = (e.clientY / window.innerHeight - 0.5) * 20;

  circles.forEach((c, i) => {
    const factor = (i + 1) * 0.5;
    c.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
  });
});


// ─── PREVENT SCROLL SNAP JANK ON MOBILE ────
// Allow normal scroll, snap is CSS-only
// Nothing extra needed — works on iOS too.


// ─── SCENE 3.5: POLAROID FADE IN ────────────
observeOnce('#scene-photo', (scene) => {
  const polaroids = scene.querySelectorAll('.polaroid');
  const sub = scene.querySelector('.photo-sub');

  polaroids.forEach((p, i) => {
    setTimeout(() => {
      p.classList.add('visible');
    }, i * 350);
  });

  setTimeout(() => {
    if (sub) sub.classList.add('visible');
  }, 900);

  // Add dust particles
  for (let i = 0; i < 10; i++) {
    const dust = document.createElement('div');
    dust.className = 'dust-particle';
    dust.style.left = Math.random() * 100 + '%';
    dust.style.top = Math.random() * 60 + 20 + '%';
    dust.style.animationDelay = Math.random() * 5 + 's';
    dust.style.animationDuration = (6 + Math.random() * 6) + 's';
    scene.querySelector('.photo-wrap').appendChild(dust);
  }
}, 0.2);


// ─── SCENE 7: SPECIAL — GAMON ───────────────
observeOnce('#scene-special', (scene) => {
  const lines = scene.querySelectorAll('.special-line');
  const particlesContainer = document.getElementById('specialParticles');

  // Reveal lines one by one with stagger
  lines.forEach((line, i) => {
    setTimeout(() => {
      line.classList.add('visible');
    }, 400 + i * 350);
  });

  // Add floating particles
  if (particlesContainer) {
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div');
      p.className = 'special-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (8 + Math.random() * 8) + 's';
      p.style.width = (1 + Math.random() * 2) + 'px';
      p.style.height = p.style.width;
      particlesContainer.appendChild(p);
    }
  }
}, 0.15);


// ─── LANDING PAGE & MUSIC ───────────────────
const bgMusic = document.getElementById('bgMusic');
const landingPage = document.getElementById('landingPage');
const landingPlayBtn = document.getElementById('landingPlayBtn');
const mainContent = document.getElementById('mainContent');
let musicStarted = false;

landingPlayBtn.addEventListener('click', () => {
  if (landingPlayBtn.classList.contains('clicked')) return;
  landingPlayBtn.classList.add('clicked');

  // Play music
  if (bgMusic) {
    bgMusic.volume = 1.0;
    bgMusic.play().then(() => {
      musicStarted = true;
    }).catch(() => {});
  }

  // Hide landing page immediately
  if (landingPage) {
    landingPage.classList.add('fade-out');
  }

  // Show main content
  if (mainContent) {
    mainContent.classList.remove('hidden');
  }

  // Mulai efek ketikan setelah masuk ke main content
  setTimeout(type, 600);
});

// Auto-pause when user leaves tab (Page Visibility API)
document.addEventListener('visibilitychange', () => {
  if (!bgMusic || !musicStarted) return;
  if (document.hidden) {
    bgMusic.pause();
  } else {
    bgMusic.play().catch(() => {});
  }
});


// ─── CUSTOM CURSOR ──────────────────────────
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Expand cursor on interactive elements
  const interactiveEls = document.querySelectorAll('button, a, .mem-chip, .pulse-btn');
  interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width = '48px';
      cursorRing.style.height = '48px';
      cursorRing.style.borderColor = 'rgba(201, 169, 110, 0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width = '32px';
      cursorRing.style.height = '32px';
      cursorRing.style.borderColor = 'rgba(201, 169, 110, 0.4)';
    });
  });
}


// ─── PROGRESS BAR & SCROLL PERCENT ──────────
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const scrollPercent = document.getElementById('scrollPercent');
const vignette = document.getElementById('vignette');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  if (progressFill) progressFill.style.width = percent + '%';
  if (scrollPercent) scrollPercent.textContent = Math.round(percent) + '%';

  // Vignette intensity increases as you scroll deeper
  if (vignette) {
    const intensity = 0.4 + (percent / 100) * 0.4;
    vignette.style.opacity = intensity;
  }
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });

// Show progress bar after landing page is dismissed
const progressObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.target.classList.contains('fade-out')) {
      setTimeout(() => {
        if (progressBar) progressBar.classList.add('visible');
        if (scrollPercent) scrollPercent.classList.add('visible');
      }, 800);
    }
  });
});
if (landingPage) {
  progressObserver.observe(landingPage, { attributes: true, attributeFilter: ['class'] });
}


// ─── FLOATING HEARTS ON CLICK ───────────────
const heartEmojis = ['❤️', '💔', '🖤', '✨', '😢'];

document.addEventListener('click', (e) => {
  // Don't spawn hearts on buttons
  if (e.target.closest('button')) return;

  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  heart.style.fontSize = (14 + Math.random() * 16) + 'px';
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1200);
});


// ─── SHARE BUTTON ───────────────────────────
const shareBtn = document.getElementById('shareBtn');
const shareWrap = document.getElementById('shareWrap');

if (shareBtn) {
  shareBtn.addEventListener('click', async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      shareBtn.classList.add('copied');
      shareBtn.querySelector('span').textContent = 'copied!';
      setTimeout(() => {
        shareBtn.classList.remove('copied');
        shareBtn.querySelector('span').textContent = 'copy link';
      }, 2000);
    } catch (err) {
      // Fallback
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      shareBtn.querySelector('span').textContent = 'copied!';
      setTimeout(() => {
        shareBtn.querySelector('span').textContent = 'copy link';
      }, 2000);
    }
  });
}

// Show share wrap after ending credit appears
observeOnce('#scene-ending', (scene) => {
  setTimeout(() => {
    if (shareWrap) shareWrap.classList.add('visible');
  }, 5000);
}, 0.25);


// ─── TEXT SCRAMBLE EFFECT ───────────────────
function scrambleText(element, finalText, duration = 800) {
  const chars = '!<>-_\\/[]{}—=+*^?#________';
  const length = finalText.length;
  let iteration = 0;
  const interval = setInterval(() => {
    element.textContent = finalText
      .split('')
      .map((char, index) => {
        if (index < iteration) return finalText[index];
        if (char === ' ') return ' ';
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');
    iteration += length / (duration / 16);
    if (iteration >= length) {
      element.textContent = finalText;
      clearInterval(interval);
    }
  }, 16);
}

// Apply scramble to climax big line when visible
observeOnce('.climax-line.big', (el) => {
  const original = el.textContent;
  el.textContent = '';
  setTimeout(() => scrambleText(el, original, 1000), 200);
}, 0.5);


// ─── SCENE COLOR SHIFT BASED ON SCROLL ──────
const scenes = document.querySelectorAll('.scene');
const sceneColors = [
  'rgba(123, 111, 160, 0.05)',
  'rgba(184, 92, 92, 0.03)',
  'rgba(201, 169, 110, 0.04)',
  'rgba(123, 111, 160, 0.05)',
  'rgba(184, 92, 92, 0.06)',
  'rgba(123, 111, 160, 0.05)',
  'rgba(184, 92, 92, 0.04)',
];

function updateSceneGlow() {
  const scrollCenter = window.scrollY + window.innerHeight / 2;
  scenes.forEach((scene, i) => {
    const rect = scene.getBoundingClientRect();
    const sceneCenter = rect.top + rect.height / 2 + window.scrollY;
    const distance = Math.abs(scrollCenter - sceneCenter);
    const maxDist = window.innerHeight;
    const intensity = Math.max(0, 1 - distance / maxDist);
    const color = sceneColors[i % sceneColors.length];
    scene.style.background = `radial-gradient(ellipse 80% 60% at 50% 50%, ${color.replace(/[\d.]+\)$/, intensity * 0.15 + ')')} 0%, transparent 70%)`;
  });
}

window.addEventListener('scroll', updateSceneGlow, { passive: true });
