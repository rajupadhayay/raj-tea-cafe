/* =============================================
   RAJ TEA CAFE — script.js
   ============================================= */

/* ---------- 1. Navbar: shrink on scroll + hide/show ---------- */
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;

  // Shrink effect
  if (current > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Hide on scroll down, show on scroll up
  if (current > lastScroll && current > 120) {
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }

  lastScroll = current <= 0 ? 0 : current;
});

/* ---------- 2. Active nav link highlight on scroll ---------- */
const sections = document.querySelectorAll('section[id], .home[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(sec => sectionObserver.observe(sec));

/* ---------- 3. Scroll reveal animations ---------- */
const revealElements = document.querySelectorAll(
  '.card, .about-text, .aboutus img, .menu-box, #contactus p, #contactus h2'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((el, i) => {
  el.classList.add('reveal-hidden');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* ---------- 4. Hamburger menu for mobile ---------- */
// Inject hamburger button dynamically
const hamburger = document.createElement('button');
hamburger.className = 'hamburger';
hamburger.setAttribute('aria-label', 'Toggle menu');
hamburger.innerHTML = `
  <span></span>
  <span></span>
  <span></span>
`;
navbar.appendChild(hamburger);

const navMenu = document.getElementById('navmenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ---------- 5. Smooth scroll with offset for sticky navbar ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---------- 6. Back-to-top button ---------- */
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.innerHTML = '&#8679;';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- 7. Card tilt on mouse move ---------- */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ---------- 8. Inject required CSS additions ---------- */
const style = document.createElement('style');
style.textContent = `
  /* Navbar scroll states */
  .navbar {
    transition: padding 0.3s ease, background 0.3s ease, transform 0.35s ease;
  }
  .navbar.scrolled {
    padding-top: 8px;
    padding-bottom: 8px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.35);
  }
  .navbar.hidden {
    transform: translateY(-100%);
  }

  /* Active nav link */
  .nav-menu a.active {
    color: #e8a020;
  }
  .nav-menu a.active::after {
    width: 100%;
  }

  /* Scroll reveal */
  .reveal-hidden {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .revealed {
    opacity: 1;
    transform: translateY(0);
  }

  /* Hamburger button */
  .hamburger {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 28px;
    height: 20px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    z-index: 200;
  }
  .hamburger span {
    display: block;
    height: 2.5px;
    width: 100%;
    background: #fdf6ec;
    border-radius: 4px;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(8.75px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: translateY(-8.75px) rotate(-45deg); }

  /* Back to top button */
  .back-to-top {
    position: fixed;
    bottom: 36px;
    right: 32px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #e8a020;
    color: #3b1f0e;
    font-size: 1.6rem;
    font-weight: 700;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 18px rgba(232,160,32,0.45);
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s ease;
    z-index: 999;
    line-height: 1;
  }
  .back-to-top.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .back-to-top:hover {
    background: #c1521a;
    color: #fff;
  }

  /* Card smooth transform transition on leave */
  .card {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  /* Mobile nav open state */
  @media (max-width: 768px) {
    .hamburger { display: flex; }

    .nav-menu {
      position: fixed;
      top: 0; left: 0;
      width: 100%;
      height: 100vh;
      background: #3b1f0e;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 36px;
      transform: translateX(-100%);
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
      z-index: 100;
    }
    .nav-menu.open {
      transform: translateX(0);
    }
    .nav-menu a {
      font-size: 1.4rem;
    }
  }
`;
document.head.appendChild(style);