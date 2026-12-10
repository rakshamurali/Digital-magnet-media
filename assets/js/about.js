(() => {
  'use strict';

  const page = document.querySelector('.about-page');
  if (!page) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const visible = (element) => element.classList.add('is-visible');

  if (!reducedMotion && 'IntersectionObserver' in window) {
    page.classList.add('has-motion');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visible(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: '0px 0px -24px 0px' });

    page.querySelectorAll('.about-eyebrow, .about-section__title, .story-columns > *, .about-statistic, .founder-portrait, .founder-profile, .award-card, .about-manifesto__inner, .value-card, .about-cta__inner')
      .forEach((element) => {
        element.classList.add('about-reveal');
        revealObserver.observe(element);
      });
  } else {
    page.querySelectorAll('.about-reveal').forEach(visible);
  }

  const stages = Array.from(page.querySelectorAll('.film-stage'));
  const ticker = page.querySelector('#frame-ticker');
  const kineticWord = page.querySelector('#kinetic-word');
  const words = Array.from(page.querySelectorAll('.kinetic-reel__sequence span')).map((item) => item.textContent.trim());
  let frame = 24;
  let wordIndex = 0;
  let stageIndex = 0;

  if (!reducedMotion) {
    window.setInterval(() => {
      if (document.hidden || !ticker) return;
      frame = (frame + 1) % 10000;
      ticker.textContent = `FRM ${String(frame).padStart(4, '0')}`;
    }, 140);

    window.setInterval(() => {
      if (document.hidden || !kineticWord || words.length < 2) return;
      wordIndex = (wordIndex + 1) % words.length;
      kineticWord.classList.add('is-changing');
      window.setTimeout(() => {
        kineticWord.textContent = words[wordIndex];
        kineticWord.classList.remove('is-changing');
      }, 180);
    }, 2200);

    if (stages.length > 1) {
      window.setInterval(() => {
        if (document.hidden) return;
        stageIndex = (stageIndex + 1) % stages.length;
        stages.forEach((stage, index) => {
          const active = index === stageIndex;
          stage.classList.toggle('is-active', active);
          if (active) stage.setAttribute('aria-current', 'step');
          else stage.removeAttribute('aria-current');
        });
      }, 2400);
    }

    const hero = page.querySelector('#hero');
    const parallaxLayer = page.querySelector('[data-parallax]');
    if (hero && parallaxLayer && window.matchMedia('(pointer: fine)').matches) {
      let animationFrame = 0;
      hero.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const bounds = hero.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
        window.cancelAnimationFrame(animationFrame);
        animationFrame = window.requestAnimationFrame(() => {
          parallaxLayer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        window.cancelAnimationFrame(animationFrame);
        parallaxLayer.style.transform = '';
      });
    }
  }

  const counters = Array.from(page.querySelectorAll('.about-counter[data-target]'));
  const countUp = (element) => {
    const target = Number.parseInt(element.dataset.target, 10);
    const suffix = element.dataset.suffix || '';
    if (!Number.isFinite(target)) return;
    if (reducedMotion || !('requestAnimationFrame' in window)) {
      element.textContent = `${target.toLocaleString('en-US')}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(target * eased);
      element.textContent = `${value.toLocaleString('en-US')}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(countUp);
  }
})();
