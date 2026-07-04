/* ============================================================
   ETESH SINGH — PORTFOLIO SCRIPTS
   Floating photo merge, cursor, scroll reveals, theme toggle,
   canvas particle background, magnetic hover, 3D tilt
   ============================================================ */

/* ===== PAGE LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    // Start merge animation after load
    if (typeof updateFloatingPhoto === 'function') {
      updateFloatingPhoto();
    }
  }, 900);
});

/* ===== THEME SWITCHER ===== */
const themeToggle = document.getElementById('themeToggle');
const toggleIcon = themeToggle ? themeToggle.querySelector('i') : null;

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (toggleIcon) {
    if (theme === 'light') {
      toggleIcon.className = 'fa-solid fa-sun';
    } else {
      toggleIcon.className = 'fa-solid fa-moon';
    }
  }
}

// Initial Theme
const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
  });
}

/* ===== HERO CANVAS BACKGROUND ===== */
const canvas = document.getElementById('heroCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);
  let active = true;
  let particles = [];
  const maxParticles = 60;
  
  let mouse = { x: null, y: null, radius: 150 };
  
  const heroSec = document.getElementById('hero');
  if (heroSec) {
    heroSec.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    heroSec.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
  }
  
  window.addEventListener('resize', () => {
    if (!canvas) return;
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
  
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.size = Math.random() * 2 + 1;
      this.baseSize = this.size;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
      
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.035;
          this.y -= dy * force * 0.035;
          this.size = this.baseSize + force * 2.5;
        } else {
          this.size = this.baseSize;
        }
      } else {
        this.size = this.baseSize;
      }
    }
    draw() {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      ctx.fillStyle = theme === 'light' ? 'rgba(255, 87, 34, 0.45)' : 'rgba(0, 229, 255, 0.45)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  function initCanvas() {
    particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }
  initCanvas();
  
  function animateCanvas() {
    if (!active) return;
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const alpha = (110 - dist) / 110 * 0.14;
          const theme = document.documentElement.getAttribute('data-theme') || 'dark';
          ctx.strokeStyle = theme === 'light' ? `rgba(255, 87, 34, ${alpha})` : `rgba(0, 229, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();
  
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      active = entry.isIntersecting;
      if (active) animateCanvas();
    });
  }, { threshold: 0.05 });
  if (heroSec) heroObserver.observe(heroSec);
}

/* ===== CUSTOM CURSOR ===== */
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (cursorDot) {
    cursorDot.style.left = mx + 'px';
    cursorDot.style.top  = my + 'px';
  }
});

(function animRing() {
  if (cursorRing) {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
  }
  requestAnimationFrame(animRing);
})();

function updateCursorListeners() {
  document.querySelectorAll(
    'a, button, .proj-card, .focus-card, .skill-row, .ach-card, .nav-cta, .hamburger, .cta-link, .btn-dark, .btn-outline-white, .footer-back, .contact-link'
  ).forEach(el => {
    el.addEventListener('mouseenter', () => { if (cursorRing) cursorRing.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { if (cursorRing) cursorRing.classList.remove('hovered'); });
  });
}
updateCursorListeners();

document.addEventListener('mouseleave', () => {
  if (cursorDot) cursorDot.style.opacity = '0';
  if (cursorRing) cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  if (cursorDot) cursorDot.style.opacity = '1';
  if (cursorRing) cursorRing.style.opacity = '1';
});

/* ===== MAGNETIC BUTTONS ===== */
const magneticElements = document.querySelectorAll('.theme-toggle-btn, .nav-cta, .btn-dark, .btn-outline-white, .cta-link');
magneticElements.forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px) scale(1.02)`;
    el.style.transition = 'none';
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
    el.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)';
  });
});

/* ===== 3D CARD TILT ===== */
const tiltCards = document.querySelectorAll('.proj-card, .ach-card, .focus-card');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((centerY - y) / centerY) * 6;
    const rotateY = ((x - centerX) / centerX) * 6;
    
    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'none';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
  });
});

