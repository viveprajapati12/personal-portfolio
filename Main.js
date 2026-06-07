/* =============================================
   VIVEK PRAJAPATI — PORTFOLIO JS
   Clean, minimal, no gimmicks
   ============================================= */

/* ---- CURSOR — removed, using default browser cursor ---- */

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 48);
window.addEventListener('scroll', onScroll, { passive: true });

/* ---- HAMBURGER ---- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

window.closeMobile = () => {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
};

/* ---- TYPING EFFECT ---- */
const typingEl   = document.getElementById('typingTag');
const typingText = '// Available for SDE Internship — Ghaziabad, India';
let ti = 0;

function typeNext() {
  if (ti <= typingText.length) {
    typingEl.textContent = typingText.slice(0, ti++);
    setTimeout(typeNext, ti < 5 ? 0 : 38);
  }
}
setTimeout(typeNext, 600);

/* ---- ROLE CYCLE ---- */
const roles  = ['Software Developer','Java Programmer','DSA Enthusiast','Problem Solver','Web Builder'];
let ri = 0;
const roleEl = document.getElementById('roleCycle');

setInterval(() => {
  roleEl.style.opacity   = '0';
  roleEl.style.transform = 'translateY(-6px)';
  setTimeout(() => {
    ri = (ri + 1) % roles.length;
    roleEl.textContent     = roles[ri];
    roleEl.style.opacity   = '1';
    roleEl.style.transform = 'translateY(0)';
  }, 260);
}, 2800);

/* ---- SCROLL REVEAL ---- */
const revealTargets = document.querySelectorAll(
  '.section-title, .about-text, .about-edu, .edu-card, ' +
  '.skill-group, .dsa-progress, .project-card, ' +
  '.cert-card, .achievement-item, .course-tag, .contact-card'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => revealObs.observe(el));

/* ---- PROGRESS BAR ---- */
const bar = document.querySelector('.progress-fill');
if (bar) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      bar.style.width = bar.dataset.width + '%';
    }
  }, { threshold: 0.5 }).observe(bar);
}

/* ---- ACTIVE NAV LINK ---- */
const sectionEls = document.querySelectorAll('section[id]');
const navAs      = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  sectionEls.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) cur = s.id;
  });
  navAs.forEach(a => {
    const active = a.getAttribute('href') === '#' + cur;
    a.style.color = active ? 'var(--accent)' : '';
  });
}, { passive: true });