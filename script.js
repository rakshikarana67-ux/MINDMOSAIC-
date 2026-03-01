/* ============================================
   MINDMOSAIC — JavaScript
   Navigation, Particles, Typing, Stats,
   Quote Slider, Scroll Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- DOM References ---------- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const navAnchors = navLinks.querySelectorAll('a');
  const contactForm = document.getElementById('contactForm');
  const reveals = document.querySelectorAll('.reveal');
  const backToTop = document.getElementById('backToTop');
  const cursorGlow = document.getElementById('cursorGlow');

  /* ===========================================
     1. CURSOR GLOW — follows mouse
     =========================================== */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
      cursorGlow.classList.add('visible');
    });
    document.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('visible');
    });
  }

  /* ===========================================
     2. NAVBAR — scroll behaviour
     =========================================== */
  const onScroll = () => {
    // Add glass background after 60px scroll
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Highlight active section link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });

    // Back to top button
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Back to top click
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===========================================
     3. MOBILE MENU — hamburger toggle
     =========================================== */
  const toggleMenu = (forceClose = false) => {
    const shouldOpen = forceClose ? false : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', shouldOpen);
    hamburger.classList.toggle('open', shouldOpen);
    navOverlay.classList.toggle('open', shouldOpen);
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggleMenu());
  navOverlay.addEventListener('click', () => toggleMenu(true));

  // Close menu on link click
  navAnchors.forEach(a => {
    a.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) toggleMenu(true);
    });
  });

  /* ===========================================
     4. SCROLL REVEAL — fade-in on scroll
     =========================================== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  /* ===========================================
     5. TYPING EFFECT — hero tagline
     =========================================== */
  const taglineEl = document.getElementById('heroTagline');
  const phrases = [
    'BA Psychology Student',
    'Research Enthusiast',
    'Mental Health Advocate',
    'Youth Well-being Champion'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeWriter() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      taglineEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      taglineEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === current.length) {
      typeSpeed = 2000; // pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeWriter, typeSpeed);
  }

  if (taglineEl) {
    setTimeout(typeWriter, 800);
  }

  /* ===========================================
     6. STAT COUNTER — animate numbers
     =========================================== */
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        function updateCounter() {
          current += increment;
          if (current >= target) {
            el.textContent = target + suffix;
          } else {
            el.textContent = Math.floor(current) + suffix;
            requestAnimationFrame(updateCounter);
          }
        }
        updateCounter();
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statsObserver.observe(el));

  /* ===========================================
     7. QUOTE SLIDER
     =========================================== */
  const quoteCards = document.querySelectorAll('.quote-card');
  const quoteDots = document.querySelectorAll('.quote-dot');
  let currentQuote = 0;
  let quoteInterval;

  function showQuote(index) {
    quoteCards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });
    quoteDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentQuote = index;
  }

  function nextQuote() {
    showQuote((currentQuote + 1) % quoteCards.length);
  }

  // Auto-rotate quotes
  function startQuoteInterval() {
    quoteInterval = setInterval(nextQuote, 5000);
  }
  startQuoteInterval();

  // Dot clicks
  quoteDots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(quoteInterval);
      showQuote(parseInt(dot.dataset.index));
      startQuoteInterval();
    });
  });

  /* ===========================================
     8. HERO PARTICLES — canvas animation
     =========================================== */
  const canvas = document.getElementById('heroParticles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 50;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.fadeDir = Math.random() > 0.5 ? 1 : -1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity += this.fadeDir * 0.003;

        if (this.opacity <= 0.05 || this.opacity >= 0.5) {
          this.fadeDir *= -1;
        }

        if (this.x < 0 || this.x > canvas.width ||
          this.y < 0 || this.y > canvas.height) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(155, 126, 200, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connection lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(155, 126, 200, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* ===========================================
     9. CONTACT FORM — validation
     =========================================== */
  const fields = {
    fullName: {
      el: document.getElementById('fullName'),
      error: document.getElementById('nameError'),
      validate: v => v.trim().length >= 2
    },
    email: {
      el: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    },
    message: {
      el: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: v => v.trim().length >= 5
    }
  };

  // Live validation — clear error on valid input
  Object.values(fields).forEach(({ el, error, validate }) => {
    el.addEventListener('input', () => {
      if (validate(el.value)) {
        el.classList.remove('error');
        error.classList.remove('visible');
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate each field
    Object.values(fields).forEach(({ el, error, validate }) => {
      if (!validate(el.value)) {
        el.classList.add('error');
        error.classList.add('visible');
        isValid = false;
      } else {
        el.classList.remove('error');
        error.classList.remove('visible');
      }
    });

    if (!isValid) return;

    // Success — show message and reset
    const successMsg = document.getElementById('formSuccess');
    successMsg.classList.add('visible');

    // Reset after short delay
    setTimeout(() => {
      contactForm.reset();
      successMsg.classList.remove('visible');
    }, 4000);
  });

  /* ===========================================
     10. SMOOTH SCROLL — polyfill-free anchor links
     =========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

});
