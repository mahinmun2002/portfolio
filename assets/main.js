(() => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionPreference.matches;

  // Dynamic year
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sticky header scroll state
  const header = document.querySelector('[data-header]');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // Mobile hamburger navigation
  const navToggle = document.querySelector('[data-nav-toggle]');
  const siteNav = document.querySelector('[data-nav]');
  if (navToggle && siteNav) {
    const setMenuOpen = (open) => {
      document.body.classList.toggle('nav-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!document.body.classList.contains('nav-open')) return;
      if (!event.target.closest('[data-header]')) setMenuOpen(false);
    });
  }

  // Light / Dark theme toggle
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const syncThemeUI = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      themeToggle.setAttribute('aria-pressed', String(isLight));
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#F8FAFC' : '#0B1120');
    }
  };
  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextIsLight = document.documentElement.dataset.theme !== 'light';
      if (nextIsLight) {
        document.documentElement.dataset.theme = 'light';
      } else {
        delete document.documentElement.dataset.theme;
      }
      try {
        localStorage.setItem('theme', nextIsLight ? 'light' : 'dark');
      } catch (e) {}
      syncThemeUI();
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: nextIsLight ? 'light' : 'dark' } }));
    });
  }

  // Toast helper & Copy citation / Copy BibTeX
  const toastEl = document.querySelector('[data-toast]');
  let toastTimer = 0;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    return copied;
  };

  const copyStates = new WeakMap();
  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-citation], [data-bibtex]');
    if (!btn) return;
    const isBibtex = btn.hasAttribute('data-bibtex');
    const text = btn.getAttribute(isBibtex ? 'data-bibtex' : 'data-citation');
    if (!text) return;
    const ok = await copyText(text);
    showToast(ok ? (isBibtex ? 'BibTeX copied to clipboard' : 'Citation copied to clipboard') : 'Copy unavailable in this browser');
    if (ok) {
      const previous = copyStates.get(btn);
      const label = previous?.label || btn.textContent;
      if (previous) clearTimeout(previous.timer);
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      const timer = setTimeout(() => {
        btn.textContent = label;
        btn.classList.remove('is-copied');
        copyStates.delete(btn);
      }, 2000);
      copyStates.set(btn, { label, timer });
    }
  });

  // Scrollspy for main nav & research index
  const createScrollspy = (containerSelector) => {
    const links = Array.from(document.querySelectorAll(`${containerSelector} a[href^="#"]`));
    const targets = links
      .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
      .filter((item) => item.el);

    if (!targets.length) return () => {};

    return (triggerY, atBottom) => {
      let active = null;
      if (targets[0].el.getBoundingClientRect().top <= triggerY) {
        if (atBottom && containerSelector === '[data-nav]') {
          active = targets[targets.length - 1];
        } else {
          for (const item of targets) {
            if (item.el.getBoundingClientRect().top <= triggerY) active = item;
          }
        }
      }
      targets.forEach((item) => {
        if (item === active) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      });
    };
  };

  const spyMain = createScrollspy('[data-nav]');
  const spyResearch = createScrollspy('.research-index');
  const updateScrollspy = () => {
    const headerHeight = header ? header.getBoundingClientRect().height : 70;
    const triggerY = headerHeight + Math.min(window.innerHeight * 0.28, 220);
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    spyMain(triggerY, atBottom);
    spyResearch(triggerY, false);
  };

  let spyRaf = 0;
  const scheduleScrollspy = () => {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(() => {
      spyRaf = 0;
      updateScrollspy();
    });
  };

  updateScrollspy();
  window.addEventListener('scroll', scheduleScrollspy, { passive: true });
  window.addEventListener('resize', scheduleScrollspy, { passive: true });
  window.addEventListener('hashchange', updateScrollspy);

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window) || window.location.hash) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const vh = window.innerHeight || 900;
      const pending = [];
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 1.05) {
          el.classList.add('is-visible');
        } else {
          pending.push(el);
        }
      });

      if (pending.length) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
          let batchIndex = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.style.transitionDelay = `${Math.min(batchIndex * 45, 180)}ms`;
            batchIndex += 1;
            el.classList.add('is-visible');
            obs.unobserve(el);
          });
        }, { rootMargin: '0px 0px -4% 0px', threshold: 0.01 });

        pending.forEach((el) => revealObserver.observe(el));
      }
    }
  }

  // Potential flow around a cylinder canvas in hero
  const canvas = document.querySelector('[data-flow]');
  const hero = canvas ? canvas.closest('.hero') : null;
  const obstacle = hero ? hero.querySelector('[data-obstacle]') : null;

  if (canvas && hero) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let dpr = 1;
      let cx = 0;
      let cy = 0;
      let radius = 120;
      let rafId = 0;
      let isHeroVisible = true;
      let particles = [];

      const speedColor = (speed, isLight) => {
        const opacity = 0.22 + 0.58 * Math.min(1, Math.max(0, speed / 2));
        return isLight ? `rgba(2,132,199,${opacity})` : `rgba(56,189,248,${opacity})`;
      };

      const velocityAt = (x, y) => {
        const dx = x - cx;
        const dy = y - cy;
        const r2 = dx * dx + dy * dy;
        const minR2 = radius * radius * 1.02;
        if (r2 <= minR2) {
          return { vx: 0, vy: 0, speed: 0, inside: true };
        }
        const R2 = radius * radius;
        const r4 = r2 * r2;
        const vx = 1 - (R2 * (dx * dx - dy * dy)) / r4;
        const vy = (-2 * R2 * dx * dy) / r4;
        return { vx, vy, speed: Math.hypot(vx, vy), inside: false };
      };

      const spawnParticle = (randomX = false) => ({
        x: randomX ? Math.random() * width : -Math.random() * 60,
        y: Math.random() * height,
        px: 0,
        py: 0,
        life: 0,
        maxLife: 180 + Math.random() * 240,
      });

      const updateGeometry = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = hero.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (obstacle) {
          const obRect = obstacle.getBoundingClientRect();
          cx = obRect.left - rect.left + obRect.width * 0.5;
          cy = obRect.top - rect.top + obRect.height * 0.48;
          radius = Math.max(60, Math.min(obRect.width, obRect.height) * 0.52);
        } else {
          cx = width * 0.78;
          cy = height * 0.45;
          radius = Math.min(width, height) * 0.22;
        }

        const count = width < 640 ? 52 : 110;
        particles = Array.from({ length: count }, () => {
          const p = spawnParticle(true);
          p.px = p.x;
          p.py = p.y;
          return p;
        });
      };

      const drawStreamlines = (isLight) => {
        const lineCount = 15;
        const step = height / (lineCount + 1);
        ctx.save();
        ctx.lineWidth = 1;
        ctx.strokeStyle = isLight ? 'rgba(3, 105, 161, 0.14)' : 'rgba(102, 208, 255, 0.12)';
        ctx.setLineDash([5, 6]);

        for (let i = 1; i <= lineCount; i += 1) {
          const y0 = i * step;
          const psi = y0 - cy;
          ctx.beginPath();
          let drawing = false;
          for (let x = 0; x <= width; x += 14) {
            const dx = x - cx;
            // Solve y - cy - R^2 (y - cy) / (dx^2 + (y - cy)^2) = psi iteratively
            let dy = psi;
            const R2 = radius * radius;
            for (let iter = 0; iter < 5; iter += 1) {
              const denom = dx * dx + dy * dy;
              if (denom < R2 * 1.04) {
                dy = psi >= 0 ? Math.sqrt(Math.max(0, R2 * 1.06 - dx * dx)) : -Math.sqrt(Math.max(0, R2 * 1.06 - dx * dx));
                break;
              }
              dy = psi + (R2 * dy) / denom;
            }
            const y = cy + dy;
            const r2 = dx * dx + dy * dy;
            if (r2 < radius * radius * 1.01) {
              drawing = false;
              continue;
            }
            if (!drawing) {
              ctx.moveTo(x, y);
              drawing = true;
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
        ctx.restore();
      };

      const renderStatic = () => {
        const isLight = document.documentElement.dataset.theme === 'light';
        ctx.clearRect(0, 0, width, height);
        drawStreamlines(isLight);
      };

      const tick = () => {
        if (!isHeroVisible || document.hidden || prefersReducedMotion) {
          rafId = 0;
          return;
        }
        const isLight = document.documentElement.dataset.theme === 'light';
        ctx.clearRect(0, 0, width, height);
        drawStreamlines(isLight);

        const baseSpeed = 1.65;
        ctx.lineCap = 'round';
        ctx.lineWidth = 2;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.px = p.x;
          p.py = p.y;
          const v = velocityAt(p.x, p.y);
          if (v.inside || p.x > width + 30 || p.y < -30 || p.y > height + 30 || p.life > p.maxLife) {
            const fresh = spawnParticle(false);
            fresh.px = fresh.x;
            fresh.py = fresh.y;
            particles[i] = fresh;
            continue;
          }
          p.x += v.vx * baseSpeed;
          p.y += v.vy * baseSpeed;
          p.life += 1;

          // Draw a short velocity-aligned vector streak
          const tailX = p.x - v.vx * 16;
          const tailY = p.y - v.vy * 16;
          ctx.strokeStyle = speedColor(v.speed, isLight);
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }

        rafId = requestAnimationFrame(tick);
      };

      const startLoop = () => {
        if (prefersReducedMotion) {
          renderStatic();
          return;
        }
        if (!rafId && isHeroVisible && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        }
      };

      const stopLoop = () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      };
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else startLoop();
      });
      motionPreference.addEventListener('change', (event) => {
        prefersReducedMotion = event.matches;
        stopLoop();
        startLoop();
      });
      updateGeometry();
      startLoop();

      let resizeTimer = 0;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          updateGeometry();
          if (prefersReducedMotion) renderStatic();
        }, 120);
      });

      window.addEventListener('themechange', () => {
        if (prefersReducedMotion) renderStatic();
      });

      if ('IntersectionObserver' in window) {
        const heroObserver = new IntersectionObserver((entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible) startLoop();
          else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }, { threshold: 0.02 });
        heroObserver.observe(hero);
      }
    }
  }

  // Scroll-triggered blueprint section animations
  const inviewSections = Array.from(document.querySelectorAll('.rp-pipeline, .pj-section, .xp-section, .sk-section'));
  if (inviewSections.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      inviewSections.forEach((sec) => sec.classList.add('is-inview'));
    } else {
      const secObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      inviewSections.forEach((sec) => secObserver.observe(sec));
    }
  }

  // Dynamic re-triggering count-up for Hero, Research Explorer, and Projects numbers
  const parseNumericToken = (raw) => {
    const text = String(raw || '').trim();
    const match = text.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
    if (!match) return null;
    const [, prefix, numStr, suffix] = match;
    const decimals = (numStr.split('.')[1] || '').length;
    return { end: Number(numStr), decimals, prefix, suffix, raw: text };
  };

  const animateTokenList = (items, duration = 1200) => {
    const parsed = items
      .map((item) => {
        const el = item.el || item;
        const spec = item.spec || parseNumericToken(el.dataset.originalText || el.textContent);
        if (!spec || !Number.isFinite(spec.end)) return null;
        if (!el.dataset.originalText) el.dataset.originalText = spec.raw;
        return { el, ...spec };
      })
      .filter(Boolean);

    if (!parsed.length) return;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      parsed.forEach(({ el, end, decimals, prefix, suffix }) => {
        const val = (end * eased).toFixed(decimals);
        el.textContent = `${prefix}${val}${suffix}`;
      });
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        parsed.forEach(({ el, end, decimals, prefix, suffix }) => {
          el.textContent = `${prefix}${end.toFixed(decimals)}${suffix}`;
        });
      }
    };
    requestAnimationFrame(tick);
  };

  const observeReplayingCounters = (containerSelector, getElements, duration = 1200) => {
    const container = document.querySelector(containerSelector);
    if (!container || !('IntersectionObserver' in window)) return;
    let isActive = false;
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      if (visible && !isActive) {
        isActive = true;
        const els = getElements(container);
        els.forEach((el) => {
          if (el.dataset.originalText && containerSelector === '#research-explorer') {
            // Allow Research Explorer paper switches to refresh originalText
            const current = el.textContent.trim();
            if (current && !current.startsWith('0')) el.dataset.originalText = current;
          }
        });
        animateTokenList(els, duration);
      } else if (!visible) {
        isActive = false;
      }
    }, { threshold: 0.2 });
    obs.observe(container);
  };

  observeReplayingCounters('.hero-highlights', (c) => Array.from(c.querySelectorAll('.stat-circle strong')), 1000);
  observeReplayingCounters('#research-explorer', (c) => Array.from(c.querySelectorAll('#rx-metric, #rx-metric2')), 1100);
  observeReplayingCounters('#projects', (c) => Array.from(c.querySelectorAll('.pj-count')).map((el) => ({
    el,
    spec: {
      end: Number(el.dataset.count),
      decimals: Number(el.dataset.decimals || 0),
      prefix: el.dataset.prefix || '',
      suffix: el.dataset.suffix || '',
      raw: el.textContent,
    },
  })), 1400);
})();