/* ===== SCROLL PROGRESS BAR ===== */
const progressLine = document.getElementById('progress-line');
function updateProgress() {
  if (progressLine) {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressLine.style.width = docH > 0 ? (window.scrollY / docH * 100) + '%' : '0%';
  }
}
window.addEventListener('scroll', updateProgress, { passive: true });

/* ===== NAV SCROLL STATE ===== */
const navbar = document.getElementById('navbar');
function updateNav() {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ===== ACTIVE NAV LINK ===== */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');
function updateActive() {
  const mid = window.scrollY + window.innerHeight * 0.4;
  sections.forEach(sec => {
    if (mid >= sec.offsetTop && mid < sec.offsetTop + sec.offsetHeight) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActive, { passive: true });

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('mobile-open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('mobile-open');
    });
  });
}

/* ===================================================================
   FLOATING PHOTO MERGE ANIMATION
   ===================================================================
   One photo element (position:fixed) travels from:
     → Hero section: small, bottom-center of viewport
     → About section: large, in the center column of the about grid

   How it works:
   1. Measure the hero photo reference element (invisible placeholder in hero)
   2. Measure the about ghost placeholder (holds the layout space)
   3. Lerp between the two rects as user scrolls
   4. Photo fades out after about section is passed
*/
const floatingPhoto   = document.getElementById('floatingPhoto');
const heroSection     = document.getElementById('hero');
const heroPhotoRef    = document.getElementById('heroPhoto');   // invisible in hero
const aboutGhost      = document.getElementById('aboutGhost');  // invisible placeholder in about
const aboutSection    = document.getElementById('about');
const heroHeadline    = document.getElementById('heroHeadline');
const heroFooter      = document.getElementById('heroFooter');

// Cache initial measurements (recomputed on resize)
let heroRect, aboutRect;

function measurePositions() {
  // Hero reference: where the small photo sits in the hero
  heroRect = heroPhotoRef.getBoundingClientRect();
  // Add scrollY so we get document-level coordinates
  heroRect = {
    left:   heroRect.left + window.scrollX,
    top:    heroRect.top  + window.scrollY,
    width:  heroRect.width,
    height: heroRect.height
  };

  // About ghost: where the large photo should land
  const gr = aboutGhost.getBoundingClientRect();
  aboutRect = {
    left:   gr.left   + window.scrollX,
    top:    gr.top    + window.scrollY,
    width:  gr.width,
    height: gr.height
  };
}
measurePositions();
window.addEventListener('resize', measurePositions);

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function updateFloatingPhoto() {
  const scrollY = window.scrollY;
  const heroH   = heroSection.offsetHeight;
  const aboutH  = aboutSection.offsetHeight;
  const aboutTop = aboutSection.offsetTop;

  // ── Phase 1: Scrolling through the HERO ──────────────────────────
  // progress 0 → 1 as user scrolls from top to bottom of hero
  const heroProgress = clamp(scrollY / heroH, 0, 1);

  // ── Phase 2: Scrolling through ABOUT section ──────────────────────
  // progress 0 → 1 as user scrolls through the about section
  const aboutStart    = aboutTop;
  const aboutEnd      = aboutTop + aboutH * 0.8;
  const aboutProgress = clamp((scrollY - aboutStart) / (aboutEnd - aboutStart), 0, 1);

  // ── Compute current floating photo rect ───────────────────────────
  // Combined progress for hero → about transition
  const t = clamp(heroProgress + aboutProgress * 0.6, 0, 1);
  const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; // ease-in-out

  // Convert document-level hero/about positions to VIEWPORT positions
  const hL = heroRect.left   - window.scrollX;
  const hT = heroRect.top    - window.scrollY;
  const aL = aboutRect.left  - window.scrollX;
  const aT = aboutRect.top   - window.scrollY;

  const currentLeft   = lerp(hL, aL, eased);
  const currentTop    = lerp(hT, aT, eased);
  const currentWidth  = lerp(heroRect.width,  aboutRect.width,  eased);
  const currentHeight = lerp(heroRect.height, aboutRect.height, eased);

  // Apply to fixed element
  floatingPhoto.style.left   = currentLeft   + 'px';
  floatingPhoto.style.top    = currentTop    + 'px';
  floatingPhoto.style.width  = currentWidth  + 'px';
  floatingPhoto.style.height = currentHeight + 'px';

  // Large border radius when fully in about section
  if (eased > 0.7) {
    floatingPhoto.classList.add('large');
  } else {
    floatingPhoto.classList.remove('large');
  }

  // ── Opacity ───────────────────────────────────────────────────────
  // Show from first scroll, hide after about section is fully passed
  let opacity = 1;
  if (scrollY < 10) {
    opacity = scrollY / 10; // fade in on very first scroll
  }
  // Fade out at the end of about section
  const fadeOutStart = aboutTop + aboutH * 0.7;
  const fadeOutEnd   = aboutTop + aboutH;
  if (scrollY > fadeOutStart) {
    opacity = 1 - clamp((scrollY - fadeOutStart) / (fadeOutEnd - fadeOutStart), 0, 1);
  }
  floatingPhoto.style.opacity = opacity;

  // ── Hero text fade ────────────────────────────────────────────────
  const textOpacity = clamp(1 - heroProgress * 2.5, 0, 1);
  if (heroHeadline) heroHeadline.style.opacity = textOpacity;
  if (heroFooter)   heroFooter.style.opacity   = textOpacity;
}

