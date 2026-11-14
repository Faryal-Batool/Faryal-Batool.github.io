document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
const moreMenu = document.querySelector('.nav-more');

function closeNavigation() {
  nav?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  if (moreMenu) moreMenu.open = false;
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (moreMenu?.open) {
      moreMenu.open = false;
      moreMenu.querySelector('summary').focus();
    } else if (nav.classList.contains('open')) {
      closeNavigation();
      menuButton.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-wrap')) closeNavigation();
  });
  window.matchMedia('(max-width: 1050px)').addEventListener('change', closeNavigation);
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

const mediaToggle = document.getElementById('media-toggle');
const videos = document.querySelectorAll('.project-media video');
const animatedImages = document.querySelectorAll('img[data-still-src]');
animatedImages.forEach((img) => { img.dataset.animatedSrc = img.getAttribute('src'); });
let demonstrationsPaused = reducedMotion.matches;

function updateDemonstrations() {
  videos.forEach((video) => {
    if (demonstrationsPaused) {
      video.autoplay = false;
      video.pause();
    } else {
      video.autoplay = true;
      video.play().catch(() => { /* Native controls remain available. */ });
    }
  });
  animatedImages.forEach((img) => {
    img.src = demonstrationsPaused ? img.dataset.stillSrc : img.dataset.animatedSrc;
  });
  if (mediaToggle) {
    mediaToggle.setAttribute('aria-pressed', String(demonstrationsPaused));
    mediaToggle.textContent = demonstrationsPaused ? 'Play demonstrations' : 'Pause demonstrations';
  }
}

if (mediaToggle) {
  mediaToggle.hidden = false;
  mediaToggle.addEventListener('click', () => {
    demonstrationsPaused = !demonstrationsPaused;
    updateDemonstrations();
  });
}
reducedMotion.addEventListener('change', () => {
  demonstrationsPaused = reducedMotion.matches;
  revealElements.forEach((element) => element.classList.add('visible'));
  updateDemonstrations();
});
updateDemonstrations();
