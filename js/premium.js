/* ============================================================
   Jordan Ways of Cooking — Premium Animation Engine
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. Smooth scroll for all anchor links ─────────────── */
  document.documentElement.style.scrollBehavior = 'smooth';

  /* Hero parallax disabled — background stays fixed */

  /* ── 3. Stats counter animation ─────────────────────────── */
  function animateCounter(el, target, decimals, suffix, duration) {
    const start = performance.now();
    const from = 0;
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const value = from + (target - from) * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const strong = entry.target;
      const raw = strong.dataset.target;
      const decimals = (raw.includes('.')) ? 1 : 0;
      const suffix = strong.dataset.suffix || '';
      const target = parseFloat(raw);
      animateCounter(strong, target, decimals, suffix, 1400);
      statsObserver.unobserve(strong);
    });
  }, { threshold: 0 });

  document.querySelectorAll('.stat strong[data-target]').forEach(el => {
    statsObserver.observe(el);
  });

  /* ── 4. Button ripple effect ────────────────────────────── */
  document.querySelectorAll('.btn, .btn-form, .nav-cta').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple-circle';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  /* ── 5. 3D Tilt on cards ────────────────────────────────── */
  function initTilt(selector, intensity) {
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `perspective(900px) rotateY(${dx * intensity}deg) rotateX(${-dy * intensity}deg) translateY(-4px)`;
        card.style.boxShadow = `${-dx * 8}px ${dy * 8}px 32px rgba(0,0,0,0.18)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.55s cubic-bezier(0.22,1,0.36,1), box-shadow 0.55s ease';
        card.style.transform = '';
        card.style.boxShadow = '';
        setTimeout(() => { card.style.transition = ''; }, 560);
      });
    });
  }

  initTilt('.review-card', 5);
  initTilt('.menu-card-text', 4);

  /* ── 6. Hero content stagger on load ───────────────────── */
  const heroEls = document.querySelectorAll(
    '.hero-pill, .hero h1, .hero-tagline, .hero-sub, .hero-actions .btn'
  );
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.13}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.13}s`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }));
  });

  /* ── 7. Magnetic hover on nav CTA ──────────────────────── */
  const navCta = document.querySelector('.nav-cta');
  if (navCta) {
    navCta.addEventListener('mousemove', (e) => {
      const rect = navCta.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.3;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.3;
      navCta.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    navCta.addEventListener('mouseleave', () => {
      navCta.style.transition = 'transform 0.4s cubic-bezier(0.22,1,0.36,1)';
      navCta.style.transform = '';
    });
  }

  /* ── 8. Scroll progress + header scroll state ───────────── */
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');

  function onScroll() {
    if (progressBar) {
      const docHeight = document.body.scrollHeight - window.innerHeight;
      progressBar.style.width = (window.scrollY / docHeight * 100) + '%';
    }
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 60);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 9. Universal intersection observer ─────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once only
      }
    });
  }, { threshold: 0 });

  [
    'fade-up','slide-left','slide-right','scale-in',
    'stagger-children','reveal-text','section-line','g-item'
  ].forEach(cls => {
    document.querySelectorAll('.' + cls).forEach(el => revealObserver.observe(el));
  });

})();
