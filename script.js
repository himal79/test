/* ================================================================
   HIMAL THAPA – PORTFOLIO SCRIPT
   All interactivity: Loader, Cursor, Particles, Typed,
   Nav, Skills, Portfolio Filter, Counters, Testimonials,
   Certifications Modal, Contact Form, Deep Links, AOS
================================================================ */

/* ── SOCIAL CONFIG (Edit all your links here) ────────────────
   Replace every placeholder with your real URL / number.
================================================================ */
const SOCIAL = {
  facebook:  'https://facebook.com/thimal522',
  youtube:   'https://https://www.youtube.com/@HimalThapa',
  tiktok:    'https://tiktok.com/@YOUR_USERNAME',
  instagram: 'https://instagram.com/YOUR_USERNAME',
  github:    'https://github.com/YOUR_USERNAME',
  linkedin:  'https://linkedin.com/in/YOUR_USERNAME',
  email:     'hthapa208@gmail.com',
  whatsapp:  '+9779851214522',          // Include country code, digits only e.g. +9779812345678
  whatsappMsg: 'Hy'
};


/* ================================================================
   1. LOADER
================================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hide'), 800);
});


/* ================================================================
   2. CUSTOM CURSOR
================================================================ */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animCursor() {
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
})();


/* ================================================================
   3. SCROLL PROGRESS BAR
================================================================ */
window.addEventListener('scroll', () => {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  bar.style.width = Math.min(scrolled, 100) + '%';
}, { passive: true });


/* ================================================================
   4. NAVBAR — sticky, active links, hamburger
================================================================ */
(function initNav() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const links     = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id], div[id="home"]');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    navbar && navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // Hamburger
  hamburger && hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks && navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger && hamburger.classList.remove('open');
      navLinks  && navLinks.classList.remove('open');
    });
  });

  // Active section highlight on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        active && active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();


/* ================================================================
   5. THEME TOGGLE (dark / light)
================================================================ */
(function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const html = document.documentElement;

  const saved = localStorage.getItem('ht-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  applyIcon(saved);

  btn && btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ht-theme', next);
    applyIcon(next);
  });

  function applyIcon(theme) {
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
})();


/* ================================================================
   6. BACK TO TOP
================================================================ */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


