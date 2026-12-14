// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const primaryNav = document.querySelector('.primary-nav');

function setNav(open) {
  primaryNav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
  setNav(!primaryNav.classList.contains('open'));
});

primaryNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setNav(false));
});

// Close menu on Escape, on outside click, and when resizing to desktop
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setNav(false);
});
document.addEventListener('click', e => {
  if (!e.target.closest('.site-header')) setNav(false);
});
window.matchMedia('(min-width: 821px)').addEventListener('change', e => {
  if (e.matches) setNav(false);
});

// Active section highlight in nav
const sections = document.querySelectorAll('main .section, .hero');
const navLinks = document.querySelectorAll('.primary-nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.primary-nav a[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(section => observer.observe(section));
