/* Smart Travel & Money Transfer: shared interactions, dynamic animations & routing */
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

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const menuButton = document.getElementById('menuBtn');
  const navigation = document.getElementById('navLinks');
  const navProgress = document.getElementById('navProgress');
  const enquiryForm = document.getElementById('enquiryForm');
  const serviceSelect = document.getElementById('service');
  const formStatus = document.getElementById('formStatus');
  const whatsappFallback = document.getElementById('whatsappFallback');
  const backToTop = document.getElementById('backToTop');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  // Accessible mobile navigation drawer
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
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Highlight active navigation link for current dedicated page
  if (navigation) {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const normalizedPath = currentPath === '' ? 'index.html' : currentPath;
    navigation.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#') || href.startsWith('http')) return;
      const targetFile = href.split('#')[0].split('?')[0] || 'index.html';
      const matchesHome =
        (normalizedPath === 'index.html' || normalizedPath === '') &&
        (targetFile === 'index.html' || targetFile === './');
      const matchesExact =
        targetFile === normalizedPath ||
        targetFile.replace(/\.html$/, '') === normalizedPath.replace(/\.html$/, '');

      if (matchesHome || matchesExact) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  // Staggered scroll reveal using IntersectionObserver
  const revealSelectors =
    '.sectionhead, .gateway-card, .highlight-box, .servicecard, .aboutcopy, .aboutart, .milestone-card, .step, .leadership-card, .contactintro, .contactlink, .formbox, .ctabox, .rates-estimator, .rates-panel, .office-location, .immigration-promo-inner';
  const revealItems = [...document.querySelectorAll(revealSelectors)];

  if (revealItems.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('reveal-ready');
    revealItems.forEach((item) => {
      const parent = item.parentElement;
      if (parent) {
        const siblings = [...parent.children].filter((el) => el.matches(revealSelectors));
        const index = siblings.indexOf(item);
        if (index > 0) {
          item.style.setProperty('--reveal-delay', `${Math.min(index * 65, 390)}ms`);
        }
      }
      item.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // Interactive pointer parallax on hero and about visuals
  if (!prefersReducedMotion) {
    document.querySelectorAll('.hero-visual, .aboutart').forEach((stage) => {
      let frameId = null;
      stage.addEventListener('pointermove', (event) => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        const rect = stage.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        if (frameId) cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(() => {
          stage.style.setProperty('--tilt-x', `${(relX * 8).toFixed(2)}deg`);
          stage.style.setProperty('--tilt-y', `${(-relY * 8).toFixed(2)}deg`);
        });
      });

      stage.addEventListener('pointerleave', () => {
        if (frameId) cancelAnimationFrame(frameId);
        stage.style.setProperty('--tilt-x', '0deg');
        stage.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  // Services page interactive category filtering
  const filterTabs = [...document.querySelectorAll('.filter-tab[data-service-filter]')];
  const serviceCards = [...document.querySelectorAll('.servicecard[data-service-category]')];

  if (filterTabs.length && serviceCards.length) {
    const applyServiceFilter = (category) => {
      let delayIndex = 0;
      serviceCards.forEach((card) => {
        const categories = (card.dataset.serviceCategory || '').split(/\s+/);
        const matches = category === 'all' || categories.includes(category);
        card.classList.toggle('is-hidden', !matches);
        card.classList.remove('is-entering');
        if (matches) {
          card.style.animationDelay = `${Math.min(delayIndex * 45, 240)}ms`;
          // Trigger reflow cleanly so animation replays on tab switch
          void card.offsetWidth;
          card.classList.add('is-entering', 'is-visible');
          delayIndex += 1;
        }
      });

      filterTabs.forEach((tab) => {
        const active = tab.dataset.serviceFilter === category;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
    };

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyServiceFilter(tab.dataset.serviceFilter || 'all');
      });
    });
  }

  // Smooth scroll progress bar & back-to-top button visibility
  let scrollTicking = false;
  const updateScrollUI = () => {
    scrollTicking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 420);
    }
    if (navProgress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(scrollTop / scrollable, 0), 1) : 0;
      navProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Pre-select service on Contact page if ?service=... is provided
  if (serviceSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get('service');
    if (requestedService) {
      const matchingOption = [...serviceSelect.options].find(
        (opt) => opt.value.toLowerCase() === requestedService.toLowerCase() || opt.textContent.toLowerCase() === requestedService.toLowerCase()
      );
      if (matchingOption) {
        serviceSelect.value = matchingOption.value || matchingOption.textContent;
      }
    }
  }

  // Build WhatsApp message from validated enquiry form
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

      const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!whatsappWindow && whatsappFallback) {
        whatsappFallback.focus();
      }
    });
  }

  // Allow clicking anywhere on Mr. Ashish Khatri KC's card to open his portfolio page
  document.querySelectorAll('.leadership-card-link[data-href]').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      const targetUrl = card.getAttribute('data-href');
      if (targetUrl) window.location.href = targetUrl;
    });
  });
})();