/* ================================================================
   7. TYPED ANIMATION
================================================================ */
(function initTyped() {
  const el    = document.getElementById('typed-text');
  if (!el) return;
  const words = ['IT Engineer', 'Web Developer', 'Software Developer', 'Tech Enthusiast', 'Problem Solver'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word    = words[wi];
    const current = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
    el.textContent = current;

    let delay = deleting ? 60 : 100;

    if (!deleting && ci === word.length + 1) {
      delay = 1600;
      deleting = true;
    } else if (deleting && ci < 0) {
      deleting = false;
      ci = 0;
      wi = (wi + 1) % words.length;
      delay = 300;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 600);
})();


/* ================================================================
   8. PARTICLE CANVAS
================================================================ */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx   = canvas.getContext('2d');
  let W, H, particles = [];

  const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark()
        ? `rgba(0,229,255,${this.alpha})`
        : `rgba(108,99,255,${this.alpha * 0.5})`;
      ctx.fill();
    }
  }

  function init() {
    const count = Math.min(Math.floor((W * H) / 8000), 120);
    particles = Array.from({ length: count }, () => new Particle());
  }
  init();
  window.addEventListener('resize', init, { passive: true });

  // Connect nearby particles
  function drawConnections() {
    const dist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < dist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark()
            ? `rgba(108,99,255,${0.15 * (1 - d / dist)})`
            : `rgba(108,99,255,${0.08 * (1 - d / dist)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  // Mouse repulsion
  let mouse = { x: -9999, y: -9999 };
  canvas.parentElement.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 100) {
        p.x += dx / d * 1.5;
        p.y += dy / d * 1.5;
      }
      p.update();
      p.draw();
    });
    drawConnections();
    requestAnimationFrame(loop);
  }
  loop();
})();


/* ================================================================
   9. SKILL BARS — animate when in view
================================================================ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.getAttribute('data-width') || 0;
        entry.target.style.width = w + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => observer.observe(f));
})();


/* ================================================================
   10. PORTFOLIO FILTER
================================================================ */
(function initFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('.project-card');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();


/* ================================================================
   11. COUNTER ANIMATION
================================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.getAttribute('data-target');
      const step   = target / 60;
      let current  = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current) + (target >= 10 ? '+' : '');
      }, 25);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ================================================================
   12. TESTIMONIALS CAROUSEL
================================================================ */
(function initTestimonials() {
  const track   = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('tl-prev');
  const nextBtn = document.getElementById('tl-next');
  const dotsBox = document.getElementById('tl-dots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let index = 0;
  let auto;

  // Build dots
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'tl-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => go(i));
    dotsBox && dotsBox.appendChild(d);
  });

  function go(i) {
    index = (i + cards.length) % cards.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.tl-dot').forEach((d, j) => d.classList.toggle('active', j === index));
  }

  function startAuto() { auto = setInterval(() => go(index + 1), 4500); }
  function stopAuto()  { clearInterval(auto); }

  prevBtn && prevBtn.addEventListener('click', () => { stopAuto(); go(index - 1); startAuto(); });
  nextBtn && nextBtn.addEventListener('click', () => { stopAuto(); go(index + 1); startAuto(); });
  startAuto();

  // Swipe support
  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { stopAuto(); go(index + (diff > 0 ? 1 : -1)); startAuto(); }
  }, { passive: true });
})();


/* ================================================================
   13. CERTIFICATION MODAL
================================================================ */
const certs = [
  { icon: 'fab fa-aws',       title: 'AWS Cloud Practitioner',      issuer: 'Amazon Web Services',       year: '2023' },
  { icon: 'fab fa-google',    title: 'Google IT Support',            issuer: 'Google / Coursera',          year: '2023' },
  { icon: 'fab fa-react',     title: 'React Developer Certificate',  issuer: 'Meta / Coursera',            year: '2022' },
  { icon: 'fab fa-node-js',   title: 'Node.js Certification',        issuer: 'OpenJS Foundation',          year: '2022' },
  { icon: 'fas fa-shield-alt',title: 'Cybersecurity Essentials',     issuer: 'Cisco Networking Academy',   year: '2021' },
  { icon: 'fab fa-git-alt',   title: 'Git & GitHub Mastery',         issuer: 'Udemy',                      year: '2021' },
];

function openCertModal(i) {
  const modal   = document.getElementById('cert-modal');
  const iconEl  = document.getElementById('modal-icon');
  const titleEl = document.getElementById('modal-title');
  const issuerEl= document.getElementById('modal-issuer');
  const yearEl  = document.getElementById('modal-year');
  if (!modal || !certs[i]) return;

  iconEl.innerHTML  = `<i class="${certs[i].icon}"></i>`;
  titleEl.textContent  = certs[i].title;
  issuerEl.textContent = certs[i].issuer;
  yearEl.textContent   = certs[i].year;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  const modal = document.getElementById('cert-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCertModal();
});


/* ================================================================
   14. CONTACT FORM VALIDATION & SUBMIT
================================================================ */
(function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  function sanitize(str) {
    return str.replace(/</g, '&lt;').replace(/>/g, '&gt;').trim();
  }

  function setError(id, msg) {
    const el = document.getElementById(id + '-error');
    const inp = document.getElementById(id);
    if (el)  el.textContent = msg;
    if (inp) inp.classList.toggle('invalid', !!msg);
  }

  function validate() {
    let ok = true;
    const name    = sanitize(form.name.value);
    const email   = form.email.value.trim();
    const subject = sanitize(form.subject.value);
    const message = sanitize(form.message.value);

    if (!name || name.length < 2) { setError('name', 'Please enter your full name.'); ok = false; }
    else setError('name', '');

    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailReg.test(email)) { setError('email', 'Enter a valid email address.'); ok = false; }
    else setError('email', '');

    if (!subject || subject.length < 3) { setError('subject', 'Subject must be at least 3 characters.'); ok = false; }
    else setError('subject', '');

    if (!message || message.length < 10) { setError('message', 'Message must be at least 10 characters.'); ok = false; }
    else setError('message', '');

    return ok;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;

    const btnText = document.getElementById('form-btn-text');
    const success = document.getElementById('form-success');

    if (btnText) btnText.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    // Simulate send — replace with your backend / EmailJS / Formspree
    setTimeout(() => {
      if (btnText) btnText.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      if (success) success.style.display = 'flex';
      form.reset();
      setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    }, 1500);
  });
})();


/* ================================================================
   15. SOCIAL DEEP LINKS (Mobile App Intent)
================================================================ */
(function initDeepLinks() {

  // Replace placeholder hrefs with real config values
  function setHrefs(selector, url) {
    document.querySelectorAll(selector).forEach(el => {
      if (el.href && el.href.includes('_URL')) el.href = url;
    });
  }
  setHrefs('[href="FACEBOOK_URL"]',  SOCIAL.facebook);
  setHrefs('[href="YOUTUBE_URL"]',   SOCIAL.youtube);
  setHrefs('[href="TIKTOK_URL"]',    SOCIAL.tiktok);
  setHrefs('[href="INSTAGRAM_URL"]', SOCIAL.instagram);
  setHrefs('[href="GITHUB_URL"]',    SOCIAL.github);
  setHrefs('[href="LINKEDIN_URL"]',  SOCIAL.linkedin);
  setHrefs('[href="mailto:EMAIL_ADDRESS"]', 'mailto:' + SOCIAL.email);

  // WhatsApp deep link
  const waUrl = `https://wa.me/${SOCIAL.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(SOCIAL.whatsappMsg)}`;
  document.querySelectorAll('.whatsapp-link').forEach(el => {
    el.href = waUrl;
    el.target = '_blank';
    el.rel = 'noopener';
  });

  // Generic app deep link handler
  document.querySelectorAll('[data-app]').forEach(el => {
    el.addEventListener('click', function(e) {
      const app = this.getAttribute('data-app');
      const url = this.getAttribute('data-url') || this.href;
      let appUri = null;

      if (app === 'fb')        appUri = 'fb://facewebmodal/f?href=' + encodeURIComponent(url);
      if (app === 'instagram') appUri = 'instagram://user?username=YOUR_USERNAME';
      if (app === 'youtube')   appUri = 'vnd.youtube://';
      if (app === 'tiktok')    appUri = 'snssdk1233://';

      if (!appUri) return; // Let default handle
      e.preventDefault();

      // Try native app, fall back to browser
      const start = Date.now();
      window.location = appUri;
      setTimeout(() => {
        if (Date.now() - start < 2000) window.open(url, '_blank');
      }, 1200);
    });
  });
})();


