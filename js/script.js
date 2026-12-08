// ==========================================================================
// Apple Liquid Glass Portfolio Controller
// ==========================================================================

const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('i');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const scrollToTopBtn = document.getElementById('scrollToTop');

// --------------------------------------------------------------------------
// 1. Theme Persistence (Defaults to Apple Pro Dark Mode)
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

themeToggle?.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// --------------------------------------------------------------------------
// 2. Mobile Navigation
// --------------------------------------------------------------------------
mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  const icon = mobileMenuBtn.querySelector('i');
  if (icon) {
    icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
  }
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
// 3. Liquid Glass Specular Sheen Tracking (Desktop Pointer)
// --------------------------------------------------------------------------
const supportsHover = window.matchMedia('(hover: hover)').matches;
if (supportsHover) {
  document.querySelectorAll('.bento-card, .project-card, .skill-card, .stack-panel, .cert-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--gx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--gy', `${e.clientY - rect.top}px`);
    });
  });
}

// --------------------------------------------------------------------------
// 4. Staggered Liquid Scroll Reveal (IntersectionObserver)
// --------------------------------------------------------------------------
document.querySelectorAll('.projects-grid, .skills-grid, .certificates-grid, .bento-grid').forEach((grid) => {
  grid.querySelectorAll('.reveal').forEach((item, index) => {
    item.style.transitionDelay = `${Math.min((index % 3) * 70, 210)}ms`;
  });
});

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

document.querySelectorAll('.reveal').forEach((el) => {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight + 60) {
    el.classList.add('is-visible');
  } else {
    revealObserver.observe(el);
  }
});

// --------------------------------------------------------------------------
// 5. Project Filtering
// --------------------------------------------------------------------------
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.getAttribute('data-filter');
    let visibleIdx = 0;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.style.transitionDelay = `${Math.min((visibleIdx % 3) * 55, 165)}ms`;
        card.classList.add('is-visible');
        visibleIdx++;
      }
    });
  });
});

// --------------------------------------------------------------------------
// 6. Certificate Verification Modal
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
      const title = card.querySelector('.cert-title')?.textContent || '-';
      const issuer = card.querySelector('.cert-issuer')?.textContent || '-';

      certModalImg.src = img?.src || '';
      if (modalCertTitle) modalCertTitle.textContent = title;
      if (modalCertIssuer) modalCertIssuer.textContent = issuer;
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
// 7. Scroll Effects (Navbar Glass Elevation & Back to Top)
// --------------------------------------------------------------------------
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar?.classList.toggle('scrolled', y > 24);
  scrollToTopBtn?.classList.toggle('show', y > 360);
}, { passive: true });

scrollToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --------------------------------------------------------------------------
// 8. Email Links: Copy Address + Show Toast Alongside mailto:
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
