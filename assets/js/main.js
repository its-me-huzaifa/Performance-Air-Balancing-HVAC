/* ===================================================
   Performance Air Balancing – Main JavaScript
   Navigation, FAQ, Animations, Form Handling
   =================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile Navigation ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav__link, .nav__dropdown-link');

  function openNav() {
    navToggle.classList.add('active');
    nav.classList.add('active');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    navToggle.classList.remove('active');
    nav.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      nav.classList.contains('active') ? closeNav() : openNav();
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeNav);
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768) closeNav();
    });
  });

  /* Mobile dropdown toggle */
  const dropdownParents = document.querySelectorAll('.nav__item--has-dropdown');
  dropdownParents.forEach(function (item) {
    item.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        const dropdown = this.querySelector('.nav__dropdown');
        if (dropdown && e.target.classList.contains('nav__link')) {
          e.preventDefault();
          this.classList.toggle('active');
        }
      }
    });
  });

  /* ---------- Sticky Header Shadow ---------- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (header) {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.12)';
      } else {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
      }
    }
  });

  /* ---------- Scroll to Top ---------- */
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', function () {
        const isActive = item.classList.contains('active');

        // Close all others
        faqItems.forEach(function (otherItem) {
          otherItem.classList.remove('active');
        });

        // Toggle current
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  /* ---------- Scroll Animations ---------- */
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback for older browsers
    animatedElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- Contact Form (basic client-side validation) ---------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('form-name');
      const phone = document.getElementById('form-phone');
      const service = document.getElementById('form-service');
      const message = document.getElementById('form-message');
      let isValid = true;

      // Simple validation
      [name, phone, service, message].forEach(function (field) {
        if (field && !field.value.trim()) {
          field.style.borderColor = '#e74c3c';
          isValid = false;
        } else if (field) {
          field.style.borderColor = '';
        }
      });

      if (isValid) {
        // Show success message
        const formWrapper = contactForm.parentElement;
        contactForm.style.display = 'none';

        const success = document.createElement('div');
        success.className = 'form-success';
        success.innerHTML = '<div style="text-align:center;padding:3rem 1rem;">' +
          '<div style="font-size:3rem;margin-bottom:1rem;">✅</div>' +
          '<h3>Thank You!</h3>' +
          '<p style="color:#666;">Your message has been received. We\'ll get back to you within 1 business hour.</p>' +
          '<a href="tel:+17276376121" class="btn btn--primary" style="margin-top:1rem;">📞 Call Now: (727) 637-6121</a>' +
          '</div>';
        formWrapper.appendChild(success);
      }
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Phone number formatting (visual) ---------- */
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(function (link) {
    link.setAttribute('aria-label', 'Call Performance Air Balancing');
  });

});
