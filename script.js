/* =============================================================
   SHERLOCK PORTFOLIO — script.js
   Sections: Cursor · Particles · Mobile Nav · Scroll Reveal ·
             Skill Bars · Counter · Nav Active · Magnetic Btns ·
             Form Submit
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. CUSTOM CURSOR ───────────────────────────────────────── */
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');

  if (cursor && ring && window.innerWidth > 900) {
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';

      // Slight lag on ring for trailing feel
      setTimeout(() => {
        ring.style.left = e.clientX + 'px';
        ring.style.top  = e.clientY + 'px';
      }, 75);
    });

    // Scale up cursor on interactive elements
    const interactives = document.querySelectorAll(
      'a, button, .project-card, .skill-card, .price-card'
    );

    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width  = '20px';
        cursor.style.height = '20px';
        ring.style.width    = '56px';
        ring.style.height   = '56px';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width  = '12px';
        cursor.style.height = '12px';
        ring.style.width    = '36px';
        ring.style.height   = '36px';
      });
    });
  }

  /* ── 2. FLOATING PARTICLES ──────────────────────────────────── */
  const particleContainer = document.getElementById('particles');

  if (particleContainer) {
    for (let i = 0; i < 30; i++) {
      const p    = document.createElement('div');
      p.className = 'particle';
      const size  = Math.random() * 2 + 1;

      p.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${Math.random() * 15 + 8}s;
        animation-delay: ${Math.random() * 10}s;
        opacity: 0;
      `;
      particleContainer.appendChild(p);
    }
  }

  /* ── 3. MOBILE NAV TOGGLE ───────────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      // Animate hamburger → X
      const spans = navToggle.querySelectorAll('span');
      const isOpen = navLinks.classList.contains('open');
      spans[0].style.transform = isOpen ? 'rotate(45deg) translate(4.5px, 4.5px)' : '';
      spans[1].style.opacity   = isOpen ? '0' : '1';
      spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(4.5px, -4.5px)' : '';
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      });
    });
  }

  /* ── 4. SCROLL REVEAL ───────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── 5. SKILL BAR ANIMATION ─────────────────────────────────── */
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          setTimeout(() => {
            bar.style.width = bar.dataset.width + '%';
          }, 200);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const aboutSection = document.getElementById('about');
  if (aboutSection) skillObserver.observe(aboutSection);

  /* ── 6. HERO COUNTER ANIMATION ──────────────────────────────── */
  function animateCount(el, target, suffix = '') {
    const duration = 2000;
    let startTime  = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const heroSection = document.getElementById('hero');
  const cnt1 = document.getElementById('cnt1');
  const cnt2 = document.getElementById('cnt2');
  const cnt3 = document.getElementById('cnt3');

  if (heroSection && cnt1 && cnt2 && cnt3) {
    const heroObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => animateCount(cnt1, 30, '+'), 1200);
          setTimeout(() => animateCount(cnt2, 20, '+'), 1400);
          setTimeout(() => animateCount(cnt3, 3,  '+'), 1600);
          heroObserver.disconnect();
        }
      });
    }, { threshold: 0.5 });
    heroObserver.observe(heroSection);
  }

  /* ── 7. NAV ACTIVE STATE ON SCROLL ─────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 250) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ── 8. MAGNETIC BUTTONS ────────────────────────────────────── */
  document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width  / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      btn.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ── 9. CONTACT FORM SUBMIT ─────────────────────────────────── */
  const formSubmit = document.getElementById('formSubmit');

  if (formSubmit) {
    formSubmit.addEventListener('click', () => {
      const name    = document.getElementById('name')?.value.trim();
      const email   = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();

      if (!name || !email || !message) {
        // Simple shake animation if fields empty
        formSubmit.style.animation = 'none';
        formSubmit.offsetHeight; // reflow
        formSubmit.style.outline = '2px solid #e74c3c';
        setTimeout(() => formSubmit.style.outline = '', 1500);
        return;
      }

      formSubmit.textContent = 'Message Sent ✓';
      formSubmit.classList.add('sent');
      formSubmit.disabled = true;

      // Reset after 4 seconds
      setTimeout(() => {
        formSubmit.textContent = 'Send Message →';
        formSubmit.classList.remove('sent');
        formSubmit.disabled = false;
        document.getElementById('name').value    = '';
        document.getElementById('email').value   = '';
        document.getElementById('project').value = '';
        document.getElementById('message').value = '';
      }, 4000);
    });
  }

});
