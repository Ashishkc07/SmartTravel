/* Smart Travel & Money Transfer: shared interactions, dynamic animations & routing */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '351920100670';
  const CREATIVE_WHATSAPP_NUMBER = '351920050017';
  const BUSINESS_EMAIL = 'importancianotoria@gmail.com';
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
    '.sectionhead, .flight-panel, .gateway-card, .review-card, .booking-faq-wrap, .highlight-box, .servicecard, .aboutcopy, .aboutart, .milestone-card, .step, .leadership-card, .contactintro, .contactlink, .formbox, .ctabox, .rates-estimator, .rates-panel, .office-location, .immigration-promo-inner, .converter-today-bar, .converter-card, .converter-promo-card';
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

  // Home page client reviews category filtering & translation toggle
  const reviewTabs = [...document.querySelectorAll('.filter-tab[data-review-filter]')];
  const reviewCards = [...document.querySelectorAll('.review-card[data-review-category]')];

  if (reviewTabs.length && reviewCards.length) {
    const applyReviewFilter = (category) => {
      let delayIndex = 0;
      reviewCards.forEach((card) => {
        const categories = (card.dataset.reviewCategory || '').split(/\s+/);
        const matches = category === 'all' || categories.includes(category);
        card.classList.toggle('is-hidden', !matches);
        card.classList.remove('is-entering');
        if (matches) {
          card.style.animationDelay = `${Math.min(delayIndex * 45, 240)}ms`;
          void card.offsetWidth;
          card.classList.add('is-entering', 'is-visible');
          delayIndex += 1;
        }
      });

      reviewTabs.forEach((tab) => {
        const active = tab.dataset.reviewFilter === category;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
    };

    reviewTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyReviewFilter(tab.dataset.reviewFilter || 'all');
      });
    });
  }

  document.querySelectorAll('.review-translate-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.review-card');
      const translation = card ? card.querySelector('.review-translation') : null;
      if (!translation) return;
      const isHidden = translation.hidden;
      translation.hidden = !isHidden;
      btn.setAttribute('aria-expanded', String(isHidden));
      btn.textContent = isHidden ? 'Hide English translation' : 'View English translation';
    });
  });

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

  const openWhatsappLink = (url) => {
    const tempLink = document.createElement('a');
    tempLink.href = url;
    tempLink.target = '_blank';
    tempLink.rel = 'noopener noreferrer';
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
  };

  // Home page flight inquiry form -> WhatsApp
  const flightForm = document.getElementById('flightInquiryForm');
  if (flightForm) {
    const tripInput = document.getElementById('flightTripType');
    const tripTabs = [...document.querySelectorAll('.trip-tab[data-trip-type]')];
    const fromInput = document.getElementById('flightFrom');
    const toInput = document.getElementById('flightTo');
    const swapBtn = document.getElementById('swapRouteBtn');
    const departInput = document.getElementById('flightDepartDate');
    const returnWrap = document.getElementById('flightReturnWrap');
    const returnInput = document.getElementById('flightReturnDate');
    const adultsInput = document.getElementById('flightAdults');
    const kidsInput = document.getElementById('flightKids');
    const kidsAgesBox = document.getElementById('kidsAgesBox');
    const kidsAgesGrid = document.getElementById('flightKidsAgesGrid');
    const flightStatus = document.getElementById('flightFormStatus');
    const flightSummaryPreview = document.getElementById('flightSummaryPreview');
    const flightFallback = document.getElementById('flightWhatsappFallback');
    const copyFlightBtn = document.getElementById('copyFlightBtn');
    let lastFlightMessage = '';

    const todayISO = new Date().toISOString().split('T')[0];
    if (departInput) departInput.min = todayISO;
    if (returnInput) returnInput.min = todayISO;

    if (departInput && returnInput) {
      departInput.addEventListener('change', () => {
        if (departInput.value) {
          returnInput.min = departInput.value;
          if (returnInput.value && returnInput.value < departInput.value) {
            returnInput.value = departInput.value;
          }
        }
      });
    }

    const syncTripType = (type) => {
      if (tripInput) tripInput.value = type;
      tripTabs.forEach((tab) => {
        const active = tab.dataset.tripType === type;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      const isOneWay = type === 'One-way';
      if (returnWrap) {
        returnWrap.hidden = isOneWay;
        returnWrap.classList.toggle('is-disabled', isOneWay);
      }
      if (returnInput) {
        returnInput.disabled = isOneWay;
        if (isOneWay) returnInput.value = '';
      }
    };

    tripTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        syncTripType(tab.dataset.tripType || 'Round-trip');
      });
    });

    if (swapBtn && fromInput && toInput) {
      swapBtn.addEventListener('click', () => {
        const currentFrom = fromInput.value;
        fromInput.value = toInput.value;
        toInput.value = currentFrom;
      });
    }

    const renderKidsAgeFields = () => {
      if (!kidsInput || !kidsAgesBox || !kidsAgesGrid) return;
      const count = Math.max(0, Math.min(10, parseInt(kidsInput.value || '0', 10) || 0));
      const existingValues = [...kidsAgesGrid.querySelectorAll('select')].map((sel) => sel.value);
      kidsAgesGrid.innerHTML = '';

      if (count === 0) {
        kidsAgesBox.hidden = true;
        return;
      }

      kidsAgesBox.hidden = false;
      const ageOptions = [
        { value: 'Under 2 yrs (Infant)', label: 'Under 2 yrs (Infant)' },
        ...Array.from({ length: 10 }, (_, idx) => {
          const age = idx + 2;
          return { value: `${age} yrs`, label: `${age} yrs` };
        })
      ];

      for (let i = 0; i < count; i += 1) {
        const field = document.createElement('div');
        field.className = 'field';
        const selectId = `kidAge_${i + 1}`;

        const label = document.createElement('label');
        label.setAttribute('for', selectId);
        label.textContent = `CHILD ${i + 1} AGE`;

        const select = document.createElement('select');
        select.id = selectId;
        select.name = `kidAge_${i + 1}`;
        select.required = true;

        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = 'Select age';
        select.appendChild(placeholder);

        ageOptions.forEach((optData) => {
          const opt = document.createElement('option');
          opt.value = optData.value;
          opt.textContent = optData.label;
          select.appendChild(opt);
        });

        if (existingValues[i]) {
          select.value = existingValues[i];
        }

        field.append(label, select);
        kidsAgesGrid.appendChild(field);
      }
    };

    if (kidsInput) {
      kidsInput.addEventListener('input', renderKidsAgeFields);
      kidsInput.addEventListener('change', renderKidsAgeFields);
      renderKidsAgeFields();
    }

    const flightStatusTitle = document.getElementById('flightStatusTitle');
    const flightSubmitBtn = document.getElementById('flightSubmitBtn');

    if (copyFlightBtn) {
      copyFlightBtn.addEventListener('click', async () => {
        if (!lastFlightMessage) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(lastFlightMessage);
            copyFlightBtn.textContent = 'Copied ✓';
            setTimeout(() => {
              copyFlightBtn.textContent = 'Copy Flight Details';
            }, 2200);
          }
        } catch (_err) {
          copyFlightBtn.textContent = 'Copy manually above';
        }
      });
    }

    flightForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!flightForm.reportValidity()) return;

      const tripType = tripInput ? tripInput.value : 'Round-trip';
      const from = (fromInput?.value || '').trim();
      const to = (toInput?.value || '').trim();
      const departDate = departInput?.value || '';
      const returnDate = returnInput && !returnInput.disabled ? returnInput.value : '';
      const adults = Math.max(1, parseInt(adultsInput?.value || '1', 10) || 1);
      const kids = Math.max(0, parseInt(kidsInput?.value || '0', 10) || 0);
      const kidAges = kidsAgesGrid
        ? [...kidsAgesGrid.querySelectorAll('select')].map((sel, idx) => `Child ${idx + 1}: ${sel.value}`)
        : [];
      const name = (document.getElementById('flightName')?.value || '').trim();
      const phone = (document.getElementById('flightPhone')?.value || '').trim();
      const notes = (document.getElementById('flightNotes')?.value || '').trim();

      const passengerSummary =
        kids > 0
          ? `${adults} Adult${adults > 1 ? 's' : ''}, ${kids} Kid${kids > 1 ? 's' : ''} (${kidAges.join(', ')})`
          : `${adults} Adult${adults > 1 ? 's' : ''}, 0 Kids`;

      const lines = [
        'Hello Smart Travel & Money Transfer,',
        '',
        'Flight Inquiry Details:',
        `Trip Type: ${tripType}`,
        `From: ${from}`,
        `To: ${to}`,
        `Departure Date: ${departDate}`
      ];

      if (returnDate) lines.push(`Return Date: ${returnDate}`);
      lines.push(`Passengers: ${passengerSummary}`);
      lines.push(`Name: ${name}`);
      lines.push(`Phone / WhatsApp: ${phone}`);
      if (notes) lines.push(`Preferences / Notes: ${notes}`);

      lastFlightMessage = lines.join('\n');
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastFlightMessage)}`;
      const emailUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(`Flight Quote Inquiry: ${from} to ${to}`)}&body=${encodeURIComponent(lastFlightMessage)}`;
      const flightEmailFallback = document.getElementById('flightEmailFallback');
      if (flightSummaryPreview) flightSummaryPreview.textContent = lastFlightMessage;
      if (flightFallback) flightFallback.href = whatsappUrl;
      if (flightEmailFallback) flightEmailFallback.href = emailUrl;
      if (flightStatus) {
        flightStatus.classList.add('is-visible');
        flightStatus.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      }
      openWhatsappLink(whatsappUrl);
    });
  }

  // Build WhatsApp message from validated enquiry form (Contact page)
  if (enquiryForm) {
    const enquirySummaryPreview = document.getElementById('enquirySummaryPreview');
    const copyEnquiryBtn = document.getElementById('copyEnquiryBtn');
    let lastEnquiryMessage = '';

    if (copyEnquiryBtn) {
      copyEnquiryBtn.addEventListener('click', async () => {
        if (!lastEnquiryMessage) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(lastEnquiryMessage);
            copyEnquiryBtn.textContent = 'Copied ✓';
            setTimeout(() => {
              copyEnquiryBtn.textContent = 'Copy Message';
            }, 2200);
          }
        } catch (_err) {
          copyEnquiryBtn.textContent = 'Copy manually above';
        }
      });
    }

    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;

      const formData = new FormData(enquiryForm);
      const name = String(formData.get('name') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const customerMessage = String(formData.get('message') || '').trim();

      lastEnquiryMessage = [
        'Hello Smart Travel & Money Transfer,',
        '',
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Service required: ${service}`,
        `Message: ${customerMessage || 'I would like more information about this service.'}`
      ].join('\n');

      const targetWhatsapp = CREATIVE_SERVICES.has(service) ? CREATIVE_WHATSAPP_NUMBER : WHATSAPP_NUMBER;
      const whatsappUrl = `https://wa.me/${targetWhatsapp}?text=${encodeURIComponent(lastEnquiryMessage)}`;
      const emailUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(`Smart Travel Enquiry: ${service || 'General'}`)}&body=${encodeURIComponent(lastEnquiryMessage)}`;
      const enquiryEmailFallback = document.getElementById('enquiryEmailFallback');
      if (enquirySummaryPreview) enquirySummaryPreview.textContent = lastEnquiryMessage;
      if (whatsappFallback) whatsappFallback.href = whatsappUrl;
      if (enquiryEmailFallback) enquiryEmailFallback.href = emailUrl;
      if (formStatus) {
        formStatus.classList.add('is-visible');
        formStatus.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      }

      openWhatsappLink(whatsappUrl);
    });
  }

  // Home page Booking Flights & Transfers FAQ + International Corridors accordion
  document.querySelectorAll('.faq-trigger, .faq-sites-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('aria-controls');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  // Prefill Flight Inquiry form when user clicks a popular route inside International Corridors
  document.querySelectorAll('.faq-route-btn[data-route-from][data-route-to]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fromField = document.getElementById('flightFrom');
      const toField = document.getElementById('flightTo');
      const departField = document.getElementById('flightDepartDate');
      const inquirySection = document.getElementById('flight-inquiry');
      if (fromField) fromField.value = btn.dataset.routeFrom || '';
      if (toField) toField.value = btn.dataset.routeTo || '';
      if (inquirySection) {
        inquirySection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      if (departField) {
        setTimeout(() => departField.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 350);
      }
    });
  });

  // Allow clicking anywhere on Mr. Ashish Khatri KC's card to open his portfolio page
  document.querySelectorAll('.leadership-card-link[data-href]').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      const targetUrl = card.getAttribute('data-href');
      if (targetUrl) window.location.href = targetUrl;
    });
  });
})();
