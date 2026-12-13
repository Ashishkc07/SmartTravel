(() => {
  'use strict';
  const cfg = window.SMART_TRAVEL_SUPABASE;
  const $ = id => document.getElementById(id);
  const status = $('status');
  const say = (message, error = false) => {
    status.textContent = message;
    status.classList.toggle('error', error);
  };

  const tabButtons = Array.from(document.querySelectorAll('[data-admin-tab]'));
  const ratesSection = $('ratesSection');
  const newsSection = $('newsSection');
  const calendarSection = $('calendarSection');

  function setActiveTab(tabName, updateUrl = true) {
    const active = tabName === 'news' ? 'news' : tabName === 'calendar' ? 'calendar' : 'rates';
    tabButtons.forEach(btn => {
      const isMatch = btn.dataset.adminTab === active;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    if (ratesSection) ratesSection.hidden = active !== 'rates';
    if (newsSection) newsSection.hidden = active !== 'news';
    if (calendarSection) calendarSection.hidden = active !== 'calendar';
    if (updateUrl && window.history && window.history.replaceState) {
      const nextUrl = active === 'rates' ? window.location.pathname : `?tab=${active}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }

  window.setSmartTravelAdminTab = setActiveTab;

  const initialParams = new URLSearchParams(window.location.search);
  const urlTab = initialParams.get('tab');
  const initialTab =
    urlTab === 'news' || window.location.hash === '#articleHeading'
      ? 'news'
      : urlTab === 'calendar' || window.location.hash === '#calEventHeading'
        ? 'calendar'
        : 'rates';
  setActiveTab(initialTab, false);

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.adminTab));
  });

  if (!window.supabase || !cfg || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) {
    say('Setup required: add your Supabase project URL and publishable key in js/supabase-config.js.', true);
    $('loginPanel').hidden = false;
    return;
  }

  const db = window.supabase.createClient(cfg.url, cfg.publishableKey);
  const loginPanel = $('loginPanel');
  const dashboard = $('dashboard');
  const form = $('rateForm');

  const localDate = d => {
    const x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return x.toISOString().slice(0, 16);
  };
  const defaultExpiry = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return localDate(d);
  };

  function clearForm() {
    form.reset();
    $('rateId').value = '';
    $('fee').value = '0';
    $('expiry').value = defaultExpiry();
    $('published').checked = true;
    $('formHeading').textContent = 'Add an exchange rate';
    $('saveRate').textContent = 'Save rate';
  }

  function setSession(user) {
    const signedIn = Boolean(user && user.id);
    loginPanel.hidden = signedIn;
    dashboard.hidden = !signedIn;
    if (signedIn) {
      $('signedInAs').textContent = user.email || 'Authorised session';
      say('Signed in.');
      loadRates();
    }
  }

  $('loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    say('Signing in…');
    const { data, error } = await db.auth.signInWithPassword({
      email: $('email').value.trim(),
      password: $('password').value
    });
    if (error) {
      say(error.message, true);
      return;
    }
    setSession(data.user);
  });

  $('signOut').addEventListener('click', async () => {
    await db.auth.signOut();
    setSession(null);
    say('You have signed out.');
  });

  $('cancelEdit').addEventListener('click', clearForm);

  $('country').addEventListener('change', () => {
    const map = {
      Nepal: 'NPR',
      India: 'INR',
      Pakistan: 'PKR',
      Bangladesh: 'BDT',
      'United States': 'USD',
      'United Kingdom': 'GBP'
    };
    $('currency').value = map[$('country').value];
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const user = (await db.auth.getUser()).data.user;
    if (!user) {
      say('Please sign in with an authorised owner account.', true);
      return;
    }
    const val = id => $(id).value;
    const payload = {
      destination_country: val('country'),
      payout_currency: val('currency'),
      exchange_rate: Number(val('rate')),
      fee: val('fee') === '' ? null : Number(val('fee')),
      minimum_amount: val('minimum') === '' ? null : Number(val('minimum')),
      maximum_amount: val('maximum') === '' ? null : Number(val('maximum')),
      payment_method: val('payment') || null,
      delivery_method: val('delivery') || null,
      valid_until: new Date(val('expiry')).toISOString(),
      is_published: $('published').checked,
      updated_by: user.id
    };
    if (payload.maximum_amount !== null && payload.minimum_amount !== null && payload.maximum_amount < payload.minimum_amount) {
      say('Maximum amount must be greater than or equal to minimum amount.', true);
      return;
    }
    say('Saving…');
    const id = val('rateId');
    const result = id
      ? await db.from('exchange_rates').update(payload).eq('id', id)
      : await db.from('exchange_rates').insert(payload);
    if (result.error) {
      say(result.error.message, true);
      return;
    }
    say('Rate saved successfully.');
    clearForm();
    loadRates();
  });

  async function loadRates() {
    const { data, error } = await db.from('exchange_rates').select('*').order('updated_at', { ascending: false });
    if (error) {
      say(error.message, true);
      return;
    }
    const list = $('ratesList');
    list.innerHTML = '';
    if (!data.length) {
      list.innerHTML = '<div class="empty">No rates have been added yet.</div>';
      return;
    }
    data.forEach(r => {
      const row = document.createElement('div');
      row.className = 'rate-row';
      const info = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = `${r.destination_country} · ${r.payout_currency} · ${Number(r.exchange_rate).toLocaleString()} per €1`;
      const meta = document.createElement('small');
      meta.textContent = `${r.is_published ? 'Published' : 'Hidden'} · Expires ${new Date(r.valid_until).toLocaleString()} · Updated ${new Date(r.updated_at).toLocaleString()}`;
      info.append(title, meta);
      const actions = document.createElement('div');
      actions.className = 'row-actions';
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => editRate(r));
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'secondary';
      toggle.textContent = r.is_published ? 'Hide' : 'Publish';
      toggle.addEventListener('click', () => toggleRate(r));
      actions.append(edit, toggle);
      row.append(info, actions);
      list.append(row);
    });
  }

  function editRate(r) {
    setActiveTab('rates');
    $('rateId').value = r.id;
    $('country').value = r.destination_country;
    $('currency').value = r.payout_currency;
    $('rate').value = r.exchange_rate;
    $('fee').value = r.fee ?? 0;
    $('minimum').value = r.minimum_amount ?? '';
    $('maximum').value = r.maximum_amount ?? '';
    $('payment').value = r.payment_method ?? '';
    $('delivery').value = r.delivery_method ?? '';
    $('expiry').value = localDate(new Date(r.valid_until));
    $('published').checked = r.is_published;
    $('formHeading').textContent = 'Edit exchange rate';
    $('saveRate').textContent = 'Update rate';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function toggleRate(r) {
    const { error } = await db
      .from('exchange_rates')
      .update({
        is_published: !r.is_published,
        updated_by: (await db.auth.getUser()).data.user.id
      })
      .eq('id', r.id);
    if (error) {
      say(error.message, true);
      return;
    }
    say('Rate visibility updated.');
    loadRates();
  }

  db.auth.getSession().then(({ data }) => setSession(data.session?.user || null));
  db.auth.onAuthStateChange((_event, session) => {
    if (!session) setSession(null);
  });
  clearForm();
})();
