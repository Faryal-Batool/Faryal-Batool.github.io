const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));



document.addEventListener("DOMContentLoaded", () => {
  const gifSlots = [
    {
      selector: '[data-gif-slot="quadcopter-nmpc"]',
      src: 'assets/media/quadcopter-nmpc.gif'
    },
    {
      selector: '[data-gif-slot="rrt-family"]',
      src: 'assets/media/rrt-family.gif'
    }
  ];

  gifSlots.forEach(({ selector, src }) => {
    const img = document.querySelector(selector);
    if (!img) return;

    const tester = new Image();
    tester.onload = () => {
      img.src = src;
      img.removeAttribute("data-awaiting-gif");
    };
    tester.src = src + "?v=" + Date.now();
  });
});