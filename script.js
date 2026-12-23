(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      mobileMenu.classList.toggle('open', !isOpen);
      mobileMenu.setAttribute('aria-hidden', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  // Small, slow-moving particles add depth without competing with the content.
  const canvas = document.querySelector('.particle-canvas');
  const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;
  let particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let rafId = null;

  const resizeCanvas = () => {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = Math.round(canvasWidth * dpr);
    canvas.height = Math.round(canvasHeight * dpr);
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = canvasWidth < 700 ? 16 : 30;
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      radius: Math.random() * 1.35 + .45,
      alpha: Math.random() * .34 + .12,
      speed: Math.random() * .12 + .025,
      phase: Math.random() * Math.PI * 2,
      orbit: Math.random() * 10 + 4,
      hue: index % 5 === 0 ? 192 : 252
    }));
  };

  const drawParticles = () => {
    if (!ctx || prefersReducedMotion) return;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    const time = performance.now() * .00025;
    particles.forEach(p => {
      const driftX = Math.cos(time + p.phase) * p.orbit;
      const driftY = Math.sin(time * .8 + p.phase) * p.orbit;
      const x = p.x + driftX;
      const y = (p.y - time * p.speed * 38 + canvasHeight) % canvasHeight + driftY;
      const glow = p.radius > 1.35;
      if (glow) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, p.radius * 8);
        gradient.addColorStop(0, `hsla(${p.hue}, 90%, 78%, ${p.alpha})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 90%, 78%, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, p.radius * 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = `hsla(${p.hue}, 85%, 82%, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    rafId = requestAnimationFrame(drawParticles);
  };

  resizeCanvas();
  if (!prefersReducedMotion) drawParticles();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // GSAP and Lenis are loaded from CDN. The site remains readable if a CDN is unavailable.
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (!prefersReducedMotion && window.Lenis) {
      lenis = new Lenis({
        duration: 1.12,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: .88,
        touchMultiplier: 1.25,
        orientation: 'vertical',
        gestureOrientation: 'vertical'
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
          const id = anchor.getAttribute('href');
          const target = id && document.querySelector(id);
          if (!target) return;
          event.preventDefault();
          lenis.scrollTo(target, { offset: -8, duration: 1.25 });
        });
      });
    }

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.hero-eyebrow', { y: 15, opacity: 0, duration: .7 })
      .from('h1', { y: 34, opacity: 0, duration: 1.05 }, '-=.38')
      .from('.hero-copy', { y: 20, opacity: 0, duration: .8 }, '-=.55')
      .from('.hero-actions > *', { y: 15, opacity: 0, stagger: .12, duration: .65 }, '-=.45')
      .from('.hero-footnote', { opacity: 0, y: 10, duration: .65 }, '-=.3');

    gsap.to('.orbit-a', { rotation: 338, duration: 48, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.to('.orbit-b', { rotation: -320, duration: 65, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.to('.contact-orbit', { rotation: 343, duration: 58, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.to('.hero-grid', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.ambient-one', { y: 180, x: 65, ease: 'none', scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 2 } });
    gsap.to('.ambient-two', { y: -260, x: -45, ease: 'none', scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 2 } });

    if (!prefersReducedMotion) {
      gsap.utils.toArray('[data-parallax]').forEach(el => {
        const amount = Number(el.dataset.parallax || .1);
        gsap.to(el, { yPercent: amount * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.4 } });
      });
    }

    gsap.utils.toArray('.reveal').forEach((element, index) => {
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: .85,
        ease: 'power3.out',
        delay: element.classList.contains('hero-eyebrow') ? 0 : 0,
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      });
    });

    gsap.utils.toArray('.project-card').forEach((card, index) => {
      const visual = card.querySelector('.project-visual');
      if (visual) {
        gsap.from(visual, { clipPath: 'inset(8% 4% 8% 4% round 8px)', duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 82%', once: true } });
      }
    });

    // A restrained pointer tilt, disabled for touch and reduced-motion users.
    if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('pointermove', event => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - .5;
          const y = (event.clientY - rect.top) / rect.height - .5;
          gsap.to(card, { rotateY: x * 1.8, rotateX: y * -1.8, transformPerspective: 900, duration: .45, ease: 'power2.out' });
        });
        card.addEventListener('pointerleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: .65, ease: 'power3.out' }));
      });
    }

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  } else {
    document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
  }

  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
})();
