(() => {
  'use strict';
  const cfg = window.SMART_TRAVEL_SUPABASE;
  const $ = (id) => document.getElementById(id);
  const copy = {
    en: {
      intro: 'Clear news and updates about AIMA announcements, residence permits, family reunification and immigration procedures.',
      latest: 'Latest immigration news and guides',
      search: 'Search immigration news…',
      empty: 'No published news articles match your search yet. Please check back soon.',
      error: 'Immigration news is temporarily unavailable or timed out. Retry below or check the official AIMA website.',
      verified: 'Last verified',
      published: 'Published',
      source: 'Official source',
      retry: 'Retry Loading News'
    },
    ne: {
      intro: 'AIMA का नयाँ समाचार, सूचना, आवास अनुमति, परिवार पुनर्मिलन र पोर्चुगलको अध्यागमन प्रक्रियाबारे उपयोगी जानकारी।',
      latest: 'नयाँ अध्यागमन समाचार र मार्गदर्शन',
      search: 'अध्यागमन समाचार खोज्नुहोस्…',
      empty: 'तपाईंको खोज अनुसार अहिलेसम्म कुनै समाचार प्रकाशित भएको छैन।',
      error: 'अध्यागमन समाचार अहिले लोड हुन सकेन। तल पुन: प्रयास गर्नुहोस् वा AIMA को आधिकारिक वेबसाइट हेर्नुहोस्।',
      verified: 'अन्तिम जाँच',
      published: 'प्रकाशित',
      source: 'आधिकारिक स्रोत',
      retry: 'पुन: प्रयास गर्नुहोस्'
    },
    pt: {
      intro: 'Notícias e atualizações claras sobre comunicados da AIMA, autorizações de residência, reagrupamento familiar e procedimentos de imigração.',
      latest: 'Últimas notícias e guias de imigração',
      search: 'Pesquisar notícias de imigração…',
      empty: 'Ainda não existem notícias publicadas para esta seleção.',
      error: 'As notícias estão temporariamente indisponíveis. Tente novamente abaixo ou consulte o site oficial da AIMA.',
      verified: 'Última verificação',
      published: 'Publicado',
      source: 'Fonte oficial',
      retry: 'Tentar novamente'
    }
  };

  let articles = [];
  let category = 'All';
  let loadFailed = false;

  const lang = () => ($('language') ? $('language').value : 'en');
  const withTimeout = (promise, ms = 8000) =>
    Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Timed out')), ms))
    ]);

  function render() {
    const currentLang = lang();
    document.documentElement.lang = currentLang;
    const t = copy[currentLang] || copy.en;
    if ($('intro')) $('intro').textContent = t.intro;
    if ($('latestTitle')) $('latestTitle').textContent = t.latest;
    if ($('search')) $('search').placeholder = t.search;

    const list = $('articleList');
    if (!list) return;
    list.innerHTML = '';

    if (loadFailed) {
      const box = document.createElement('div');
      box.className = 'empty';
      const p = document.createElement('p');
      p.textContent = t.error;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'retry-btn';
      btn.textContent = t.retry;
      btn.addEventListener('click', load);
      const aima = document.createElement('a');
      aima.href = 'https://aima.gov.pt/en';
      aima.target = '_blank';
      aima.rel = 'noopener noreferrer';
      aima.textContent = 'Official AIMA Portal ↗';
      box.append(p, btn, document.createTextNode(' · '), aima);
      list.append(box);
      return;
    }

    const term = ($('search')?.value || '').trim().toLocaleLowerCase();
    const rows = articles.filter(
      (a) =>
        (category === 'All' || a.category === category) &&
        [a.title?.[currentLang], a.excerpt?.[currentLang], a.content?.[currentLang], a.category]
          .filter(Boolean)
          .join(' ')
          .toLocaleLowerCase()
          .includes(term)
    );

    if (!rows.length) {
      const e = document.createElement('div');
      e.className = 'empty';
      e.textContent = t.empty;
      list.append(e);
      return;
    }

    rows.forEach((a) => {
      const card = document.createElement('article');
      card.className = 'article';
      const cat = document.createElement('span');
      cat.className = 'category';
      cat.textContent = a.category;
      const h = document.createElement('h3');
      h.textContent = a.title?.[currentLang] || a.title?.en || '';
      const p = document.createElement('p');
      p.textContent = a.excerpt?.[currentLang] || a.excerpt?.en || '';
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = `${t.published}: ${
        a.published_at ? new Date(a.published_at).toLocaleDateString() : '—'
      } · ${t.verified}: ${a.last_verified_at}`;
      const body = document.createElement('p');
      body.textContent = a.content?.[currentLang] || a.content?.en || '';
      const src = document.createElement('a');
      src.href = a.source_url;
      src.target = '_blank';
      src.rel = 'noopener noreferrer';
      src.textContent = `${t.source}: ${a.source_name} ↗`;
      card.append(cat, h, p, body, meta, src);
      list.append(card);
    });
  }

  async function load() {
    loadFailed = false;
    const list = $('articleList');
    if (list) list.innerHTML = '<div class="empty">Loading immigration news…</div>';

    if (!window.supabase || !cfg || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) {
      loadFailed = true;
      render();
      return;
    }

    try {
      const db = window.supabase.createClient(cfg.url, cfg.publishableKey);
      const { data, error } = await withTimeout(
        db
          .from('immigration_articles')
          .select('slug,category,title,excerpt,content,source_name,source_url,published_at,last_verified_at,is_featured')
          .eq('is_published', true)
          .order('is_featured', { ascending: false })
          .order('published_at', { ascending: false }),
        8000
      );
      if (error) {
        loadFailed = true;
        render();
        return;
      }
      articles = data || [];
      render();
    } catch (_err) {
      loadFailed = true;
      render();
    }
  }

  if ($('language')) $('language').addEventListener('change', render);
  if ($('search')) $('search').addEventListener('input', render);
  if ($('filters')) {
    $('filters').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-category]');
      if (!b) return;
      category = b.dataset.category;
      $('filters')
        .querySelectorAll('button')
        .forEach((x) => x.classList.toggle('active', x === b));
      render();
    });
  }

  load();
})();