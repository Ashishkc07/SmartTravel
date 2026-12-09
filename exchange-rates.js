(() => {
  'use strict';
  const config = window.SMART_TRAVEL_SUPABASE;
  const container = document.getElementById('publicRates');
  const updated = document.getElementById('ratesUpdated');
  if (!container) return;
  const destinations = { NPR: ['Nepal', '🇳🇵'], INR: ['India', '🇮🇳'], PKR: ['Pakistan', '🇵🇰'], BDT: ['Bangladesh', '🇧🇩'], USD: ['United States', '🇺🇸'], GBP: ['United Kingdom', '🇬🇧'] };
  const showEmpty = (message) => { container.innerHTML = ''; const el = document.createElement('div'); el.className = 'rates-empty'; el.textContent = message; container.appendChild(el); };
  if (!window.supabase || !config || config.url.startsWith('YOUR_') || config.publishableKey.startsWith('YOUR_')) {
    showEmpty('Exchange rates are being prepared. Please contact Smart Travel on WhatsApp for the latest information.'); return;
  }
  const client = window.supabase.createClient(config.url, config.publishableKey);
  client.from('exchange_rates').select('destination_country,payout_currency,exchange_rate,fee,updated_at,valid_until')
    .eq('is_published', true).gt('valid_until', new Date().toISOString()).order('destination_country')
    .then(({ data, error }) => {
      if (error || !data || !data.length) { showEmpty('No exchange rates are currently published. Please contact us for the latest information.'); return; }
      container.innerHTML = '';
      data.forEach(rate => {
        const details = destinations[rate.payout_currency] || [rate.destination_country, ''];
        const card = document.createElement('article'); card.className = 'rate-card';
        const left = document.createElement('div');
        const country = document.createElement('div'); country.className = 'rate-country'; country.textContent = `${details[1]} ${rate.destination_country || details[0]}`;
        const currency = document.createElement('div'); currency.className = 'rate-currency'; currency.textContent = `Payout currency: ${rate.payout_currency}`;
        left.append(country, currency);
        const right = document.createElement('div'); right.className = 'rate-value';
        right.textContent = Number(rate.exchange_rate).toLocaleString(undefined, {maximumFractionDigits: 4});
        const label = document.createElement('span'); label.className = 'rate-label'; label.textContent = `per €1${rate.fee != null && Number(rate.fee) > 0 ? ` · Fee from €${Number(rate.fee).toFixed(2)}` : ''}`;
        right.appendChild(label); card.append(left, right); container.appendChild(card);
      });
      const latest = data.map(r => new Date(r.updated_at)).sort((a,b) => b-a)[0];
      if (updated && latest) updated.textContent = `Last updated: ${latest.toLocaleString()}`;
    });
})();
