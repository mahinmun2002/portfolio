(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      themeMeta.setAttribute('content', isLight ? '#f4f7fb' : '#070c18');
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

  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-citation], [data-bibtex]');
    if (!btn) return;
    const isBibtex = btn.hasAttribute('data-bibtex');
    const text = btn.getAttribute(isBibtex ? 'data-bibtex' : 'data-citation');
    if (!text) return;
    const ok = await copyText(text);
    showToast(ok ? (isBibtex ? 'BibTeX copied to clipboard' : 'Citation copied to clipboard') : 'Copy unavailable in this browser');
  });

  // Scrollspy for main nav & research index
  const setupScrollspy = (containerSelector) => {
    const links = Array.from(document.querySelectorAll(`${containerSelector} a[href^="#"]`));
    const targets = links
      .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
      .filter((item) => item.el);

    if (!targets.length || !('IntersectionObserver' in window)) return;

    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });

      const active = targets.find((item) => visible.has(item.el));
      if (!active) return;
      targets.forEach((item) => {
        if (item === active) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-22% 0px -58% 0px', threshold: 0 });

    targets.forEach((item) => observer.observe(item.el));
  };
  setupScrollspy('[data-nav]');
  setupScrollspy('.research-index');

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

  // Animated counters
  const countEls = Array.from(document.querySelectorAll('[data-count]'));
  if (countEls.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      if (Number.isNaN(target)) return;
      if (prefersReducedMotion) {
        el.textContent = target.toFixed(decimals);
        return;
      }
      const duration = 1050;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(decimals);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      countEls.forEach(animateCount);
    } else {
      const countObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.35 });
      countEls.forEach((el) => countObserver.observe(el));
    }
  }

  // Smart video autoplay
  const autoVideos = Array.from(document.querySelectorAll('video[data-autoplay]'));
  if (autoVideos.length) {
    autoVideos.forEach((video) => {
      video.addEventListener('click', () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      });
    });

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      }, { threshold: 0.25 });
      autoVideos.forEach((video) => videoObserver.observe(video));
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
        // Map normalized speed |u|/U in [0, 2] to blue -> cyan -> amber
        const s = Math.max(0, Math.min(2, speed)) / 2;
        if (s < 0.45) {
          const k = s / 0.45;
          const r = Math.round(29 + (6 - 29) * k);
          const g = Math.round(78 + (182 - 78) * k);
          const b = Math.round(216 + (212 - 216) * k);
          return `rgba(${r},${g},${b},${isLight ? 0.55 : 0.72})`;
        }
        if (s < 0.75) {
          const k = (s - 0.45) / 0.3;
          const r = Math.round(6 + (34 - 6) * k);
          const g = Math.round(182 + (211 - 182) * k);
          const b = Math.round(212 + (238 - 212) * k);
          return `rgba(${r},${g},${b},${isLight ? 0.65 : 0.85})`;
        }
        const k = (s - 0.75) / 0.25;
        const r = Math.round(34 + (249 - 34) * k);
        const g = Math.round(211 + (115 - 211) * k);
        const b = Math.round(238 + (22 - 238) * k);
        return `rgba(${r},${g},${b},${isLight ? 0.78 : 0.92})`;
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
        if (!isHeroVisible || prefersReducedMotion) {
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
        if (!rafId && isHeroVisible) {
          rafId = requestAnimationFrame(tick);
        }
      };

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
})();
