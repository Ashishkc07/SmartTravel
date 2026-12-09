(() => {
  'use strict';
  const cfg = window.SMART_TRAVEL_SUPABASE;
  const $ = id => document.getElementById(id);
  if (!$('articleForm')) return;
  if (!window.supabase || !cfg || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) return;

  const db = window.supabase.createClient(cfg.url, cfg.publishableKey);
  const status = $('status');
  const say = (m, err = false) => {
    status.textContent = m;
    status.classList.toggle('error', err);
  };

  let slugManuallyEdited = false;

  const slugify = text =>
    String(text || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

  $('articleSlug').addEventListener('input', e => {
    if (e.isTrusted) {
      slugManuallyEdited = $('articleSlug').value.trim().length > 0;
    }
  });

  $('titleEn').addEventListener('input', () => {
    if (!$('articleId').value && !slugManuallyEdited) {
      $('articleSlug').value = slugify($('titleEn').value);
    }
  });

  async function user() {
    const r = await db.auth.getUser();
    return r.data.user;
  }

  function clear() {
    $('articleForm').reset();
    $('articleId').value = '';
    $('verifiedDate').value = new Date().toISOString().slice(0, 10);
    $('saveArticle').textContent = 'Save article';
    slugManuallyEdited = false;
  }

  const val = id => $(id).value;

  $('articleForm').addEventListener('submit', async e => {
    e.preventDefault();
    const u = await user();
    if (!u || u.email.toLowerCase() !== cfg.ownerEmail.toLowerCase()) {
      say('Please sign in with the authorised owner account.', true);
      return;
    }
    const payload = {
      slug: val('articleSlug').trim().toLowerCase(),
      category: val('articleCategory'),
      title: { en: val('titleEn'), ne: val('titleNe'), pt: val('titlePt') },
      excerpt: { en: val('excerptEn'), ne: val('excerptNe'), pt: val('excerptPt') },
      content: { en: val('contentEn'), ne: val('contentNe'), pt: val('contentPt') },
      source_name: val('sourceName'),
      source_url: val('sourceUrl'),
      last_verified_at: val('verifiedDate'),
      is_published: $('articlePublished').checked,
      is_featured: $('articleFeatured').checked,
      updated_by: u.id
    };
    if (payload.is_published) payload.published_at = new Date().toISOString();
    const id = val('articleId');
    say('Saving article…');
    const result = id
      ? await db.from('immigration_articles').update(payload).eq('id', id)
      : await db.from('immigration_articles').insert({ ...payload, created_by: u.id });
    if (result.error) {
      say(result.error.message, true);
      return;
    }
    say('Article saved.');
    clear();
    load();
  });

  $('clearArticle').addEventListener('click', clear);

  async function load() {
    const u = await user();
    if (!u || u.email.toLowerCase() !== cfg.ownerEmail.toLowerCase()) return;
    const { data, error } = await db
      .from('immigration_articles')
      .select('*')
      .order('updated_at', { ascending: false });
    const list = $('articlesList');
    list.innerHTML = '';
    if (error) {
      list.textContent = error.message;
      return;
    }
    if (!data.length) {
      list.innerHTML = '<div class="empty">No immigration news articles yet.</div>';
      return;
    }
    data.forEach(a => {
      const row = document.createElement('div');
      row.className = 'rate-row';
      const info = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = a.title?.en || a.slug;
      const meta = document.createElement('small');
      meta.textContent = `${a.category} · ${a.is_published ? 'Published' : 'Draft'} · Last verified ${a.last_verified_at}`;
      info.append(title, meta);
      const actions = document.createElement('div');
      actions.className = 'row-actions';
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => editArticle(a));
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'secondary';
      toggle.textContent = a.is_published ? 'Unpublish' : 'Publish';
      toggle.addEventListener('click', () => toggleArticle(a));
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'secondary';
      del.textContent = 'Delete';
      del.addEventListener('click', () => deleteArticle(a));
      actions.append(edit, toggle, del);
      row.append(info, actions);
      list.append(row);
    });
  }

  function editArticle(a) {
    if (typeof window.setSmartTravelAdminTab === 'function') {
      window.setSmartTravelAdminTab('news');
    }
    slugManuallyEdited = true;
    $('articleId').value = a.id;
    $('articleSlug').value = a.slug;
    $('articleCategory').value = a.category;
    for (const l of ['en', 'ne', 'pt']) {
      const suffix = l === 'en' ? 'En' : l === 'ne' ? 'Ne' : 'Pt';
      $('title' + suffix).value = a.title?.[l] || '';
      $('excerpt' + suffix).value = a.excerpt?.[l] || '';
      $('content' + suffix).value = a.content?.[l] || '';
    }
    $('sourceName').value = a.source_name;
    $('sourceUrl').value = a.source_url;
    $('verifiedDate').value = a.last_verified_at;
    $('articleFeatured').checked = a.is_featured;
    $('articlePublished').checked = a.is_published;
    $('saveArticle').textContent = 'Update article';
    $('articleHeading').scrollIntoView({ behavior: 'smooth' });
  }

  async function toggleArticle(a) {
    const u = await user();
    const { error } = await db
      .from('immigration_articles')
      .update({
        is_published: !a.is_published,
        published_at: !a.is_published ? new Date().toISOString() : a.published_at,
        updated_by: u.id
      })
      .eq('id', a.id);
    if (error) {
      say(error.message, true);
      return;
    }
    say('Article visibility updated.');
    load();
  }

  async function deleteArticle(a) {
    if (!confirm('Delete this article permanently?')) return;
    const { error } = await db.from('immigration_articles').delete().eq('id', a.id);
    if (error) {
      say(error.message, true);
      return;
    }
    say('Article deleted.');
    load();
  }

  db.auth.onAuthStateChange((_event, session) => {
    if (session?.user) load();
    else $('articlesList').textContent = 'Sign in to load articles.';
  });
  db.auth.getSession().then(({ data }) => {
    if (data.session?.user) load();
  });
  clear();
})();