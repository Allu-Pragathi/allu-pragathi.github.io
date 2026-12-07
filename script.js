const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

function setTheme(theme) {
  root.dataset.theme = theme;
  try { localStorage.setItem('allu-portfolio-theme', theme); } catch (_) {}
  const light = theme === 'light';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeToggle.innerHTML = (light ? '◑' : '◐') + ' <span>Theme</span>';
}

try {
  const savedTheme = localStorage.getItem('allu-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
  else setTheme('dark');
} catch (_) { setTheme('dark'); }

themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mainNav.classList.toggle('open', open);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  });
});

const filterButtons = document.querySelectorAll('.filter-button');
const projects = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projects.forEach((card) => {
      const tags = card.dataset.tags.split(' ');
      card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
    });
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const progress = document.getElementById('scroll-progress');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = percent + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Give the featured reports a gentle 3D response on mouse/trackpad devices.
const tiltEnabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (tiltEnabled) {
  document.querySelectorAll('.project-card, .hero-stage').forEach((surface) => {
    let pendingFrame = 0;
    const resetTilt = () => {
      if (pendingFrame) cancelAnimationFrame(pendingFrame);
      surface.style.setProperty('--tilt-x', '0deg');
      surface.style.setProperty('--tilt-y', '0deg');
      surface.style.setProperty('--pointer-x', '50%');
      surface.style.setProperty('--pointer-y', '50%');
      surface.style.setProperty('--shine', '0');
    };
    surface.addEventListener('pointermove', (event) => {
      if (pendingFrame) cancelAnimationFrame(pendingFrame);
      pendingFrame = requestAnimationFrame(() => {
        const rect = surface.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        surface.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
        surface.style.setProperty('--tilt-y', `${(x - 0.5) * 8}deg`);
        surface.style.setProperty('--pointer-x', `${x * 100}%`);
        surface.style.setProperty('--pointer-y', `${y * 100}%`);
        surface.style.setProperty('--shine', '1');
      });
    }, { passive: true });
    surface.addEventListener('pointerleave', resetTilt, { passive: true });
    surface.addEventListener('pointercancel', resetTilt, { passive: true });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

// Keep the hero showcase user-controlled: buttons, dots, or left/right arrows.
const showcase = document.getElementById('portfolio-showcase');
if (showcase) {
  const slides = Array.from(showcase.querySelectorAll('[data-stage-slide]'));
  const slideDots = Array.from(showcase.querySelectorAll('[data-stage-go]'));
  const slideCount = showcase.querySelector('[data-stage-count]');
  let activeSlide = 0;
  let autoplayTimer = null;
  const autoplayAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const showSlide = (nextIndex) => {
    activeSlide = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const active = index === activeSlide;
      slide.hidden = !active;
      slide.setAttribute('aria-label', `Slide ${index + 1} of ${slides.length}: ${slide.dataset.title}`);
    });
    slideDots.forEach((dot, index) => {
      const active = index === activeSlide;
      dot.classList.toggle('active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    slideCount.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  const stopAutoplay = () => {
    if (autoplayTimer !== null) window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  };
  const startAutoplay = () => {
    if (!autoplayAllowed || autoplayTimer !== null) return;
    autoplayTimer = window.setInterval(() => showSlide(activeSlide + 1), 4200);
  };
  showcase.querySelector('[data-stage-prev]').addEventListener('click', () => showSlide(activeSlide - 1));
  showcase.querySelector('[data-stage-next]').addEventListener('click', () => showSlide(activeSlide + 1));
  slideDots.forEach((dot) => dot.addEventListener('click', () => showSlide(Number(dot.dataset.stageGo))));
  showcase.addEventListener('pointerenter', startAutoplay);
  showcase.addEventListener('pointerleave', stopAutoplay);
  showcase.addEventListener('focusin', stopAutoplay);
  showcase.addEventListener('focusout', (event) => {
    if (!showcase.contains(event.relatedTarget) && showcase.matches(':hover')) startAutoplay();
  });
  showcase.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(activeSlide - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(activeSlide + 1); }
  });
  showSlide(0);
}

