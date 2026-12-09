/* Smart Travel & Money Transfer: site interactions */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '351920100670';
  const CREATIVE_WHATSAPP_NUMBER = '351920050017';
  const CREATIVE_SERVICES = new Set([
    'Graphic designing',
    'Photography',
    'Videography',
    'Website development',
    'Creative studio (Photo, Video, Design & Web)'
  ]);
  const menuButton = document.getElementById('menuBtn');
  const navigation = document.getElementById('navLinks');
  const enquiryForm = document.getElementById('enquiryForm');
  const formStatus = document.getElementById('formStatus');
  const whatsappFallback = document.getElementById('whatsappFallback');
  const backToTop = document.getElementById('backToTop');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  // Accessible mobile navigation.
  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.textContent = '☰';
  };

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = isOpen ? '×' : '☰';
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!navigation.classList.contains('open')) return;
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Highlight the navigation item for the section currently in view.
  const sectionLinks = [...document.querySelectorAll('#navLinks a[href^="#"]')];
  const pageSections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && pageSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    pageSections.forEach((section) => sectionObserver.observe(section));
  }

  // Gentle reveal effects, with a safe fallback for older browsers.
  const revealItems = document.querySelectorAll(
    '.sectionhead, .servicecard, .aboutcopy, .aboutart, .step, .leadership-card, .contactintro, .formbox, .ctabox'
  );
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reveal-ready');
    revealItems.forEach((item) => item.classList.add('reveal'));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // Show the back-to-top button after the visitor scrolls.
  const updateBackToTop = () => {
    if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Build a WhatsApp message from the validated enquiry form.
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;

      const formData = new FormData(enquiryForm);
      const name = String(formData.get('name') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const customerMessage = String(formData.get('message') || '').trim();

      const message = [
        'Hello Smart Travel & Money Transfer,',
        '',
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Service required: ${service}`,
        `Message: ${customerMessage || 'I would like more information about this service.'}`
      ].join('\n');

      const targetWhatsapp = CREATIVE_SERVICES.has(service) ? CREATIVE_WHATSAPP_NUMBER : WHATSAPP_NUMBER;
      const whatsappUrl = `https://wa.me/${targetWhatsapp}?text=${encodeURIComponent(message)}`;
      if (whatsappFallback) whatsappFallback.href = whatsappUrl;
      if (formStatus) formStatus.classList.add('is-visible');

      // Open in a new tab directly from the user's submit action.
      const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!whatsappWindow) {
        // The visible fallback link remains available if the browser blocks pop-ups.
        if (whatsappFallback) whatsappFallback.focus();
      }
    });
  }

  // Allow clicking anywhere on Mr. Ashish Khatri KC's card to open his portfolio page.
  document.querySelectorAll('.leadership-card-link[data-href]').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      const targetUrl = card.getAttribute('data-href');
      if (targetUrl) window.location.href = targetUrl;
    });
  });
})();
