/* ══════════════════════════════════════
   WEDDING INVITATION — SCRIPT
   ══════════════════════════════════════ */

(function () {
  'use strict';

  /* ── DOM refs ── */
  const envelopeScene = document.getElementById('envelope-scene');
  const weddingPage   = document.getElementById('wedding-page');
  const envelope      = document.getElementById('envelope');
  const openBtn       = document.getElementById('open-btn');
  const tapHint       = document.getElementById('tap-hint');

  /* ══════════════════════════════════════
     ENVELOPE OPEN ANIMATION
     ══════════════════════════════════════ */
  function openEnvelope () {
    envelope.classList.add('open');

    // After letter rises up, transition to wedding page
    setTimeout(function () {
      envelopeScene.style.transition = 'opacity 0.8s ease';
      envelopeScene.style.opacity = '0';

      setTimeout(function () {
        envelopeScene.classList.remove('active');
        envelopeScene.style.display = 'none';

        weddingPage.classList.add('active');
        weddingPage.style.display = 'flex';
        weddingPage.style.opacity = '0';
        weddingPage.style.transition = 'opacity 0.8s ease';

        // Force reflow
        void weddingPage.offsetWidth;
        weddingPage.style.opacity = '1';

        // Start countdown + carousel after page visible
        initCountdown();
        initCarousel();
        initScrollAnimations();
      }, 800);
    }, 1000);
  }

  /* Trigger on envelope click or button click */
  envelope.addEventListener('click', openEnvelope);
  openBtn.addEventListener('click', openEnvelope);

  /* ══════════════════════════════════════
     COUNTDOWN TIMER
     Wedding date: 14 June 2025, 19:00 Cairo (UTC+2)
     ══════════════════════════════════════ */
  function initCountdown () {
    const weddingDate = new Date('2026-06-14T19:00:00+02:00');

    function update () {
      const now  = new Date();
      const diff = weddingDate - now;

      if (diff <= 0) {
        document.getElementById('cd-days').textContent  = '00';
        document.getElementById('cd-hours').textContent = '00';
        document.getElementById('cd-mins').textContent  = '00';
        document.getElementById('cd-secs').textContent  = '00';
        return;
      }

      const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs  = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
      document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('cd-mins').textContent  = String(mins).padStart(2, '0');
      document.getElementById('cd-secs').textContent  = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  /* ══════════════════════════════════════
     CAROUSEL
     ══════════════════════════════════════ */
  function initCarousel () {
    const track  = document.getElementById('carousel-track');
    const slides = track.querySelectorAll('.car-slide');
    const dotsEl = document.getElementById('car-dots');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let current = 0;
    const total = slides.length;

    /* Build dots */
    slides.forEach(function (_, i) {
      const dot = document.createElement('div');
      dot.classList.add('car-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function () { goTo(i); });
      dotsEl.appendChild(dot);
    });

    function goTo (idx) {
      if (idx < 0) idx = total - 1;
      if (idx >= total) idx = 0;
      current = idx;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      // Update dots
      dotsEl.querySelectorAll('.car-dot').forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });

    /* Auto-advance every 4 s */
    setInterval(function () { goTo(current + 1); }, 4000);
  }

  /* ══════════════════════════════════════
     SCROLL-TRIGGERED FADE-IN
     ══════════════════════════════════════ */
  function initScrollAnimations () {
    const targets = document.querySelectorAll(
      '.tl-card, .photo-frame, .venue-section, .countdown-section'
    );

    targets.forEach(function (el) {
      el.style.opacity    = '0';
      el.style.transform  = 'translateY(28px)';
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    });

    if (!window.IntersectionObserver) {
      targets.forEach(function (el) {
        el.style.opacity   = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach(function (el) { observer.observe(el); });
  }

})();
