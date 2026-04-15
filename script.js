// ========================================
// JELLISANDE TECSON — PORTFOLIO SCRIPTS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // --- Scroll-triggered Animations ---
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach((el) => observer.observe(el));

  // --- Smooth Scroll for Nav Links (only for hash links on same page) ---
  document.querySelectorAll('.nav-link, .page-nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      // Only handle same-page hash links
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // --- Parallax effect on hero name ---
  const heroName = document.querySelector('.hero-name');
  if (heroName) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;
      if (scrollY < maxScroll) {
        const progress = scrollY / maxScroll;
        heroName.style.transform = `translateY(${progress * 30}px)`;
        heroName.style.opacity = 1 - progress * 0.5;
      }
    }, { passive: true });
  }

  // --- Nav background on scroll (only for main nav on index, desktop only) ---
  const nav = document.getElementById('main-nav');
  if (nav) {
    const updateNavBg = () => {
      const isMobile = window.innerWidth <= 768;
      const isOpen = document.body.classList.contains('nav-open');
      if (!isMobile && !isOpen && window.scrollY > 100) {
        nav.style.background = 'rgba(238, 238, 238, 0.9)';
        nav.style.backdropFilter = 'blur(12px)';
        nav.style.webkitBackdropFilter = 'blur(12px)';
      } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.webkitBackdropFilter = 'none';
      }
    };
    window.addEventListener('scroll', updateNavBg, { passive: true });
    window.addEventListener('resize', updateNavBg);
  }

  // --- Cursor trailer effect ---
  const trailer = document.createElement('div');
  trailer.id = 'cursor-trailer';
  trailer.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 1px solid rgba(0, 173, 181, 0.3);
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease, width 0.3s ease, height 0.3s ease;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(trailer);

  document.addEventListener('mousemove', (e) => {
    trailer.style.left = e.clientX + 'px';
    trailer.style.top = e.clientY + 'px';
  });

  const interactiveElements = document.querySelectorAll('a, button, .project-card, .project-card-small, .badge, .cta-link');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      trailer.style.width = '40px';
      trailer.style.height = '40px';
      trailer.style.borderColor = 'rgba(0, 173, 181, 0.6)';
    });
    el.addEventListener('mouseleave', () => {
      trailer.style.width = '20px';
      trailer.style.height = '20px';
      trailer.style.borderColor = 'rgba(0, 173, 181, 0.3)';
    });
  });

  // --- Mobile nav (hamburger → full-screen overlay) ---
  const navToggles = document.querySelectorAll('.nav-toggle');
  const closeNav = () => {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    navToggles.forEach((t) => t.setAttribute('aria-expanded', 'false'));
  };
  navToggles.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', String(open));
      const mainNav = document.getElementById('main-nav');
      if (mainNav && open) {
        mainNav.style.background = 'transparent';
        mainNav.style.backdropFilter = 'none';
        mainNav.style.webkitBackdropFilter = 'none';
      }
    });
  });
  document.querySelectorAll('.nav-link, .page-nav-link').forEach((link) => {
    link.addEventListener('click', closeNav);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  // --- Toggle switches (collapse/expand experience + skills blocks) ---
  document.querySelectorAll('.toggle-switch').forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const container = toggle.closest('.experience-card, .skills-block, .highlights-block');
      if (!container) return;
      const expanded = toggle.getAttribute('aria-expanded') !== 'false';
      toggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      container.classList.toggle('is-collapsed', expanded);
    });
  });

  // --- Page transition effect ---
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
