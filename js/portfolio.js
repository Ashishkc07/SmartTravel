(() => {
  'use strict';

  const WORKS = {
    'visiting-card-aks': {
      title: 'AKS Visuals — Creative Director Visiting Card',
      meta: 'Visiting Card · Print & Brand Identity · Front & Back',
      description:
        'Double-sided business card crafted for Mr. Ashish Khatri KC featuring the sculpted silver AKS monogram on the reverse face and clean service & contact typography on the front.',
      lightSurface: false,
      faces: {
        front: {
          src: '/assets/aistudio/Ashish_Front_Design_34a49683.jpg',
          alt: 'AKS Visuals Visiting Card Front Design'
        },
        back: {
          src: '/assets/aistudio/Ashish_Back_Design_c9914d1b.jpg',
          alt: 'AKS Visuals Visiting Card Back Design for Ashish Khatri KC'
        }
      }
    },
    'logo-smart-travel': {
      title: 'Smart Travel & Money Transfer — Official Brand Logo',
      meta: 'Logo Design · Corporate Identity',
      description:
        'Primary company logotype and emblem uniting bold navy letterforms, an ascending aircraft arc, and a custom globe symbol across web, signage, and stationery.',
      lightSurface: true,
      src: '/assets/aistudio/Logo_without_background_copy_f20297df.jpg',
      alt: 'Smart Travel and Money Transfer official logo'
    },
    'logo-aks': {
      title: 'AKS Photography & Videography — Studio Monogram',
      meta: 'Logo Design · Studio Monogram',
      description:
        'Custom geometric monogram in obsidian black and warm gold paired with clean serif sub-branding for photography and videography production.',
      lightSurface: true,
      src: '/assets/aistudio/Ashish_Logo_f32cf644.jpg',
      alt: 'AKS Photography and Videography monogram logo'
    },
    'social-nvidia': {
      title: 'NVIDIA Breaking News — Facebook Post Design',
      meta: 'Facebook Post · Editorial Social Graphic',
      description:
        'High-contrast Facebook feed post built for immediate readability on mobile screens, pairing isolated subject compositing with bold headline color accents.',
      lightSurface: false,
      src: '/assets/aistudio/NVIDIA_260029f0.jpg',
      alt: 'NVIDIA Breaking News social media post graphic'
    },
    'photo-outdoor-portrait': {
      title: 'Outdoor Floral Portrait — Natural Light & Retouching',
      meta: 'Photography · Portrait & Color Grading',
      description:
        'Natural-light outdoor portrait captured against rich crimson and magenta garden foliage with balanced skin tones and atmospheric depth.',
      lightSurface: false,
      src: '/assets/aistudio/Salina_Edited_7360134d.jpg',
      alt: 'Outdoor portrait photography with color grading'
    },
    'photo-studio-portrait': {
      title: 'Studio Executive Portrait — Key-Lit Headshot',
      meta: 'Photography · Commercial Studio Portrait',
      description:
        'Controlled dark-backdrop commercial portrait using soft directional key lighting to preserve natural skin detail and sharp edge separation.',
      lightSurface: false,
      src: '/assets/aistudio/Ashish_Professional_Photo_f1a06f9b.jpg',
      alt: 'Commercial studio portrait by Ashish KC Photography'
    },
    'web-smart-travel': {
      title: 'Smart Travel & Money Transfer — Web Platform',
      meta: 'Website Developed · Full-Stack Web App',
      description:
        'Complete company website built with live Supabase EUR exchange rates, travel & creative studio service pages, Google Maps office embed, and instant WhatsApp enquiry generation.',
      liveHref: 'index.html',
      liveLabel: 'Open Live Website ↗',
      webMock: {
        url: 'smarttravel.pt',
        theme: 'navy',
        kicker: 'SMART TRAVEL & MONEY TRANSFER',
        headline: 'Travel assistance, money transfer & creative studio in Lisbon.',
        highlights: ['Live EUR Rates', '10 Services', 'WhatsApp Desk']
      }
    },
    'web-immigration-hub': {
      title: 'Portugal Immigration Hub — Trilingual Portal',
      meta: 'Website Developed · English · नेपाली · Português',
      description:
        'Multilingual immigration information hub allowing visitors to switch languages between English, Nepali, and Portuguese, filter AIMA categories, and search guides instantly.',
      liveHref: 'immigration.html',
      liveLabel: 'Open Live Portal ↗',
      webMock: {
        url: 'smarttravel.pt/immigration',
        theme: 'teal',
        kicker: 'PORTUGAL IMMIGRATION HUB',
        headline: 'AIMA updates & residence guides across three languages.',
        highlights: ['English', 'नेपाली', 'Português']
      }
    }
  };

  const menuBtn = document.getElementById('portfolioMenuBtn');
  const nav = document.getElementById('portfolioNav');
  const filterButtons = [...document.querySelectorAll('.filter-btn')];
  const jumpButtons = [...document.querySelectorAll('[data-jump-filter]')];
  const cards = [...document.querySelectorAll('.work-card')];
  const workCount = document.getElementById('workCount');

  const lightbox = document.getElementById('lightbox');
  const lightboxMedia = document.getElementById('lightboxMedia');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxFaceSwitch = document.getElementById('lightboxFaceSwitch');
  const lightboxLiveLink = document.getElementById('lightboxLiveLink');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeFilter = 'all';
  let currentWorkId = null;
  let currentFace = 'front';
  let lastTriggerEl = null;

  // Mobile navigation menu
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  // Category filtering
  const applyFilter = (category) => {
    activeFilter = category;
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !matches);
      if (matches) visibleCount += 1;
    });

    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    if (workCount) {
      workCount.textContent = `Showing ${visibleCount} of ${cards.length} works`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.dataset.jumpFilter || 'all';
      applyFilter(targetCategory);
      const section = document.getElementById('selected-work');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Lightbox rendering
  const renderLightbox = (workId, face = 'front') => {
    const work = WORKS[workId];
    if (!work || !lightboxMedia) return;

    currentWorkId = workId;
    currentFace = face;

    lightboxMedia.innerHTML = '';
    lightboxMedia.classList.toggle('is-light', Boolean(work.lightSurface));

    if (work.faces) {
      const selectedFace = work.faces[face] || work.faces.front;
      const img = document.createElement('img');
      img.src = selectedFace.src;
      img.alt = selectedFace.alt;
      img.referrerPolicy = 'no-referrer';
      lightboxMedia.appendChild(img);

      lightboxFaceSwitch.hidden = false;
      lightboxFaceSwitch.querySelectorAll('.face-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.switchFace === face);
      });
    } else if (work.webMock) {
      lightboxFaceSwitch.hidden = true;
      const wrap = document.createElement('div');
      wrap.className = 'browser-mock is-lightbox';
      wrap.innerHTML = `
        <div class="browser-bar">
          <span class="browser-dots"><i></i><i></i><i></i></span>
          <span class="browser-url">${work.webMock.url}</span>
        </div>
        <div class="browser-canvas browser-canvas-${work.webMock.theme}">
          <span class="mock-kicker">${work.webMock.kicker}</span>
          <strong>${work.webMock.headline}</strong>
          <div class="mock-grid">${work.webMock.highlights.map((h) => `<span>${h}</span>`).join('')}</div>
        </div>
      `;
      lightboxMedia.appendChild(wrap);
    } else {
      lightboxFaceSwitch.hidden = true;
      const img = document.createElement('img');
      img.src = work.src;
      img.alt = work.alt;
      img.referrerPolicy = 'no-referrer';
      lightboxMedia.appendChild(img);
    }

    if (lightboxMeta) lightboxMeta.textContent = work.meta;
    if (lightboxTitle) lightboxTitle.textContent = work.title;
    if (lightboxDesc) lightboxDesc.textContent = work.description;

    if (lightboxLiveLink) {
      if (work.liveHref) {
        lightboxLiveLink.href = work.liveHref;
        lightboxLiveLink.textContent = work.liveLabel || 'Open Live Project ↗';
        lightboxLiveLink.hidden = false;
      } else {
        lightboxLiveLink.hidden = true;
      }
    }
  };

  const openLightbox = (workId, face = 'front', triggerEl = null) => {
    if (!lightbox || !WORKS[workId]) return;
    lastTriggerEl = triggerEl;
    renderLightbox(workId, face);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  const getVisibleWorkIds = () =>
    cards
      .filter((card) => !card.classList.contains('is-hidden'))
      .map((card) => card.dataset.workId)
      .filter(Boolean);

  const stepLightbox = (delta) => {
    const visibleIds = getVisibleWorkIds();
    if (!visibleIds.length || !currentWorkId) return;
    const index = visibleIds.indexOf(currentWorkId);
    const nextIndex = index === -1 ? 0 : (index + delta + visibleIds.length) % visibleIds.length;
    renderLightbox(visibleIds[nextIndex], 'front');
  };

  document.querySelectorAll('[data-open-work]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const workId = trigger.dataset.openWork;
      const face = trigger.dataset.face || 'front';
      if (workId) openLightbox(workId, face, trigger);
    });
  });

  if (lightboxFaceSwitch) {
    lightboxFaceSwitch.querySelectorAll('[data-switch-face]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (currentWorkId) {
          renderLightbox(currentWorkId, btn.dataset.switchFace || 'front');
        }
      });
    });
  }

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
  });

  applyFilter(activeFilter);
})();
