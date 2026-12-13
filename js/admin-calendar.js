/* Smart Travel Admin: Community & Special Nepali Calendar Events Manager */
(() => {
  'use strict';

  const cfg = window.SMART_TRAVEL_SUPABASE;
  const $ = (id) => document.getElementById(id);
  const form = $('calendarEventForm');
  if (!form) return;
  if (!window.supabase || !cfg || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) return;

  const db = window.supabase.createClient(cfg.url, cfg.publishableKey);
  const status = $('status');
  const say = (msg, err = false) => {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle('error', err);
  };

  const pad2 = (n) => String(n).padStart(2, '0');
  const formatIso = (y, m, d) => `${String(y).padStart(4, '0')}-${pad2(m)}-${pad2(d)}`;
  const toAsciiDigits = (v) => String(v || '').replace(/[०-९]/g, (c) => String('०१२३४५६७८९'.indexOf(c)));

  const DC = window.DateConverter;

  const syncBsFromAd = () => {
    if (typeof DC !== 'function') return;
    const adVal = ($('calAdDate').value || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(adVal)) return;
    try {
      const bs = new DC(adVal).toBs();
      $('calBsDate').value = formatIso(bs.year, bs.month, bs.date);
    } catch (_err) {
      // ignore out-of-range
    }
  };

  const syncAdFromBs = () => {
    if (typeof DC !== 'function') return;
    const raw = toAsciiDigits(($('calBsDate').value || '').trim()).replace(/[./\s]/g, '-');
    if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(raw)) return;
    try {
      const ad = new DC(raw).toAd();
      $('calAdDate').value = formatIso(ad.year, ad.month, ad.date);
    } catch (_err) {
      // ignore incomplete/invalid while typing
    }
  };

  $('calAdDate').addEventListener('change', syncBsFromAd);
  $('calBsDate').addEventListener('change', syncAdFromBs);
  $('calBsDate').addEventListener('blur', syncAdFromBs);

  const currentUser = async () => {
    const res = await db.auth.getUser();
    return res.data.user;
  };

  const clearForm = () => {
    form.reset();
    $('calEventId').value = '';
    $('calSourceName').value = 'Smart Travel Lisbon Community Desk';
    $('calPublished').checked = true;
    $('saveCalEvent').textContent = 'Save event';
    const todayIso = new Date().toISOString().slice(0, 10);
    $('calAdDate').value = todayIso;
    syncBsFromAd();
  };

  $('clearCalEvent').addEventListener('click', clearForm);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const u = await currentUser();
    if (!u) {
      say('Please sign in with an authorised owner account.', true);
      return;
    }

    const rawBs = toAsciiDigits(($('calBsDate').value || '').trim()).replace(/[./\s]/g, '-');
    const bsMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(rawBs);
    if (!bsMatch) {
      say('Please enter a valid BS date (YYYY-MM-DD).', true);
      return;
    }

    const bsYear = Number(bsMatch[1]);
    const bsMonth = Number(bsMatch[2]);
    const bsDay = Number(bsMatch[3]);
    let adIso = ($('calAdDate').value || '').trim();

    if (typeof DC === 'function') {
      try {
        const adObj = new DC(`${bsYear}-${bsMonth}-${bsDay}`).toAd();
        adIso = formatIso(adObj.year, adObj.month, adObj.date);
        $('calAdDate').value = adIso;
      } catch (_err) {
        say('That BS date is invalid or out of range (1975–2099 BS).', true);
        return;
      }
    }

    const val = (id) => ($(id).value || '').trim();
    const payload = {
      bs_year: bsYear,
      bs_month: bsMonth,
      bs_day: bsDay,
      bs_date: formatIso(bsYear, bsMonth, bsDay),
      ad_date: adIso,
      category: val('calCategory'),
      verification_status: val('calVerification'),
      title: { en: val('calTitleEn'), ne: val('calTitleNe'), pt: val('calTitlePt') },
      description: { en: val('calDescEn'), ne: val('calDescNe'), pt: val('calDescPt') },
      source_name: val('calSourceName') || 'Smart Travel Lisbon Community Desk',
      source_url: val('calSourceUrl') || null,
      is_featured: $('calFeatured').checked,
      is_published: $('calPublished').checked,
      updated_by: u.id
    };

    const id = val('calEventId');
    say('Saving calendar event…');
    const res = id
      ? await db.from('calendar_events').update(payload).eq('id', id)
      : await db.from('calendar_events').insert({ ...payload, created_by: u.id });

    if (res.error) {
      say(res.error.message, true);
      return;
    }

    say('Calendar event saved.');
    clearForm();
    loadEvents();
  });

  async function loadEvents() {
    const u = await currentUser();
    const list = $('calendarEventsList');
    if (!u || !list) return;

    const { data, error } = await db
      .from('calendar_events')
      .select('*')
      .order('ad_date', { ascending: true });

    list.innerHTML = '';
    if (error) {
      const note = document.createElement('div');
      note.className = 'empty';
      note.textContent = error.message.includes('calendar_events')
        ? 'Database table not found yet. Run supabase/migrations/202612120003_create_calendar_events.sql in your Supabase SQL Editor.'
        : error.message;
      list.appendChild(note);
      return;
    }

    if (!data || !data.length) {
      list.innerHTML = '<div class="empty">No community calendar events added yet.</div>';
      return;
    }

    let pendingDeleteId = null;

    data.forEach((ev) => {
      const row = document.createElement('div');
      row.className = 'rate-row';

      const info = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = ev.title?.en || ev.title?.ne || ev.bs_date;
      const meta = document.createElement('small');
      meta.textContent = `${ev.bs_date} BS (${ev.ad_date} AD) · ${ev.category} · ${ev.verification_status} · ${
        ev.is_published ? 'Published' : 'Draft'
      }`;
      info.append(title, meta);

      const actions = document.createElement('div');
      actions.className = 'row-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => editEvent(ev));

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'secondary';
      toggleBtn.textContent = ev.is_published ? 'Unpublish' : 'Publish';
      toggleBtn.addEventListener('click', () => toggleEvent(ev));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'secondary';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', async () => {
        if (pendingDeleteId !== ev.id) {
          pendingDeleteId = ev.id;
          delBtn.textContent = 'Confirm delete?';
          return;
        }
        const { error: delError } = await db.from('calendar_events').delete().eq('id', ev.id);
        if (delError) {
          say(delError.message, true);
          return;
        }
        say('Calendar event deleted.');
        loadEvents();
      });

      actions.append(editBtn, toggleBtn, delBtn);
      row.append(info, actions);
      list.appendChild(row);
    });
  }

  function editEvent(ev) {
    if (typeof window.setSmartTravelAdminTab === 'function') {
      window.setSmartTravelAdminTab('calendar');
    }
    $('calEventId').value = ev.id;
    $('calAdDate').value = ev.ad_date;
    $('calBsDate').value = ev.bs_date;
    $('calCategory').value = ev.category;
    $('calVerification').value = ev.verification_status || 'verified';
    $('calTitleEn').value = ev.title?.en || '';
    $('calTitleNe').value = ev.title?.ne || '';
    $('calTitlePt').value = ev.title?.pt || '';
    $('calDescEn').value = ev.description?.en || '';
    $('calDescNe').value = ev.description?.ne || '';
    $('calDescPt').value = ev.description?.pt || '';
    $('calSourceName').value = ev.source_name || '';
    $('calSourceUrl').value = ev.source_url || '';
    $('calFeatured').checked = Boolean(ev.is_featured);
    $('calPublished').checked = Boolean(ev.is_published);
    $('saveCalEvent').textContent = 'Update event';
    $('calEventHeading').scrollIntoView({ behavior: 'smooth' });
  }

  async function toggleEvent(ev) {
    const u = await currentUser();
    const { error } = await db
      .from('calendar_events')
      .update({
        is_published: !ev.is_published,
        updated_by: u.id
      })
      .eq('id', ev.id);
    if (error) {
      say(error.message, true);
      return;
    }
    say('Calendar event visibility updated.');
    loadEvents();
  }

  db.auth.onAuthStateChange((_event, session) => {
    if (session?.user) loadEvents();
    else if ($('calendarEventsList')) $('calendarEventsList').textContent = 'Sign in to load community calendar events.';
  });

  db.auth.getSession().then(({ data }) => {
    if (data.session?.user) loadEvents();
  });

  clearForm();
})();
