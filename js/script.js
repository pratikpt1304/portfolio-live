// ==========================================================================
// Editorial Portfolio Controller
// ==========================================================================

const preloader = document.getElementById('preloader');
const preloaderCounter = document.getElementById('preloaderCounter');
const pullCord = document.getElementById('pullCord');
const previewCursor = document.getElementById('previewCursor');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('i');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const scrollToTopBtn = document.getElementById('scrollToTop');
const scrollRingFill = document.getElementById('scrollRingFill');
const localTimeText = document.getElementById('localTimeText');
const roleFlipper = document.getElementById('roleFlipper');

// --------------------------------------------------------------------------
// 00. Preloader 000 -> 100 & Pill Fan-Out
// --------------------------------------------------------------------------
if (preloader && preloaderCounter) {
  let count = 0;
  const step = setInterval(() => {
    count = Math.min(100, count + 7);
    preloaderCounter.textContent = String(count).padStart(3, '0');
    if (count >= 100) {
      clearInterval(step);
      preloader.classList.add('is-fanning');
      setTimeout(() => preloader.classList.add('is-done'), 380);
    }
  }, 24);
}

// --------------------------------------------------------------------------
// 0. Lenis Smooth Momentum Scrolling (Desktop)
// --------------------------------------------------------------------------
let lenis = null;
const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (typeof Lenis !== 'undefined' && !isTouch) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// Smooth anchor navigation via Lenis
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href');
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { offset: -68 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  });
});

// --------------------------------------------------------------------------
// 1. Live Local Time (IST)
// --------------------------------------------------------------------------
function updateLocalTime() {
  if (!localTimeText) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).toLowerCase().replace(/\s+/g, '');
  const dateStr = now.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  localTimeText.textContent = `Local time · ${timeStr} · ${dateStr}`;
}
updateLocalTime();
setInterval(updateLocalTime, 30000);

// --------------------------------------------------------------------------
// 2. Theme Toggle with View Transitions API Crossfade (Default: Light)
// --------------------------------------------------------------------------
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    if (themeIcon) themeIcon.className = 'fas fa-sun';
  } else {
    document.body.removeAttribute('data-theme');
    if (themeIcon) themeIcon.className = 'fas fa-moon';
  }
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

function toggleThemeWithTransition() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  const run = () => {
    applyTheme(next);
    localStorage.setItem('theme', next);
  };
  if (document.startViewTransition) {
    document.startViewTransition(run);
  } else {
    run();
  }
}

themeToggle?.addEventListener('click', toggleThemeWithTransition);

pullCord?.addEventListener('click', () => {
  pullCord.classList.add('is-pulled');
  toggleThemeWithTransition();
  setTimeout(() => pullCord.classList.remove('is-pulled'), 320);
});

// --------------------------------------------------------------------------
// 3. Hero Role Flipper
// --------------------------------------------------------------------------
if (roleFlipper) {
  const roles = ['Autonomous AI.', 'Full-Stack Apps.', 'Voice Agents.', 'Cloud Systems.'];
  const textEl = roleFlipper.querySelector('.role-text');
  let roleIdx = 0;
  setInterval(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleFlipper.classList.add('is-switching');
    setTimeout(() => {
      if (textEl) textEl.textContent = roles[roleIdx];
      roleFlipper.classList.remove('is-switching');
    }, 240);
  }, 2800);
}

// --------------------------------------------------------------------------
// 4. Mobile Navigation
// --------------------------------------------------------------------------
mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  const icon = mobileMenuBtn.querySelector('i');
  if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    const icon = mobileMenuBtn?.querySelector('i');
    if (icon) icon.className = 'fas fa-bars';
  });
});

// --------------------------------------------------------------------------
// 5. Scroll Reveal (Immediate Above-Fold + IntersectionObserver)
// --------------------------------------------------------------------------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
);

document.querySelectorAll('.skills-grid, .certificates-grid').forEach((grid) => {
  grid.querySelectorAll('.reveal').forEach((item, index) => {
    item.style.transitionDelay = `${Math.min((index % 3) * 65, 195)}ms`;
  });
});

document.querySelectorAll('.reveal').forEach((el) => {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight + 60) {
    el.classList.add('is-visible');
  } else {
    revealObserver.observe(el);
  }
});

// --------------------------------------------------------------------------
// 6. Sticky Story Timeline Active Tracker
// --------------------------------------------------------------------------
const storyYearEl = document.getElementById('storyYear');
const storyCounterEl = document.getElementById('storyCounter');
const timelineItems = document.querySelectorAll('.timeline-item');

