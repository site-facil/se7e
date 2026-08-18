(() => {
  'use strict';

  const doc = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Trilha ambiente da Se7e. Tenta iniciar imediatamente e oferece um
  // controle explícito quando as políticas do navegador bloqueiam autoplay com som.
  const siteMusic = document.querySelector('[data-site-music]');
  const soundControl = document.querySelector('[data-sound-control]');
  const soundLabel = document.querySelector('[data-sound-label]');
  if (siteMusic) {
    siteMusic.volume = 0.62;
    siteMusic.loop = true;
    siteMusic.muted = false;
    siteMusic.defaultMuted = false;

    const setSoundUi = state => {
      if (!soundControl || !soundLabel) return;
      const playing = state === 'playing';
      const muted = state === 'muted';
      soundControl.classList.toggle('is-playing', playing);
      soundControl.classList.toggle('is-blocked', state === 'blocked');
      soundControl.classList.toggle('is-muted', muted);
      soundControl.setAttribute('aria-pressed', String(playing));
      soundControl.setAttribute('aria-label', playing ? 'Desativar música do site' : 'Ativar música do site');
      soundLabel.textContent = playing ? 'SOM ATIVO' : muted ? 'SOM PAUSADO' : 'ATIVAR SOM';
    };

    const startSiteMusic = async ({ fromGesture = false } = {}) => {
      try {
        siteMusic.muted = false;
        if (siteMusic.readyState === 0) siteMusic.load();
        await siteMusic.play();
        setSoundUi('playing');
        if (fromGesture) {
          window.removeEventListener('pointerdown', unlockSiteMusic, true);
          window.removeEventListener('touchstart', unlockSiteMusic, true);
          window.removeEventListener('keydown', unlockSiteMusic, true);
        }
        return true;
      } catch (_) {
        setSoundUi('blocked');
        return false;
      }
    };

    const unlockSiteMusic = () => {
      if (siteMusic.paused) startSiteMusic({ fromGesture: true });
    };

    // Autoplay real quando permitido pelo navegador.
    const attemptAutoplay = () => startSiteMusic();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', attemptAutoplay, { once: true });
    } else {
      attemptAutoplay();
    }
    window.addEventListener('load', () => {
      if (siteMusic.paused) attemptAutoplay();
    }, { once: true });

    // Desbloqueio mais cedo possível em navegadores móveis.
    window.addEventListener('pointerdown', unlockSiteMusic, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockSiteMusic, { capture: true, passive: true });
    window.addEventListener('keydown', unlockSiteMusic, { capture: true });

    soundControl?.addEventListener('click', async event => {
      event.stopPropagation();
      if (!siteMusic.paused && !siteMusic.muted) {
        siteMusic.pause();
        setSoundUi('muted');
      } else {
        await startSiteMusic({ fromGesture: true });
      }
    });

    siteMusic.addEventListener('playing', () => setSoundUi('playing'));
    siteMusic.addEventListener('pause', () => setSoundUi('muted'));
    siteMusic.addEventListener('error', () => setSoundUi('blocked'));
    siteMusic.addEventListener('ended', () => {
      siteMusic.currentTime = 0;
      startSiteMusic();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && siteMusic.paused && soundControl?.getAttribute('aria-pressed') === 'true') {
        startSiteMusic();
      }
    });
  }

  // Logo oficial da Agência Digital Se7e. Se a imagem não carregar,
  // o fallback textual mantém a navegação utilizável.
  const logoEls = [...document.querySelectorAll('[data-brand-logo]')];
  const fallbackEls = [...document.querySelectorAll('[data-brand-fallback]')];
  let logoFailed = false;
  const showFallback = () => {
    if (logoFailed) return;
    logoFailed = true;
    logoEls.forEach(el => el.classList.add('is-missing'));
    fallbackEls.forEach(el => el.classList.add('is-visible'));
  };
  logoEls.forEach(img => {
    img.addEventListener('error', showFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) showFallback();
  });

  // Preloader cinematográfico curto, com saída rápida para não segurar o conteúdo.
  const preloader = document.querySelector('[data-preloader]');
  const counter = document.querySelector('[data-preloader-counter]');
  const line = document.querySelector('[data-preloader-line]');
  const preloaderStage = document.querySelector('[data-preloader-stage]');
  body.classList.add('is-loading');

  const updatePreloaderFx = (clientX, clientY) => {
    if (!preloader) return;
    const x = clientX / Math.max(innerWidth, 1);
    const y = clientY / Math.max(innerHeight, 1);
    const px = `${(x * 100).toFixed(2)}%`;
    const py = `${(y * 100).toFixed(2)}%`;
    const tiltX = ((x - 0.5) * 14).toFixed(2);
    const tiltY = ((0.5 - y) * 14).toFixed(2);
    const shiftX = ((x - 0.5) * 30).toFixed(1);
    const shiftY = ((y - 0.5) * 24).toFixed(1);
    preloader.style.setProperty('--mx', px);
    preloader.style.setProperty('--my', py);
    preloader.style.setProperty('--tilt-x', `${tiltX}deg`);
    preloader.style.setProperty('--tilt-y', `${tiltY}deg`);
    preloader.style.setProperty('--stage-shift-x', `${shiftX}px`);
    preloader.style.setProperty('--stage-shift-y', `${shiftY}px`);
  };

  const resetPreloaderFx = () => {
    if (!preloader) return;
    preloader.style.setProperty('--mx', '50%');
    preloader.style.setProperty('--my', '50%');
    preloader.style.setProperty('--tilt-x', '0deg');
    preloader.style.setProperty('--tilt-y', '0deg');
    preloader.style.setProperty('--stage-shift-x', '0px');
    preloader.style.setProperty('--stage-shift-y', '0px');
  };

  const finishPreloader = () => {
    preloader?.classList.add('is-done');
    body.classList.remove('is-loading');
    doc.classList.add('is-ready');
    setTimeout(() => preloader?.remove(), 900);
  };

  if (preloader && preloaderStage && !reducedMotion) {
    preloader.classList.add('preloader--interactive');
    const moveHandler = event => {
      const point = event.touches?.[0] || event;
      updatePreloaderFx(point.clientX, point.clientY);
    };
    preloader.addEventListener('mousemove', moveHandler, { passive: true });
    preloader.addEventListener('touchmove', moveHandler, { passive: true });
    preloader.addEventListener('mouseleave', resetPreloaderFx, { passive: true });
    preloader.addEventListener('touchend', resetPreloaderFx, { passive: true });
    updatePreloaderFx(innerWidth * .5, innerHeight * .45);
  }

  if (reducedMotion) {
    finishPreloader();
  } else {
    const started = performance.now();
    const duration = 1650;
    const tick = now => {
      const p = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.round(eased * 100);
      if (counter) counter.textContent = String(value).padStart(2, '0');
      if (line) line.style.width = `${value}%`;
      if (preloaderStage) {
        const drift = Math.sin(p * Math.PI) * 8;
        preloader.style.setProperty('--stage-shift-y', `${-drift}px`);
      }
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishPreloader, 120);
    };
    requestAnimationFrame(tick);
  }

  // Header + scroll progress.
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-scroll-progress]');
  const onScrollMeta = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.transform = `scaleX(${p})`;
  };
  onScrollMeta();
  window.addEventListener('scroll', onScrollMeta, { passive: true });

  // Mobile nav.
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  const setMenu = (open, { returnFocus = false } = {}) => {
    menuToggle?.classList.toggle('is-open', open);
    nav?.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) requestAnimationFrame(() => nav?.querySelector('a')?.focus());
    if (!open && returnFocus) menuToggle?.focus();
  };
  menuToggle?.addEventListener('click', () => setMenu(!menuToggle.classList.contains('is-open')));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  nav?.addEventListener('click', e => { if (e.target === nav) setMenu(false); });
  document.addEventListener('keydown', e => {
    const menuOpen = menuToggle?.classList.contains('is-open');
    if (e.key === 'Escape' && menuOpen) setMenu(false, { returnFocus: true });
    if (e.key === 'Tab' && menuOpen && nav) {
      const focusable = [...nav.querySelectorAll('a'), menuToggle].filter(Boolean);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
  });
  window.addEventListener('resize', () => {
    if (innerWidth > 980 && menuToggle?.classList.contains('is-open')) setMenu(false);
  }, { passive: true });

  // Destaca no menu a seção que está em leitura.
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const navTargets = navLinks
    .map(link => ({ link, target: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.target);
  if ('IntersectionObserver' in window && navTargets.length) {
    const navObserver = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navTargets.forEach(({ link, target }) => {
        const active = target === visible.target;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, .1, .25, .5] });
    navTargets.forEach(({ target }) => navObserver.observe(target));
  }

  // Reveal discreto por IntersectionObserver.
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // Manifesto: ativa a linha mais próxima do centro da viewport.
  const manifestoLines = [...document.querySelectorAll('.manifesto__lines p')];
  const updateManifesto = () => {
    if (!manifestoLines.length) return;
    const center = innerHeight * 0.52;
    let closest = manifestoLines[0];
    let dist = Infinity;
    manifestoLines.forEach(line => {
      const rect = line.getBoundingClientRect();
      const d = Math.abs((rect.top + rect.height / 2) - center);
      if (d < dist) { dist = d; closest = line; }
    });
    manifestoLines.forEach(line => line.classList.toggle('is-active', line === closest));
  };

  // Parallax em RAF + crescimento do 7.
  const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
  let ticking = false;
  const renderMotion = () => {
    if (innerWidth >= 681) {
      parallaxEls.forEach(el => {
        const speed = Number(el.dataset.speed || 0.06);
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - innerHeight / 2;
        const translate = Math.max(-60, Math.min(60, -centerOffset * speed));
        el.style.setProperty('--parallax-y', `${translate}px`);
        const base = el.classList.contains('browser--center') ? 'translateX(-50%)' : '';
        if (el.classList.contains('browser--left')) el.style.transform = `translateY(${translate}px) rotate(-6deg) translateZ(-40px)`;
        else if (el.classList.contains('browser--right')) el.style.transform = `translateY(${translate}px) rotate(5deg) translateZ(-30px)`;
        else if (el.classList.contains('browser--center')) el.style.transform = `${base} translateY(${translate}px)`;
        else el.style.transform = `translateY(${translate}px)`;
      });
    }

    // Número 7 cresce rapidamente ao rolar, inclusive no celular.
    const sevenSection = document.querySelector('.seven-experience');
    const seven = document.querySelector('.seven-number');
    if (sevenSection && seven) {
      const rect = sevenSection.getBoundingClientRect();
      const total = Math.max(rect.height - innerHeight, 1);
      const local = Math.min(Math.max(-rect.top, 0), total);
      const rawProgress = Math.min(local / total, 1);
      const p = Math.pow(rawProgress, 0.58);
      const scaleBoost = innerWidth < 681 ? 4.2 : 3.8;
      const scale = 0.42 + p * scaleBoost;
      seven.style.transform = `scale(${scale})`;
      seven.style.color = `rgba(217,255,87,${Math.max(0, (p - .12) * .2)})`;
    }

    updateManifesto();
    ticking = false;
  };
  const requestMotion = () => {
    if (reducedMotion || ticking) return;
    ticking = true;
    requestAnimationFrame(renderMotion);
  };
  window.addEventListener('scroll', requestMotion, { passive: true });
  window.addEventListener('resize', requestMotion, { passive: true });
  requestMotion();

  // Cursor + hover states apenas em ponteiro fino.
  const cursor = document.querySelector('[data-cursor]');
  if (cursor && matchMedia('(pointer:fine)').matches && !reducedMotion) {
    window.addEventListener('mousemove', e => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.classList.add('is-active');
    });
    document.documentElement.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
    document.querySelectorAll('a,button,.project-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  }

  // Magnetic microinteraction leve.
  if (matchMedia('(pointer:fine)').matches && !reducedMotion) {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * .12;
        const y = (e.clientY - r.top - r.height / 2) * .16;
        el.style.transform = `translate(${x}px,${y}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  // Mantém a interface limpa: o CTA flutuante desaparece quando o contato já está visível.
  const quickContact = document.querySelector('.quick-contact');
  const contactSection = document.querySelector('#contato');
  if (quickContact && contactSection && 'IntersectionObserver' in window) {
    const contactObserver = new IntersectionObserver(entries => {
      quickContact.classList.toggle('is-hidden', entries.some(entry => entry.isIntersecting));
    }, { threshold: .12 });
    contactObserver.observe(contactSection);
  }

  // FAQ em formato de acordeão: uma resposta aberta por vez.
  const faqItems = [...document.querySelectorAll('.faq-item')];
  faqItems.forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach(other => { if (other !== item) other.open = false; });
  }));

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
