(() => {
  'use strict';
  const config = window.SMART_TRAVEL_SUPABASE;
  const container = document.getElementById('publicRates');
  const updated = document.getElementById('ratesUpdated');
  const amountInput = document.getElementById('calcAmount');
  const currencySelect = document.getElementById('calcCurrency');
  const resultEl = document.getElementById('calcResult');
  const presetButtons = [...document.querySelectorAll('.preset-btn[data-amount]')];

  if (!container) return;

  const destinations = {
    NPR: ['Nepal', '🇳🇵'],
    INR: ['India', '🇮🇳'],
    PKR: ['Pakistan', '🇵🇰'],
    BDT: ['Bangladesh', '🇧🇩'],
    USD: ['United States', '🇺🇸'],
    GBP: ['United Kingdom', '🇬🇧']
  };

  let loadedRates = [];

  const updateEstimator = () => {
    if (!resultEl || !amountInput || !currencySelect) return;
    const amount = Number(amountInput.value);
    const selectedCurrency = currencySelect.value;
    const match = loadedRates.find((r) => r.payout_currency === selectedCurrency);

    if (!match) {
      resultEl.textContent = 'Ask on WhatsApp';
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      resultEl.textContent = `0 ${selectedCurrency}`;
      return;
    }

    const estimated = amount * Number(match.exchange_rate);
    resultEl.textContent = `${estimated.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${selectedCurrency}`;
  };

  if (amountInput) {
    amountInput.addEventListener('input', () => {
      presetButtons.forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.amount) === Number(amountInput.value));
      });
      updateEstimator();
    });
  }

  if (currencySelect) {
    currencySelect.addEventListener('change', updateEstimator);
  }

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!amountInput) return;
      amountInput.value = btn.dataset.amount || '100';
      presetButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      updateEstimator();
    });
  });

  const showEmpty = (message) => {
    container.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'rates-empty';
    el.textContent = message;
    container.appendChild(el);
    updateEstimator();
  };

  if (
    !window.supabase ||
    !config ||
    config.url.startsWith('YOUR_') ||
    config.publishableKey.startsWith('YOUR_')
  ) {
    showEmpty(
      'Exchange rates are being prepared. Please contact Smart Travel on WhatsApp for the latest information.'
    );
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey);
  client
    .from('exchange_rates')
    .select('destination_country,payout_currency,exchange_rate,fee,updated_at,valid_until')
    .eq('is_published', true)
    .gt('valid_until', new Date().toISOString())
    .order('destination_country')
    .then(({ data, error }) => {
      if (error || !data || !data.length) {
        showEmpty(
          'No exchange rates are currently published. Please contact us for the latest information.'
        );
        return;
      }

      loadedRates = data;
      container.innerHTML = '';
      data.forEach((rate) => {
        const details = destinations[rate.payout_currency] || [rate.destination_country, ''];
        const card = document.createElement('article');
        card.className = 'rate-card';

        const left = document.createElement('div');
        const country = document.createElement('div');
        country.className = 'rate-country';
        country.textContent = `${details[1]} ${rate.destination_country || details[0]}`.trim();
        const currency = document.createElement('div');
        currency.className = 'rate-currency';
        currency.textContent = `Payout currency: ${rate.payout_currency}`;
        left.append(country, currency);

        const right = document.createElement('div');
        right.className = 'rate-value';
        right.textContent = Number(rate.exchange_rate).toLocaleString(undefined, {
          maximumFractionDigits: 4
        });
        const label = document.createElement('span');
        label.className = 'rate-label';
        label.textContent = `per €1${
          rate.fee != null && Number(rate.fee) > 0 ? ` · Fee from €${Number(rate.fee).toFixed(2)}` : ''
        }`;
        right.appendChild(label);

        card.append(left, right);
        container.appendChild(card);
      });

      if (currencySelect) {
        const hasCurrent = data.some((r) => r.payout_currency === currencySelect.value);
        if (!hasCurrent && data[0]) {
          currencySelect.value = data[0].payout_currency;
        }
      }
      updateEstimator();

      const latest = data.map((r) => new Date(r.updated_at)).sort((a, b) => b - a)[0];
      if (updated && latest) {
        updated.textContent = `Last updated: ${latest.toLocaleString()}`;
      }
    });
})();
