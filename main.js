/* ===========================
   ASAAD ESTATES — main.js
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Preloader ---- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 300);
  });
  // Fallback in case 'load' already fired or takes too long
  setTimeout(() => preloader && preloader.classList.add('hidden'), 2000);

  /* ---- Sticky navbar with blur on scroll ---- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinksList = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navbar.classList.toggle('menu-open');
  });

  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
    });
  });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');

  const setActiveLink = () => {
    let currentId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute('id');
      }
    });

    navLinksList.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ---- Scroll-fade animations ---- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    fadeEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: reveal everything immediately
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  /* ---- Stagger property card reveal ---- */
  document.querySelectorAll('.property-grid .property-card').forEach((card, i) => {
    card.style.transitionDelay = `${(i % 3) * 0.12}s`;
  });
  document.querySelectorAll('.why-grid .why-card').forEach((card, i) => {
    card.style.transitionDelay = `${(i % 3) * 0.1}s`;
  });

  /* ---- Contact form handling (front-end only) ---- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();

      if (!fullName || !email) {
        formNote.textContent = 'Please fill in your name and email to continue.';
        formNote.style.color = '#e07a5f';
        return;
      }

      formNote.textContent = `Thank you, ${fullName.split(' ')[0]}. Asaad's team will reach out within 24 hours.`;
      formNote.style.color = '#e8d5a0';
      contactForm.reset();
    });
  }

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