if (timelineItems.length > 0) {
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          timelineItems.forEach((i) => i.classList.remove('is-active'));
          entry.target.classList.add('is-active');
          if (storyYearEl) storyYearEl.textContent = entry.target.getAttribute('data-year') || '2026';
          if (storyCounterEl) storyCounterEl.textContent = entry.target.getAttribute('data-idx') || '01 / 08';
        }
      });
    },
    { threshold: 0.55, rootMargin: '-15% 0px -35% 0px' }
  );
  timelineItems.forEach((item) => timelineObserver.observe(item));
}

// --------------------------------------------------------------------------
// 7. Stacked Project Filtering (Re-indexes Alternating Flip & Stack Offset)
// --------------------------------------------------------------------------
const filterButtons = document.querySelectorAll('.filter-btn');
const stackCards = document.querySelectorAll('.stack-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.getAttribute('data-filter');
    let visibleIndex = 0;
    stackCards.forEach((card) => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.style.setProperty('--i', String(visibleIndex));
        card.classList.toggle('flip', visibleIndex % 2 === 1);
        visibleIndex++;
      }
    });
  });
});

// --------------------------------------------------------------------------
// 8. Certificate Verification Modal
// --------------------------------------------------------------------------
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certClose = document.getElementById('certClose');

const modalCertTitle = document.getElementById('modalCertTitle');
const modalCertIssuer = document.getElementById('modalCertIssuer');
const modalCertSerial = document.getElementById('modalCertSerial');
const modalCertHash = document.getElementById('modalCertHash');
const modalCertDate = document.getElementById('modalCertDate');
const modalCertVerification = document.getElementById('modalCertVerification');

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (certModal && certModalImg) {
  document.querySelectorAll('.cert-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.cert-img');
      certModalImg.src = img?.src || '';
      if (modalCertTitle) modalCertTitle.textContent = card.querySelector('.cert-title')?.textContent || '-';
      if (modalCertIssuer) modalCertIssuer.textContent = card.querySelector('.cert-issuer')?.textContent || '-';
      if (modalCertSerial) modalCertSerial.textContent = card.getAttribute('data-serial') || '-';
      if (modalCertHash) modalCertHash.textContent = card.getAttribute('data-hash') || '-';
      if (modalCertDate) modalCertDate.textContent = card.getAttribute('data-date') || '-';
      if (modalCertVerification) modalCertVerification.textContent = card.getAttribute('data-verification') || '-';

      certModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  certClose?.addEventListener('click', closeCertModal);
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeCertModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('open')) {
      closeCertModal();
    }
  });
}

// --------------------------------------------------------------------------
// 9. Circular SVG Scroll-Progress Ring, Stacked Card Dimming & Back to Top
// --------------------------------------------------------------------------
const RING_CIRCUMFERENCE = 119.38;
let scrollTicking = false;

function updateScrollEffects() {
  const y = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;

  if (scrollRingFill) {
    scrollRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - progress));
  }
  scrollToTopBtn?.classList.toggle('show', y > 360);

  // Stacked Card Depth Dimming on desktop
  if (window.innerWidth > 980) {
    const visibleCards = Array.from(stackCards).filter((c) => c.style.display !== 'none');
    visibleCards.forEach((card, idx) => {
      const nextCard = visibleCards[idx + 1];
      if (nextCard) {
        const cardTop = card.getBoundingClientRect().top;
        const nextTop = nextCard.getBoundingClientRect().top;
        const overlap = Math.max(0, Math.min(1, (cardTop + 260 - nextTop) / 260));
        card.style.setProperty('--dim', (overlap * 0.24).toFixed(3));
        card.classList.toggle('is-tucked', overlap > 0.35);
      } else {
        card.style.setProperty('--dim', '0');
        card.classList.remove('is-tucked');
      }
    });
  }
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(updateScrollEffects);
}, { passive: true });

// --------------------------------------------------------------------------
// 9b. Magnetic Preview Cursor Pill on 3D Device Mockups
// --------------------------------------------------------------------------
if (previewCursor && !isTouch) {
  document.querySelectorAll('.device-stage').forEach((stage) => {
    stage.addEventListener('pointerenter', () => previewCursor.classList.add('is-visible'));
    stage.addEventListener('pointerleave', () => previewCursor.classList.remove('is-visible'));
    stage.addEventListener('pointermove', (e) => {
      previewCursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY - 18}px, 0) scale(1)`;
    });
  });
}

scrollToTopBtn?.addEventListener('click', () => {
  if (lenis) {
    lenis.scrollTo(0);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// --------------------------------------------------------------------------
// 10. Email Links: Copy Address + Show Toast Alongside mailto:
// --------------------------------------------------------------------------
let toastTimeout;
function showNotification(message) {
  const notification = document.getElementById('notification');
  if (!notification) return;
  notification.textContent = message;
  notification.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => notification.classList.remove('show'), 3600);
}

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener('click', () => {
    const email = link.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
    if (navigator.clipboard && email) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    showNotification(`Email copied: ${email}`);
  });
});
