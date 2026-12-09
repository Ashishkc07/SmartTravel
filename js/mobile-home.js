/* Mobile Home Enhancements: live exchange rates, immigration news & photography WhatsApp enquiry */
(() => {
  'use strict';

  const CREATIVE_WHATSAPP_NUMBER = '351920050017';
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cfg = window.SMART_TRAVEL_SUPABASE;
  const canUseSupabase =
    Boolean(window.supabase) &&
    Boolean(cfg) &&
    typeof cfg.url === 'string' &&
    !cfg.url.startsWith('YOUR_') &&
    typeof cfg.publishableKey === 'string' &&
    !cfg.publishableKey.startsWith('YOUR_');

  const db = canUseSupabase ? window.supabase.createClient(cfg.url, cfg.publishableKey) : null;

  // 1. Mobile Live Exchange Rates + Quick EUR Calculator
  const ratesListEl = document.getElementById('mobileRatesList');
  const ratesUpdatedEl = document.getElementById('mobileRatesUpdated');
  const calcAmountEl = document.getElementById('mobileCalcAmount');
  const calcCurrencyEl = document.getElementById('mobileCalcCurrency');
  const calcResultEl = document.getElementById('mobileCalcResult');

  if (ratesListEl) {
    const flags = {
      NPR: ['Nepal', '🇳🇵'],
      INR: ['India', '🇮🇳'],
      PKR: ['Pakistan', '🇵🇰'],
      BDT: ['Bangladesh', '🇧🇩'],
      USD: ['United States', '🇺🇸'],
      GBP: ['United Kingdom', '🇬🇧']
    };
    let loadedRates = [];

    const updateMobileCalc = () => {
      if (!calcAmountEl || !calcCurrencyEl || !calcResultEl) return;
      const amount = Number(calcAmountEl.value);
      const currency = calcCurrencyEl.value;
      const match = loadedRates.find((r) => r.payout_currency === currency);
      if (!match) {
        calcResultEl.textContent = 'Ask on WhatsApp';
        return;
      }
      if (!Number.isFinite(amount) || amount <= 0) {
        calcResultEl.textContent = `0 ${currency}`;
        return;
      }
      const payout = amount * Number(match.exchange_rate);
      calcResultEl.textContent = `${payout.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}`;
    };

    if (calcAmountEl) calcAmountEl.addEventListener('input', updateMobileCalc);
    if (calcCurrencyEl) calcCurrencyEl.addEventListener('change', updateMobileCalc);

    const showRatesFallback = (msg) => {
      ratesListEl.innerHTML = '';
      const box = document.createElement('div');
      box.className = 'mobile-loading-box';
      box.textContent = msg;
      ratesListEl.appendChild(box);
      if (ratesUpdatedEl) ratesUpdatedEl.textContent = 'Confirm live rate on WhatsApp';
      updateMobileCalc();
    };

    if (!db) {
      showRatesFallback('Live exchange rates are ready on the Rates page or via WhatsApp.');
    } else {
      db.from('exchange_rates')
        .select('destination_country,payout_currency,exchange_rate,fee,updated_at,valid_until')
        .eq('is_published', true)
        .gt('valid_until', new Date().toISOString())
        .order('destination_country')
        .then(({ data, error }) => {
          if (error || !data || !data.length) {
            showRatesFallback('No exchange rates currently published. Confirm today’s rate on WhatsApp.');
            return;
          }

          loadedRates = data;
          ratesListEl.innerHTML = '';

          data.forEach((rate) => {
            const info = flags[rate.payout_currency] || [rate.destination_country, ''];
            const row = document.createElement('div');
            row.className = 'mobile-rate-row';

            const left = document.createElement('div');
            left.className = 'mobile-rate-left';
            const title = document.createElement('strong');
            title.textContent = `${info[1]} ${rate.destination_country || info[0]}`.trim();
            const sub = document.createElement('span');
            sub.textContent = `Payout: ${rate.payout_currency}`;
            left.append(title, sub);

            const right = document.createElement('div');
            right.className = 'mobile-rate-right';
            const val = document.createElement('strong');
            val.textContent = Number(rate.exchange_rate).toLocaleString(undefined, { maximumFractionDigits: 4 });
            const per = document.createElement('span');
            per.textContent =
              rate.fee != null && Number(rate.fee) > 0
                ? `per €1 · Fee €${Number(rate.fee).toFixed(2)}`
                : 'per €1';
            right.append(val, per);

            row.append(left, right);
            ratesListEl.appendChild(row);
          });

          if (calcCurrencyEl && !data.some((r) => r.payout_currency === calcCurrencyEl.value) && data[0]) {
            calcCurrencyEl.value = data[0].payout_currency;
          }
          updateMobileCalc();

          const latest = data.map((r) => new Date(r.updated_at)).sort((a, b) => b - a)[0];
          if (ratesUpdatedEl && latest && !Number.isNaN(latest.getTime())) {
            ratesUpdatedEl.textContent = `Updated ${latest.toLocaleDateString()} · Indicative EUR rates`;
          }
        })
        .catch(() => {
          showRatesFallback('Could not load exchange rates right now. Confirm live pricing on WhatsApp.');
        });
    }
  }

  // 2. Mobile Immigration News Feed (EN / नेपाली / PT)
  const newsListEl = document.getElementById('mobileNewsList');
  const langButtons = [...document.querySelectorAll('.mobile-lang-btn[data-mobile-news-lang]')];

  if (newsListEl) {
    let loadedArticles = [];
    let currentLang = 'en';

    const emptyCopy = {
      en: 'No immigration news published yet. Visit the Immigration News desk or official AIMA portal.',
      ne: 'अहिलेसम्म कुनै अध्यागमन समाचार प्रकाशित भएको छैन। कृपया समाचार पृष्ठ वा आधिकारिक AIMA वेबसाइट हेर्नुहोस्।',
      pt: 'Ainda não existem notícias publicadas. Visite o portal de notícias ou o site oficial da AIMA.'
    };

    const renderMobileNews = () => {
      newsListEl.innerHTML = '';
      if (!loadedArticles.length) {
        const empty = document.createElement('div');
        empty.className = 'mobile-loading-box';
        empty.textContent = emptyCopy[currentLang] || emptyCopy.en;
        newsListEl.appendChild(empty);
        return;
      }

      loadedArticles.slice(0, 3).forEach((article) => {
        const card = document.createElement('article');
        card.className = 'mobile-news-item';

        const meta = document.createElement('div');
        meta.className = 'mobile-news-meta';
        const dateStr = article.published_at ? new Date(article.published_at).toLocaleDateString() : '';
        meta.textContent = [article.category, dateStr].filter(Boolean).join(' · ');

        const title = document.createElement('h3');
        title.textContent = article.title?.[currentLang] || article.title?.en || '';

        const excerpt = document.createElement('p');
        excerpt.textContent = article.excerpt?.[currentLang] || article.excerpt?.en || '';

        const link = document.createElement('a');
        link.href = article.source_url || 'immigration.html';
        if (article.source_url) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        link.textContent = article.source_name ? `Source: ${article.source_name} ↗` : 'Read update ↗';

        card.append(meta, title, excerpt, link);
        newsListEl.appendChild(card);
      });
    };

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLang = btn.dataset.mobileNewsLang || 'en';
        langButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderMobileNews();
      });
    });

    if (!db) {
      renderMobileNews();
    } else {
      db.from('immigration_articles')
        .select('category,title,excerpt,source_name,source_url,published_at,is_featured')
        .eq('is_published', true)
        .order('is_featured', { ascending: false })
        .order('published_at', { ascending: false })
        .limit(4)
        .then(({ data, error }) => {
          if (error) {
            renderMobileNews();
            return;
          }
          loadedArticles = data || [];
          renderMobileNews();
        })
        .catch(() => {
          renderMobileNews();
        });
    }
  }

  // 3. Mobile Photography & Creative Studio Contact Form -> Creative WhatsApp (+351 920 050 017)
  const photoForm = document.getElementById('mobilePhotoForm');
  if (photoForm) {
    const photoStatus = document.getElementById('mobilePhotoStatus');
    const photoPreview = document.getElementById('mobilePhotoPreview');
    const photoFallback = document.getElementById('mobilePhotoWhatsappFallback');
    const copyPhotoBtn = document.getElementById('copyMobilePhotoBtn');
    let lastPhotoMessage = '';

    const openWhatsappLink = (url) => {
      const tempLink = document.createElement('a');
      tempLink.href = url;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
    };

    if (copyPhotoBtn) {
      copyPhotoBtn.addEventListener('click', async () => {
        if (!lastPhotoMessage) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(lastPhotoMessage);
            copyPhotoBtn.textContent = 'Copied ✓';
            setTimeout(() => {
              copyPhotoBtn.textContent = 'Copy Details';
            }, 2200);
          }
        } catch (_err) {
          copyPhotoBtn.textContent = 'Copy manually above';
        }
      });
    }

    photoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!photoForm.reportValidity()) return;

      const formData = new FormData(photoForm);
      const service = String(formData.get('service') || 'Photography').trim();
      const name = String(formData.get('name') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const shootDate = String(formData.get('shootDate') || '').trim();
      const details = String(formData.get('message') || '').trim();

      const lines = [
        'Hello Ashish / Smart Travel Creative Studio,',
        '',
        `Service needed: ${service}`,
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`
      ];
      if (shootDate) lines.push(`Preferred Date / Location: ${shootDate}`);
      lines.push(`Project Details: ${details || 'I would like a quote for photography / creative work.'}`);

      lastPhotoMessage = lines.join('\n');
      const whatsappUrl = `https://wa.me/${CREATIVE_WHATSAPP_NUMBER}?text=${encodeURIComponent(lastPhotoMessage)}`;

      if (photoPreview) photoPreview.textContent = lastPhotoMessage;
      if (photoFallback) photoFallback.href = whatsappUrl;
      if (photoStatus) {
        photoStatus.classList.add('is-visible');
        photoStatus.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      }

      openWhatsappLink(whatsappUrl);
    });
  }
})();