/* ================================================================
   16. MAGNETIC BUTTON EFFECT
================================================================ */
(function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const mx = e.clientX - rect.left - rect.width  / 2;
      const my = e.clientY - rect.top  - rect.height / 2;
      this.style.transform = `translate(${mx * 0.18}px, ${my * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
})();


/* ================================================================
   17. RIPPLE EFFECT
================================================================ */
(function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const r    = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      r.className = 'ripple';
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;`;
      this.appendChild(r);
      setTimeout(() => r.remove(), 700);
    });
  });
})();


/* ================================================================
   18. AOS INIT
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
      easing: 'ease-out-cubic'
    });
  }
});


/* ================================================================
   19. SMOOTH SECTION SCROLL (fallback for older browsers)
================================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ================================================================
   20. PARALLAX HERO SHAPES
================================================================ */
(function initParallax() {
  const shapes = document.querySelectorAll('.hero-shapes .shape');
  if (!shapes.length) return;
  window.addEventListener('mousemove', e => {
    const cx = (e.clientX / window.innerWidth  - 0.5) * 30;
    const cy = (e.clientY / window.innerHeight - 0.5) * 30;
    shapes.forEach((s, i) => {
      const factor = (i + 1) * 0.5;
      s.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
    });
  }, { passive: true });
})();