// Drive on every scroll frame
window.addEventListener('scroll', updateFloatingPhoto, { passive: true });
// Also drive on rAF so it responds to resize and init
requestAnimationFrame(function loop() {
  updateFloatingPhoto();
  requestAnimationFrame(loop);
});

/* ===================================================================
   SCROLL REVEAL — generic elements
=================================================================== */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-left').forEach(el => revealObs.observe(el));

/* ===================================================================
   SKILLS — staggered slide-in reveal
=================================================================== */
const skillRows = document.querySelectorAll('.skill-row');
const skillObs  = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger each row
      skillRows.forEach((row, i) => {
        setTimeout(() => row.classList.add('visible'), i * 90);
      });
      skillObs.disconnect(); // only trigger once
    }
  });
}, { threshold: 0.15 });
const skillsSection = document.getElementById('skills');
if (skillsSection) skillObs.observe(skillsSection);

/* ===================================================================
   WORD-BY-WORD QUOTE REVEAL
=================================================================== */
const quoteText = document.getElementById('quoteText');
if (quoteText) {
  const raw = quoteText.textContent.trim();
  quoteText.innerHTML = raw.split(/\s+/).map(w => `<span class="q-word">${w}</span>`).join(' ');
  const qWords = quoteText.querySelectorAll('.q-word');
  const quoteSec = document.getElementById('quoteSection');

  const quoteObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        qWords.forEach((w, i) => setTimeout(() => w.classList.add('lit'), i * 55));
        quoteObs.unobserve(quoteSec);
      }
    });
  }, { threshold: 0.3 });
  quoteObs.observe(quoteSec);
}

/* ===================================================================
   SMOOTH SCROLL
=================================================================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

/* ===================================================================
   PARALLAX HERO HEADLINE
=================================================================== */
window.addEventListener('scroll', () => {
  const headline = document.querySelector('.hero-headline');
  if (headline) headline.style.transform = `translateY(${window.scrollY * 0.3}px)`;
}, { passive: true });

/* ===================================================================
   PROJECT ROW RIPPLE ON HOVER
=================================================================== */
document.querySelectorAll('.project-row').forEach(row => {
  row.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  row.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
});

/* ===================================================================
   SKILLS SECTION: floating orb mouse parallax
=================================================================== */
const skillsBg = document.getElementById('skills');
if (skillsBg) {
  skillsBg.addEventListener('mousemove', e => {
    const rect  = skillsBg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    skillsBg.style.setProperty('--blob-x', (x * 40) + 'px');
    skillsBg.style.setProperty('--blob-y', (y * 40) + 'px');
  });
}

console.log('%c✦ Etesh Singh — Portfolio', 'color:#0a0a0a;font-size:18px;font-weight:800;');
console.log('%cgithub.com/akatsukiCoder05', 'color:#888;font-size:12px;');
