/* Smart Travel & Money Transfer: Interactive Nepali Calendar (BS <-> AD), Holidays & Upcoming Festivals */
(() => {
  'use strict';

  const calendarRoot = document.getElementById('nepaliCalendarApp');
  if (!calendarRoot) return;

  const DC = window.DateConverter;
  const FEST = window.SMART_TRAVEL_FESTIVALS;
  const BRIDGE = window.SMART_TRAVEL_DATE_CONVERTER;

  if (typeof DC !== 'function' || !FEST) return;

  const BS_MIN_YEAR = 1975;
  const BS_MAX_YEAR = 2099;
  const BUNDLED_YEARS = new Set([2081, 2082, 2083, 2084]);
  const REMOTE_RAW_BASE = 'https://raw.githubusercontent.com/S4NKALP/nepali-calendar-api/main/data';
  const CACHE_YEAR_PREFIX = 'smart_travel_cal_year_v1_';
  const CACHE_HIST_PREFIX = 'smart_travel_cal_hist_v1_';
  const CACHE_COMMUNITY_KEY = 'smart_travel_cal_community_v1';

  const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

  const BS_MONTHS = {
    en: ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'],
    ne: ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कार्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'],
    pt: ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra']
  };

  const AD_MONTHS_SHORT = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ne: ['जन', 'फेब', 'मार्च', 'अप्रि', 'मे', 'जुन', 'जुला', 'अग', 'सेप्ट', 'अक्टो', 'नोभे', 'डिसे'],
    pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  };

  const AD_MONTHS_FULL = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ne: ['जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर'],
    pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  };

  const WEEKDAYS_SHORT = {
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    ne: ['आइत', 'सोम', 'मंगल', 'बुध', 'बिहि', 'शुक्र', 'शनि'],
    pt: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  };

  const WEEKDAYS_FULL = {
    Sunday: { en: 'Sunday', ne: 'आइतबार', pt: 'Domingo' },
    Monday: { en: 'Monday', ne: 'सोमबार', pt: 'Segunda-feira' },
    Tuesday: { en: 'Tuesday', ne: 'मंगलबार', pt: 'Terça-feira' },
    Wednesday: { en: 'Wednesday', ne: 'बुधबार', pt: 'Quarta-feira' },
    Thursday: { en: 'Thursday', ne: 'बिहिबार', pt: 'Quinta-feira' },
    Friday: { en: 'Friday', ne: 'शुक्रबार', pt: 'Sexta-feira' },
    Saturday: { en: 'Saturday', ne: 'शनिबार', pt: 'Sábado' }
  };

  const COPY = {
    en: {
      sectionTitle: 'Monthly Nepali Calendar',
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
      jumpToday: 'Today',
      selectMonth: 'BS Month',
      selectYear: 'BS Year',
      legendToday: 'Today',
      legendSaturday: 'Saturday (Weekly Holiday)',
      legendPublicHoliday: 'Public Holiday',
      legendFestival: 'Festival / Regional Holiday',
      legendProvisional: 'Provisional / Community',
      detailTitle: 'Selected Date Details',
      saturdayNote: 'Saturday (Weekly Holiday in Nepal)',
      todayBadge: 'Today',
      tithiLabel: 'Lunar Tithi',
      noEvents: 'No major festival or public holiday recorded for this date.',
      sourceRef: 'Reference source ↗',
      useConverterHint: 'Synced automatically with the Date Converter.',
      upcomingTitle: 'Upcoming Festivals & Holidays',
      upcomingSub: 'Browse upcoming Nepali celebrations, public holidays, and community events starting from Today in Nepal.',
      days30: 'Next 30 Days',
      days60: 'Next 60 Days',
      days90: 'Next 90 Days',
      filterAll: 'All Events',
      filterHoliday: 'Public Holidays',
      filterFestival: 'Festivals & Observances',
      filterCommunity: 'Community Events',
      upcomingEmpty: 'No recorded festivals or community events match this filter within the next {days} days.',
      countdownToday: 'Today',
      countdownTomorrow: 'Tomorrow',
      countdownInDays: 'In {days} days',
      viewOnCal: 'View in Calendar',
      metaUpdated: 'Last updated: {date}',
      metaSource: 'Dataset: S4NKALP Nepali Calendar API (MIT) & Nepal Panchang',
      metaUnofficial: 'Informational reference · Not officially endorsed by the Government of Nepal',
      scopeGazette: 'Verified dataset (2081–2083 BS Gazette & Panchang)',
      scopeProvisional: 'Provisional 2084 BS lunar schedule · Subject to Nepal Gazette notice',
      scopeHistorical: 'Historical dataset (1992–2080 BS via S4NKALP archive)',
      scopeConversionOnly: 'BS ↔ AD dates accurate; festival annotations available for 1992–2084 BS',
      statusCached: 'Offline cache active — displaying saved festival & holiday data.',
      statusUnavailable: 'Festival data could not be loaded right now. Calendar dates remain accurate.',
      statusLoadingHist: 'Loading festival details for {month} {year} BS…',
      retryBtn: 'Retry'
    },
    ne: {
      sectionTitle: 'मासिक नेपाली पात्रो',
      prevMonth: 'अघिल्लो महिना',
      nextMonth: 'अर्को महिना',
      jumpToday: 'आज',
      selectMonth: 'महिना',
      selectYear: 'वर्ष',
      legendToday: 'आज',
      legendSaturday: 'शनिबार (साप्ताहिक बिदा)',
      legendPublicHoliday: 'सार्वजनिक बिदा',
      legendFestival: 'चाडपर्व / प्रादेशिक बिदा',
      legendProvisional: 'अनुमानित / समुदाय',
      detailTitle: 'छानिएको मितिको विवरण',
      saturdayNote: 'शनिबार (नेपालको साप्ताहिक बिदा)',
      todayBadge: 'आज',
      tithiLabel: 'तिथि',
      noEvents: 'यस मितिमा कुनै प्रमुख चाडपर्व वा सार्वजनिक बिदा रेकर्ड गरिएको छैन।',
      sourceRef: 'सन्दर्भ स्रोत ↗',
      useConverterHint: 'मिति रूपान्तरण (Date Converter) सँग स्वचालित जोडिएको छ।',
      upcomingTitle: 'आउँदा चाडपर्व र सार्वजनिक बिदाहरू',
      upcomingSub: 'नेपालको आजको मितिदेखि आउँदा ३०, ६० र ९० दिनका चाडपर्व, बिदा र समुदाय कार्यक्रमहरू हेर्नुहोस्।',
      days30: 'आउँदो ३० दिन',
      days60: 'आउँदो ६० दिन',
      days90: 'आउँदो ९० दिन',
      filterAll: 'सबै कार्यक्रम',
      filterHoliday: 'सार्वजनिक बिदा',
      filterFestival: 'चाडपर्व र दिवस',
      filterCommunity: 'समुदाय कार्यक्रम',
      upcomingEmpty: 'आउँदो {days} दिनभित्र यो छनोटमा पर्ने कुनै चाडपर्व वा कार्यक्रम छैनन्।',
      countdownToday: 'आज',
      countdownTomorrow: 'भोलि',
      countdownInDays: '{days} दिन बाँकी',
      viewOnCal: 'पात्रोमा हेर्नुहोस्',
      metaUpdated: 'अन्तिम अद्यावधिक: {date}',
      metaSource: 'डेटा स्रोत: S4NKALP Nepali Calendar API (MIT) र नेपाल पञ्चाङ्ग',
      metaUnofficial: 'जानकारीमूलक पात्रो · नेपाल सरकारद्वारा आधिकारिक अनुमोदित होइन',
      scopeGazette: 'प्रमाणित पात्रो विवरण (२०८१–२०८३ बि.सं.)',
      scopeProvisional: '२०८४ बि.सं. अनुमानित पञ्चाङ्ग तालिका · राजपत्र सूचनाको अधीनमा',
      scopeHistorical: 'ऐतिहासिक पात्रो विवरण (१९९२–२०८० बि.सं.)',
      scopeConversionOnly: 'BS ↔ AD मिति सही छ; चाडपर्व विवरण १९९२–२०८४ बि.सं. मा उपलब्ध छ',
      statusCached: 'अफलाइन क्यास सक्रिय छ — सुरक्षित गरिएको चाडपर्व विवरण देखाइँदैछ।',
      statusUnavailable: 'अहिले चाडपर्व विवरण लोड हुन सकेन, तर पात्रोको मिति पूर्णतः सही छ।',
      statusLoadingHist: '{year} {month} को चाडपर्व विवरण लोड हुँदैछ…',
      retryBtn: 'पुन: प्रयास गर्नुहोस्'
    },
    pt: {
      sectionTitle: 'Calendário Mensal Nepalês',
      prevMonth: 'Mês anterior',
      nextMonth: 'Mês seguinte',
      jumpToday: 'Hoje',
      selectMonth: 'Mês BS',
      selectYear: 'Ano BS',
      legendToday: 'Hoje',
      legendSaturday: 'Sábado (Descanso Semanal)',
      legendPublicHoliday: 'Feriado Público',
      legendFestival: 'Festival / Feriado Regional',
      legendProvisional: 'Provisório / Comunitário',
      detailTitle: 'Detalhes da Data Selecionada',
      saturdayNote: 'Sábado (Feriado Semanal no Nepal)',
      todayBadge: 'Hoje',
      tithiLabel: 'Tithi Lunar',
      noEvents: 'Sem festivais principais ou feriados registados para esta data.',
      sourceRef: 'Fonte de referência ↗',
      useConverterHint: 'Sincronizado automaticamente com o Conversor de Datas.',
      upcomingTitle: 'Próximos Festivais e Feriados',
      upcomingSub: 'Consulte os próximos festivais nepaleses, feriados públicos e eventos comunitários a partir de hoje no Nepal.',
      days30: 'Próximos 30 Dias',
      days60: 'Próximos 60 Dias',
      days90: 'Próximos 90 Dias',
      filterAll: 'Todos',
      filterHoliday: 'Feriados Públicos',
      filterFestival: 'Festivais e Culturais',
      filterCommunity: 'Eventos Comunitários',
      upcomingEmpty: 'Nenhum festival ou evento encontrado para este filtro nos próximos {days} dias.',
      countdownToday: 'Hoje',
      countdownTomorrow: 'Amanhã',
      countdownInDays: 'Em {days} dias',
      viewOnCal: 'Ver no Calendário',
      metaUpdated: 'Última atualização: {date}',
      metaSource: 'Fonte: S4NKALP Nepali Calendar API (MIT) e Panchang do Nepal',
      metaUnofficial: 'Referência informativa · Sem aprovação oficial do Governo do Nepal',
      scopeGazette: 'Conjunto verificado (2081–2083 BS · Gazeta e Panchang)',
      scopeProvisional: 'Previsão lunar provisória 2084 BS · Sujeito a confirmação oficial',
      scopeHistorical: 'Arquivo histórico (1992–2080 BS via S4NKALP)',
      scopeConversionOnly: 'Conversão BS ↔ AD exata; eventos disponíveis para 1992–2084 BS',
      statusCached: 'Cache offline ativo — a apresentar dados guardados anteriormente.',
      statusUnavailable: 'Dados de festivais indisponíveis de momento. As datas do calendário permanecem exatas.',
      statusLoadingHist: 'A carregar detalhes de {month} {year} BS…',
      retryBtn: 'Tentar novamente'
    }
  };

  const dom = {
    sectionTitle: document.getElementById('calSectionTitle'),
    monthHeading: document.getElementById('calMonthHeading'),
    adSubHeading: document.getElementById('calAdSubHeading'),
    prevBtn: document.getElementById('calPrevBtn'),
    nextBtn: document.getElementById('calNextBtn'),
    todayBtn: document.getElementById('calTodayJumpBtn'),
    monthSelect: document.getElementById('calMonthSelect'),
    yearSelect: document.getElementById('calYearSelect'),
    statusBanner: document.getElementById('calStatusBanner'),
    statusText: document.getElementById('calStatusText'),
    retryBtn: document.getElementById('calRetryBtn'),
    weekdaysRow: document.getElementById('calWeekdaysRow'),
    grid: document.getElementById('calGrid'),
    legend: document.getElementById('calLegend'),
    detailTitle: document.getElementById('calDetailSectionTitle'),
    detailBsDate: document.getElementById('calDetailBsDate'),
    detailAdDate: document.getElementById('calDetailAdDate'),
    detailTithi: document.getElementById('calDetailTithi'),
    detailWeekday: document.getElementById('calDetailWeekday'),
    detailBadges: document.getElementById('calDetailBadges'),
    detailEventsList: document.getElementById('calDetailEventsList'),
    detailHint: document.getElementById('calDetailHint'),
    upcomingTitle: document.getElementById('upcomingHeading'),
    upcomingSub: document.getElementById('upcomingSub'),
    upcomingWindowBtns: [...document.querySelectorAll('[data-upcoming-days]')],
    upcomingCatBtns: [...document.querySelectorAll('[data-upcoming-cat]')],
    upcomingList: document.getElementById('upcomingList'),
    metaUpdated: document.getElementById('calMetaUpdated'),
    metaSource: document.getElementById('calMetaSource'),
    metaUnofficial: document.getElementById('calMetaUnofficial'),
    metaScope: document.getElementById('calMetaScope')
  };

  const pad2 = (n) => String(n).padStart(2, '0');
  const formatIso = (y, m, d) => `${String(y).padStart(4, '0')}-${pad2(m)}-${pad2(d)}`;
  const toNepaliDigits = (val) => String(val).replace(/[0-9]/g, (d) => NEPALI_DIGITS[Number(d)]);
  const fmtNum = (val, lang) => (lang === 'ne' ? toNepaliDigits(val) : String(val));

  const sanitizeHttpUrl = (raw) => {
    if (!raw || typeof raw !== 'string') return '';
    try {
      const url = new URL(raw, window.location.origin);
      if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
    } catch (_err) {
      return '';
    }
    return '';
  };

  const getTodayNepal = () => {
    let adIso;
    if (BRIDGE && typeof BRIDGE.getKathmanduTodayAd === 'function') {
      adIso = BRIDGE.getKathmanduTodayAd().iso;
    } else {
      const now = new Date();
      adIso = formatIso(now.getFullYear(), now.getMonth() + 1, now.getDate());
    }
    const bs = new DC(adIso).toBs();
    return {
      adIso,
      bsYear: bs.year,
      bsMonth: bs.month,
      bsDay: bs.date,
      bsIso: formatIso(bs.year, bs.month, bs.date)
    };
  };

  const today = getTodayNepal();

  const state = {
    lang: BRIDGE ? BRIDGE.getLang() : 'en',
    viewYear: today.bsYear,
    viewMonth: today.bsMonth,
    selectedBsIso: today.bsIso,
    upcomingDays: 30,
    upcomingCategory: 'all',
    yearDatasets: new Map(), // year -> { data, mode: 'bundled'|'cached' }
    histMonthCache: new Map(), // 'YYYY-M' -> map of day -> { tithi, events }
    communityEvents: [], // from Supabase calendar_events
    statusMessage: null, // { type: 'info'|'warn', text, showRetry }
    lastUpdatedDate: '2026-12-12'
  };

  const getBsMonthLength = (y, m) => {
    if (BRIDGE && typeof BRIDGE.getBsMonthLength === 'function') return BRIDGE.getBsMonthLength(y, m);
    for (let d = 32; d >= 29; d--) {
      try {
        new DC(`${y}-${m}-${d}`).toAd();
        return d;
      } catch (_err) {
        // continue
      }
    }
    return 30;
  };

  const getMonthStartWeekdayIndex = (y, m) => {
    const firstAd = new DC(`${y}-${m}-1`).toAd();
    const utc = new Date(Date.UTC(firstAd.year, firstAd.month - 1, firstAd.date));
    return utc.getUTCDay(); // 0 = Sunday .. 6 = Saturday
  };

  const diffDaysAd = (adIsoFrom, adIsoTo) => {
    const [y1, m1, d1] = adIsoFrom.split('-').map(Number);
    const [y2, m2, d2] = adIsoTo.split('-').map(Number);
    const ms1 = Date.UTC(y1, m1 - 1, d1);
    const ms2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((ms2 - ms1) / 86400000);
  };

  const safeLsGet = (key) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_err) {
      return null;
    }
  };

  const safeLsSet = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage quota / privacy blocks
    }
  };

  const fetchWithTimeout = async (url, options = {}, timeoutMs = 4000) => {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, { ...options, signal: ctrl ? ctrl.signal : undefined });
      return resp;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  // Load bundled JSON for 2081-2084 BS with localStorage cache fallback
  const loadBundledYear = async (year) => {
    if (!BUNDLED_YEARS.has(year)) return null;
    if (state.yearDatasets.has(year)) return state.yearDatasets.get(year);

    const cacheKey = `${CACHE_YEAR_PREFIX}${year}`;
    try {
      const resp = await fetchWithTimeout(`data/calendar/${year}.json?v=20261212b`, {}, 4500);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      safeLsSet(cacheKey, json);
      const record = { data: json, sourceMode: 'bundled' };
      state.yearDatasets.set(year, record);
      if (json.lastUpdated) state.lastUpdatedDate = json.lastUpdated;
      return record;
    } catch (_err) {
      const cached = safeLsGet(cacheKey);
      if (cached && cached.months) {
        const record = { data: cached, sourceMode: 'cached' };
        state.yearDatasets.set(year, record);
        return record;
      }
      const failRecord = { data: null, sourceMode: 'unavailable' };
      state.yearDatasets.set(year, failRecord);
      return failRecord;
    }
  };

  // Load historical 1992-2080 BS monthly data on-demand from S4NKALP raw repo with localStorage cache
  const loadHistoricalMonth = async (year, month) => {
    if (year < 1992 || year > 2080) return null;
    const key = `${year}-${month}`;
    if (state.histMonthCache.has(key)) return state.histMonthCache.get(key);

    const lsKey = `${CACHE_HIST_PREFIX}${year}_${month}`;
    const cachedRaw = safeLsGet(lsKey);
    const parseS4Month = (rawJson, sourceMode) => {
      const mapDay = new Map();
      const mapD = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };
      const toInt = (s) => Number(String(s || '').replace(/[०-९]/g, (c) => mapD[c]));
      (rawJson.days || []).forEach((cell) => {
        if (!cell || !cell.n || !cell.n.trim()) return;
        const dNum = toInt(cell.n);
        if (!dNum || dNum < 1 || dNum > 32) return;
        const bsIso = formatIso(year, month, dNum);
        const events = FEST.classifyRawDay(cell.f || '', {
          year,
          month,
          day: dNum,
          bsIso,
          weekday: cell.d,
          isHoliday: Boolean(cell.h),
          provisional: false
        });
        mapDay.set(dNum, {
          tithi: (cell.t || '').trim(),
          events
        });
      });
      return { daysMap: mapDay, sourceMode };
    };

    try {
      const resp = await fetchWithTimeout(`${REMOTE_RAW_BASE}/${year}/${month}.json`, {}, 3500);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      safeLsSet(lsKey, json);
      const parsed = parseS4Month(json, 'live');
      state.histMonthCache.set(key, parsed);
      return parsed;
    } catch (_err) {
      if (cachedRaw) {
        const parsed = parseS4Month(cachedRaw, 'cached');
        state.histMonthCache.set(key, parsed);
        return parsed;
      }
      const failed = { daysMap: new Map(), sourceMode: 'unavailable' };
      state.histMonthCache.set(key, failed);
      return failed;
    }
  };

  // Load owner-published community events from Supabase (additive overlay, never modifies core dates)
  const loadCommunityEvents = async () => {
    const cfg = window.SMART_TRAVEL_SUPABASE;
    if (!cfg || !cfg.url || !cfg.publishableKey || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) {
      return;
    }
    const url = `${cfg.url}/rest/v1/calendar_events?is_published=eq.true&select=id,bs_year,bs_month,bs_day,bs_date,ad_date,category,title,description,verification_status,source_name,source_url,is_featured&order=ad_date.asc`;
    try {
      const resp = await fetchWithTimeout(
        url,
        {
          headers: {
            apikey: cfg.publishableKey,
            Authorization: `Bearer ${cfg.publishableKey}`
          }
        },
        4000
      );
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const rows = await resp.json();
      if (Array.isArray(rows)) {
        state.communityEvents = rows;
        safeLsSet(CACHE_COMMUNITY_KEY, rows);
      }
    } catch (_err) {
      const cached = safeLsGet(CACHE_COMMUNITY_KEY);
      if (Array.isArray(cached)) {
        state.communityEvents = cached;
      }
    }
  };

  const resolveEventDetails = (ev, year) => {
    const isProvYear = year >= 2084;
    if (ev.isCommunity) {
      return {
        key: ev.key,
        category: 'community_event',
        categoryBadge: ev.rawCategory || '',
        status: ev.verificationStatus === 'provisional' ? 'provisional' : 'verified_community',
        titles: ev.titles,
        descriptions: ev.descriptions,
        sourceName: ev.sourceName || 'Smart Travel Lisbon',
        sourceUrl: sanitizeHttpUrl(ev.sourceUrl),
        isCommunity: true,
        isFeatured: Boolean(ev.isFeatured)
      };
    }

    const catEntry = ev.key && FEST.CATALOG[ev.key];
    if (catEntry) {
      return {
        key: ev.key,
        category: ev.category || catEntry.category,
        status: ev.status || (isProvYear ? 'provisional' : catEntry.status),
        titles: catEntry.titles,
        descriptions: catEntry.descriptions,
        sourceName: isProvYear ? 'Nepal Panchang Forecast / S4NKALP' : catEntry.sourceName,
        sourceUrl: sanitizeHttpUrl(catEntry.sourceUrl),
        isCommunity: false
      };
    }

    return {
      key: ev.key || 'observance',
      category: ev.category || 'observance',
      status: ev.status || (isProvYear ? 'provisional' : 'observance'),
      titles: ev.titles || { en: ev.rawNe || 'Cultural Observance', ne: ev.rawNe || 'पर्व', pt: ev.rawNe || 'Observância' },
      descriptions: ev.descriptions || {
        en: 'Traditional Nepali calendar observance.',
        ne: 'नेपाली पात्रोमा उल्लेखित पर्व वा तिथि।',
        pt: 'Observância tradicional no calendário nepalês.'
      },
      sourceName: 'S4NKALP Nepali Calendar API (MIT)',
      sourceUrl: sanitizeHttpUrl('https://github.com/S4NKALP/nepali-calendar-api'),
      isCommunity: false
    };
  };

  const getDayInfo = (bsYear, bsMonth, bsDay) => {
    const bsIso = formatIso(bsYear, bsMonth, bsDay);
    let tithi = '';
    let events = [];

    if (BUNDLED_YEARS.has(bsYear)) {
      const record = state.yearDatasets.get(bsYear);
      if (record && record.data && Array.isArray(record.data.months)) {
        const mObj = record.data.months[bsMonth - 1];
        if (mObj && Array.isArray(mObj.days)) {
          const dObj = mObj.days.find((x) => x.day === bsDay);
          if (dObj) {
            tithi = dObj.tithi || '';
            if (Array.isArray(dObj.events)) {
              events = dObj.events.map((ev) => resolveEventDetails(ev, bsYear));
            }
          }
        }
      }
    } else if (bsYear >= 1992 && bsYear <= 2080) {
      const hist = state.histMonthCache.get(`${bsYear}-${bsMonth}`);
      if (hist && hist.daysMap && hist.daysMap.has(bsDay)) {
        const hDay = hist.daysMap.get(bsDay);
        tithi = hDay.tithi || '';
        events = (hDay.events || []).map((ev) => resolveEventDetails(ev, bsYear));
      }
    }

    // Merge owner-published community events additively
    state.communityEvents.forEach((ce) => {
      if (Number(ce.bs_year) === bsYear && Number(ce.bs_month) === bsMonth && Number(ce.bs_day) === bsDay) {
        events.push(
          resolveEventDetails(
            {
              isCommunity: true,
              key: `community-${ce.id}`,
              rawCategory: ce.category,
              verificationStatus: ce.verification_status,
              titles: {
                en: ce.title?.en || ce.title?.ne || ce.title?.pt || 'Community Event',
                ne: ce.title?.ne || ce.title?.en || 'समुदाय कार्यक्रम',
                pt: ce.title?.pt || ce.title?.en || 'Evento Comunitário'
              },
              descriptions: {
                en: ce.description?.en || ce.description?.ne || ce.description?.pt || '',
                ne: ce.description?.ne || ce.description?.en || '',
                pt: ce.description?.pt || ce.description?.en || ''
              },
              sourceName: ce.source_name,
              sourceUrl: ce.source_url,
              isFeatured: ce.is_featured
            },
            bsYear
          )
        );
      }
    });

    return { bsIso, tithi, events };
  };

  const populateSelectors = () => {
    const lang = state.lang;
    if (dom.monthSelect) {
      dom.monthSelect.innerHTML = '';
      BS_MONTHS[lang].forEach((mName, idx) => {
        const m = idx + 1;
        const opt = document.createElement('option');
        opt.value = String(m);
        opt.textContent = `${fmtNum(pad2(m), lang)} · ${mName}`;
        dom.monthSelect.appendChild(opt);
      });
      dom.monthSelect.value = String(state.viewMonth);
    }
    if (dom.yearSelect) {
      dom.yearSelect.innerHTML = '';
      for (let y = BS_MIN_YEAR; y <= BS_MAX_YEAR; y++) {
        const opt = document.createElement('option');
        opt.value = String(y);
        opt.textContent = BUNDLED_YEARS.has(y) ? `${fmtNum(y, lang)} BS ★` : fmtNum(y, lang);
        dom.yearSelect.appendChild(opt);
      }
      dom.yearSelect.value = String(state.viewYear);
    }
  };

  const renderStatusBanner = () => {
    if (!dom.statusBanner || !dom.statusText) return;
    if (!state.statusMessage) {
      dom.statusBanner.hidden = true;
      return;
    }
    dom.statusBanner.hidden = false;
    dom.statusBanner.classList.toggle('is-warn', state.statusMessage.type === 'warn');
    dom.statusText.textContent = state.statusMessage.text;
    if (dom.retryBtn) {
      dom.retryBtn.hidden = !state.statusMessage.showRetry;
      dom.retryBtn.textContent = COPY[state.lang].retryBtn;
    }
  };

  const renderWeekdays = () => {
    if (!dom.weekdaysRow) return;
    dom.weekdaysRow.innerHTML = '';
    WEEKDAYS_SHORT[state.lang].forEach((label, idx) => {
      const cell = document.createElement('div');
      cell.className = idx === 6 ? 'cal-weekday is-sat' : 'cal-weekday';
      cell.textContent = label;
      dom.weekdaysRow.appendChild(cell);
    });
  };

  const renderCalendarGrid = () => {
    const t = COPY[state.lang];
    const lang = state.lang;
    const y = state.viewYear;
    const m = state.viewMonth;
    const monthDays = getBsMonthLength(y, m);
    const startOffset = getMonthStartWeekdayIndex(y, m);
    const firstAd = new DC(`${y}-${m}-1`).toAd();
    const lastAd = new DC(`${y}-${m}-${monthDays}`).toAd();

    const bsMonthName = BS_MONTHS[lang][m - 1];
    const bsMonthEn = BS_MONTHS.en[m - 1];
    const bsMonthNe = BS_MONTHS.ne[m - 1];

    if (dom.monthHeading) {
      dom.monthHeading.textContent =
        lang === 'ne'
          ? `${bsMonthNe} ${toNepaliDigits(y)} बि.सं. (${bsMonthEn} ${y})`
          : `${bsMonthName} ${y} BS · ${bsMonthNe} ${toNepaliDigits(y)}`;
    }

    if (dom.adSubHeading) {
      const adStartLabel = `${AD_MONTHS_SHORT[lang][firstAd.month - 1]} ${fmtNum(firstAd.date, lang)}`;
      const adEndLabel = `${AD_MONTHS_SHORT[lang][lastAd.month - 1]} ${fmtNum(lastAd.date, lang)}, ${fmtNum(lastAd.year, lang)}`;
      const yearPart = firstAd.year !== lastAd.year ? ` ${fmtNum(firstAd.year, lang)} –` : '';
      dom.adSubHeading.textContent = `${adStartLabel}${yearPart} – ${adEndLabel} AD · ${fmtNum(monthDays, lang)} days`;
    }

    if (dom.prevBtn) dom.prevBtn.disabled = y === BS_MIN_YEAR && m === 1;
    if (dom.nextBtn) dom.nextBtn.disabled = y === BS_MAX_YEAR && m === 12;

    if (!dom.grid) return;
    dom.grid.innerHTML = '';

    for (let blank = 0; blank < startOffset; blank++) {
      const spacer = document.createElement('div');
      spacer.className = 'cal-day-empty';
      spacer.setAttribute('aria-hidden', 'true');
      dom.grid.appendChild(spacer);
    }

    for (let day = 1; day <= monthDays; day++) {
      const adObj = new DC(`${y}-${m}-${day}`).toAd();
      const adIso = formatIso(adObj.year, adObj.month, adObj.date);
      const bsIso = formatIso(y, m, day);
      const isSat = adObj.day === 'Saturday';
      const isToday = bsIso === today.bsIso;
      const isSelected = bsIso === state.selectedBsIso;
      const { tithi, events } = getDayInfo(y, m, day);

      const hasConfirmedHoliday = events.some((e) => e.status === 'confirmed_holiday');
      const hasProvisionalHoliday = events.some((e) => e.status === 'provisional' && e.category === 'public_holiday');
      const hasRegionalOrFestival = events.some(
        (e) =>
          e.status === 'confirmed_regional' ||
          e.category === 'festival' ||
          e.category === 'regional_holiday' ||
          e.category === 'observance'
      );
      const hasCommunity = events.some((e) => e.isCommunity);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day';
      if (isSat) btn.classList.add('is-saturday');
      if (hasConfirmedHoliday) btn.classList.add('is-public-holiday');
      else if (hasProvisionalHoliday) btn.classList.add('is-provisional-holiday');
      else if (hasRegionalOrFestival) btn.classList.add('is-festival-day');
      if (hasCommunity) btn.classList.add('has-community');
      if (isToday) btn.classList.add('is-today');
      if (isSelected) btn.classList.add('is-selected');

      const eventSummaryForAria = events.map((e) => e.titles[lang] || e.titles.en).join(', ');
      btn.setAttribute(
        'aria-label',
        `${bsMonthName} ${day}, ${y} BS (${adObj.date} ${AD_MONTHS_SHORT.en[adObj.month - 1]} ${adObj.year} AD)${
          isSat ? ', Saturday' : ''
        }${isToday ? ', Today' : ''}${eventSummaryForAria ? `, ${eventSummaryForAria}` : ''}`
      );
      btn.setAttribute('aria-pressed', String(isSelected));

      const topRow = document.createElement('span');
      topRow.className = 'cal-day-top';

      const digitsPair = document.createElement('span');
      digitsPair.className = 'cal-day-nums';
      const primaryNum = document.createElement('strong');
      primaryNum.className = 'cal-day-primary';
      primaryNum.textContent = lang === 'ne' ? toNepaliDigits(day) : String(day);
      const secondaryNum = document.createElement('span');
      secondaryNum.className = 'cal-day-alt';
      secondaryNum.textContent = lang === 'ne' ? String(day) : toNepaliDigits(day);
      digitsPair.append(primaryNum, secondaryNum);

      const adSmall = document.createElement('span');
      adSmall.className = 'cal-day-ad';
      adSmall.textContent = `${adObj.date} ${AD_MONTHS_SHORT[lang][adObj.month - 1]}`;

      topRow.append(digitsPair, adSmall);
      btn.appendChild(topRow);

      // Visual indicator dot / Today tag + brief event label
      const foot = document.createElement('span');
      foot.className = 'cal-day-foot';

      if (isToday) {
        const tag = document.createElement('span');
        tag.className = 'cal-day-today-tag';
        tag.textContent = t.todayBadge;
        foot.appendChild(tag);
      }

      if (events.length) {
        const firstEv = events[0];
        const evSnippet = document.createElement('span');
        evSnippet.className = 'cal-day-event-text';
        const marker =
          hasConfirmedHoliday ? '★ ' : hasProvisionalHoliday ? '○ ' : hasCommunity ? '+ ' : '✦ ';
        evSnippet.textContent = marker + (firstEv.titles[lang] || firstEv.titles.en);
        foot.appendChild(evSnippet);
        if (events.length > 1) {
          const extraCount = document.createElement('span');
          extraCount.className = 'cal-day-more';
          extraCount.textContent = `+${fmtNum(events.length - 1, lang)}`;
          foot.appendChild(extraCount);
        }
      } else if (tithi && !isToday) {
        const tithiEl = document.createElement('span');
        tithiEl.className = 'cal-day-tithi-mini';
        tithiEl.textContent = tithi;
        foot.appendChild(tithiEl);
      }

      btn.appendChild(foot);
      btn.addEventListener('click', () => handleSelectDate(bsIso, adIso, { syncConverter: true }));
      dom.grid.appendChild(btn);
    }

    renderMetaScope();
  };

  const renderInspector = () => {
    const t = COPY[state.lang];
    const lang = state.lang;
    const [y, m, d] = state.selectedBsIso.split('-').map(Number);
    const adObj = new DC(`${y}-${m}-${d}`).toAd();
    const adIso = formatIso(adObj.year, adObj.month, adObj.date);
    const isSat = adObj.day === 'Saturday';
    const isToday = state.selectedBsIso === today.bsIso;
    const { tithi, events } = getDayInfo(y, m, d);

    const bsMonthName = BS_MONTHS[lang][m - 1];
    const adMonthName = AD_MONTHS_FULL[lang][adObj.month - 1];
    const weekdayName = (WEEKDAYS_FULL[adObj.day] && WEEKDAYS_FULL[adObj.day][lang]) || adObj.day;

    if (dom.detailTitle) dom.detailTitle.textContent = t.detailTitle;
    if (dom.detailBsDate) {
      dom.detailBsDate.textContent =
        lang === 'ne'
          ? `${toNepaliDigits(d)} ${bsMonthName} ${toNepaliDigits(y)} बि.सं. (${d} ${BS_MONTHS.en[m - 1]} ${y} BS)`
          : `${d} ${bsMonthName} ${y} BS (${toNepaliDigits(d)} ${BS_MONTHS.ne[m - 1]} ${toNepaliDigits(y)})`;
    }
    if (dom.detailAdDate) {
      dom.detailAdDate.textContent =
        lang === 'pt'
          ? `${adObj.date} de ${adMonthName} de ${adObj.year} AD (${adIso})`
          : `${fmtNum(adObj.date, lang)} ${adMonthName} ${fmtNum(adObj.year, lang)} AD (${adIso})`;
    }
    if (dom.detailWeekday) dom.detailWeekday.textContent = weekdayName;
    if (dom.detailTithi) {
      dom.detailTithi.textContent = tithi ? `${t.tithiLabel}: ${tithi}` : '';
      dom.detailTithi.hidden = !tithi;
    }

    if (dom.detailBadges) {
      dom.detailBadges.innerHTML = '';
      if (isToday) {
        const b = document.createElement('span');
        b.className = 'cal-detail-tag is-today';
        b.textContent = t.todayBadge;
        dom.detailBadges.appendChild(b);
      }
      if (isSat) {
        const b = document.createElement('span');
        b.className = 'cal-detail-tag is-sat';
        b.textContent = t.saturdayNote;
        dom.detailBadges.appendChild(b);
      }
      dom.detailBadges.hidden = dom.detailBadges.children.length === 0;
    }

    if (dom.detailHint) dom.detailHint.textContent = t.useConverterHint;

    if (!dom.detailEventsList) return;
    dom.detailEventsList.innerHTML = '';

    if (!events.length) {
      const empty = document.createElement('p');
      empty.className = 'cal-detail-empty';
      empty.textContent = t.noEvents;
      dom.detailEventsList.appendChild(empty);
      return;
    }

    events.forEach((ev) => {
      const card = document.createElement('article');
      card.className = `cal-event-item status-${ev.status}`;

      const topLine = document.createElement('div');
      topLine.className = 'cal-event-meta-line';
      const catLabel = ev.isCommunity && ev.categoryBadge
        ? ev.categoryBadge
        : (FEST.CATEGORY_META[ev.category] && FEST.CATEGORY_META[ev.category][lang]) || ev.category;
      const statusLabel = (FEST.STATUS_META[ev.status] && FEST.STATUS_META[ev.status][lang]) || ev.status;

      const statusTag = document.createElement('span');
      statusTag.className = `cal-status-mark status-${ev.status}`;
      statusTag.textContent = statusLabel;

      const catText = document.createElement('span');
      catText.className = 'cal-cat-text';
      catText.textContent = catLabel;

      topLine.append(statusTag, catText);

      const title = document.createElement('h3');
      title.textContent = ev.titles[lang] || ev.titles.en;

      const desc = document.createElement('p');
      desc.textContent = ev.descriptions[lang] || ev.descriptions.en || '';

      card.append(topLine, title);
      if (desc.textContent) card.appendChild(desc);

      if (ev.sourceUrl) {
        const srcLink = document.createElement('a');
        srcLink.className = 'cal-event-source';
        srcLink.href = ev.sourceUrl;
        srcLink.target = '_blank';
        srcLink.rel = 'noopener noreferrer';
        srcLink.textContent = `${ev.sourceName || t.sourceRef} ↗`;
        card.appendChild(srcLink);
      }

      dom.detailEventsList.appendChild(card);
    });
  };

  const collectUpcomingEvents = (windowDays) => {
    const startAd = today.adIso;
    const candidateYears = new Set([today.bsYear, today.bsYear + 1]);
    const collected = [];

    candidateYears.forEach((y) => {
      if (BUNDLED_YEARS.has(y)) {
        const record = state.yearDatasets.get(y);
        if (record && record.data && Array.isArray(record.data.months)) {
          record.data.months.forEach((mObj) => {
            (mObj.days || []).forEach((dObj) => {
              if (!Array.isArray(dObj.events) || !dObj.events.length) return;
              const delta = diffDaysAd(startAd, dObj.ad);
              if (delta < 0 || delta > windowDays) return;
              const bsIso = formatIso(y, mObj.month, dObj.day);
              dObj.events.forEach((ev) => {
                collected.push({
                  bsYear: y,
                  bsMonth: mObj.month,
                  bsDay: dObj.day,
                  bsIso,
                  adIso: dObj.ad,
                  daysRemaining: delta,
                  event: resolveEventDetails(ev, y)
                });
              });
            });
          });
        }
      }
    });

    // Include community events in window
    state.communityEvents.forEach((ce) => {
      const delta = diffDaysAd(startAd, ce.ad_date);
      if (delta < 0 || delta > windowDays) return;
      const y = Number(ce.bs_year);
      const m = Number(ce.bs_month);
      const d = Number(ce.bs_day);
      collected.push({
        bsYear: y,
        bsMonth: m,
        bsDay: d,
        bsIso: formatIso(y, m, d),
        adIso: ce.ad_date,
        daysRemaining: delta,
        event: resolveEventDetails(
          {
            isCommunity: true,
            key: `community-${ce.id}`,
            rawCategory: ce.category,
            verificationStatus: ce.verification_status,
            titles: {
              en: ce.title?.en || ce.title?.ne || 'Community Event',
              ne: ce.title?.ne || ce.title?.en || 'समुदाय कार्यक्रम',
              pt: ce.title?.pt || ce.title?.en || 'Evento Comunitário'
            },
            descriptions: {
              en: ce.description?.en || ce.description?.ne || '',
              ne: ce.description?.ne || ce.description?.en || '',
              pt: ce.description?.pt || ce.description?.en || ''
            },
            sourceName: ce.source_name,
            sourceUrl: ce.source_url,
            isFeatured: ce.is_featured
          },
          y
        )
      });
    });

    collected.sort((a, b) => a.daysRemaining - b.daysRemaining);
    return collected;
  };

  const renderUpcoming = () => {
    const t = COPY[state.lang];
    const lang = state.lang;
    if (dom.upcomingTitle) dom.upcomingTitle.textContent = t.upcomingTitle;
    if (dom.upcomingSub) dom.upcomingSub.textContent = t.upcomingSub;

    dom.upcomingWindowBtns.forEach((btn) => {
      const days = Number(btn.dataset.upcomingDays);
      const active = days === state.upcomingDays;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (days === 30) btn.textContent = t.days30;
      else if (days === 60) btn.textContent = t.days60;
      else if (days === 90) btn.textContent = t.days90;
    });

    dom.upcomingCatBtns.forEach((btn) => {
      const cat = btn.dataset.upcomingCat;
      const active = cat === state.upcomingCategory;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (cat === 'all') btn.textContent = t.filterAll;
      else if (cat === 'public_holiday') btn.textContent = t.filterHoliday;
      else if (cat === 'observance') btn.textContent = t.filterFestival;
      else if (cat === 'community') btn.textContent = t.filterCommunity;
    });

    if (!dom.upcomingList) return;
    dom.upcomingList.innerHTML = '';

    const allInWindow = collectUpcomingEvents(state.upcomingDays);
    const filtered = allInWindow.filter((item) => {
      const ev = item.event;
      if (state.upcomingCategory === 'all') return true;
      if (state.upcomingCategory === 'public_holiday') {
        return ev.category === 'public_holiday' || ev.category === 'regional_holiday';
      }
      if (state.upcomingCategory === 'observance') {
        return !ev.isCommunity && (ev.category === 'observance' || ev.category === 'festival' || ev.category === 'regional_holiday');
      }
      if (state.upcomingCategory === 'community') {
        return ev.isCommunity;
      }
      return true;
    });

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'upcoming-empty';
      empty.textContent = t.upcomingEmpty.replace('{days}', fmtNum(state.upcomingDays, lang));
      dom.upcomingList.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const ev = item.event;
      const card = document.createElement('article');
      card.className = `upcoming-card status-${ev.status}`;

      const head = document.createElement('div');
      head.className = 'upcoming-card-head';

      const countdown = document.createElement('span');
      countdown.className = item.daysRemaining === 0 ? 'upcoming-countdown is-now' : 'upcoming-countdown';
      countdown.textContent =
        item.daysRemaining === 0
          ? t.countdownToday
          : item.daysRemaining === 1
            ? t.countdownTomorrow
            : t.countdownInDays.replace('{days}', fmtNum(item.daysRemaining, lang));

      const statusBadge = document.createElement('span');
      statusBadge.className = `cal-status-mark status-${ev.status}`;
      statusBadge.textContent = (FEST.STATUS_META[ev.status] && FEST.STATUS_META[ev.status][lang]) || ev.status;

      head.append(countdown, statusBadge);

      const title = document.createElement('h3');
      title.textContent = ev.titles[lang] || ev.titles.en;

      const datesRow = document.createElement('div');
      datesRow.className = 'upcoming-dates';
      const [ay, am, ad] = item.adIso.split('-').map(Number);
      const bsLabel =
        lang === 'ne'
          ? `${toNepaliDigits(item.bsDay)} ${BS_MONTHS.ne[item.bsMonth - 1]} ${toNepaliDigits(item.bsYear)} बि.सं.`
          : `${item.bsDay} ${BS_MONTHS[lang][item.bsMonth - 1]} ${item.bsYear} BS`;
      const adLabel = `${fmtNum(ad, lang)} ${AD_MONTHS_SHORT[lang][am - 1]} ${fmtNum(ay, lang)} AD`;
      datesRow.textContent = `${bsLabel} · ${adLabel}`;

      const desc = document.createElement('p');
      desc.textContent = ev.descriptions[lang] || ev.descriptions.en || '';

      const footer = document.createElement('div');
      footer.className = 'upcoming-card-foot';

      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'upcoming-jump-btn';
      jumpBtn.textContent = t.viewOnCal;
      jumpBtn.addEventListener('click', async () => {
        await navigateToBsDate(item.bsIso, { syncConverter: true, scrollToCalendar: true });
      });

      footer.appendChild(jumpBtn);

      if (ev.sourceUrl) {
        const src = document.createElement('a');
        src.className = 'cal-event-source';
        src.href = ev.sourceUrl;
        src.target = '_blank';
        src.rel = 'noopener noreferrer';
        src.textContent = t.sourceRef;
        footer.appendChild(src);
      }

      card.append(head, title, datesRow);
      if (desc.textContent) card.appendChild(desc);
      card.appendChild(footer);
      dom.upcomingList.appendChild(card);
    });
  };

  const renderMetaScope = () => {
    const t = COPY[state.lang];
    const lang = state.lang;
    const y = state.viewYear;
    if (dom.metaUpdated) {
      dom.metaUpdated.textContent = t.metaUpdated.replace('{date}', fmtNum(state.lastUpdatedDate, lang));
    }
    if (dom.metaSource) dom.metaSource.textContent = t.metaSource;
    if (dom.metaUnofficial) dom.metaUnofficial.textContent = t.metaUnofficial;
    if (dom.metaScope) {
      if (y === 2084) dom.metaScope.textContent = t.scopeProvisional;
      else if (BUNDLED_YEARS.has(y)) dom.metaScope.textContent = t.scopeGazette;
      else if (y >= 1992 && y <= 2080) dom.metaScope.textContent = t.scopeHistorical;
      else dom.metaScope.textContent = t.scopeConversionOnly;
    }
  };

  const applyTranslations = () => {
    const t = COPY[state.lang];
    if (dom.sectionTitle) dom.sectionTitle.textContent = t.sectionTitle;
    if (dom.prevBtn) dom.prevBtn.setAttribute('aria-label', t.prevMonth);
    if (dom.nextBtn) dom.nextBtn.setAttribute('aria-label', t.nextMonth);
    if (dom.todayBtn) dom.todayBtn.textContent = t.jumpToday;
    if (dom.monthSelect) dom.monthSelect.setAttribute('aria-label', t.selectMonth);
    if (dom.yearSelect) dom.yearSelect.setAttribute('aria-label', t.selectYear);

    const legendNodes = dom.legend ? [...dom.legend.querySelectorAll('[data-legend]')] : [];
    legendNodes.forEach((node) => {
      const k = node.dataset.legend;
      if (k === 'today') node.textContent = t.legendToday;
      else if (k === 'saturday') node.textContent = t.legendSaturday;
      else if (k === 'holiday') node.textContent = t.legendPublicHoliday;
      else if (k === 'festival') node.textContent = t.legendFestival;
      else if (k === 'provisional') node.textContent = t.legendProvisional;
    });

    populateSelectors();
    renderWeekdays();
    renderCalendarGrid();
    renderInspector();
    renderUpcoming();
    renderStatusBanner();
  };

  const ensureViewDataLoaded = async () => {
    const t = COPY[state.lang];
    const y = state.viewYear;
    const m = state.viewMonth;
    state.statusMessage = null;

    if (BUNDLED_YEARS.has(y)) {
      const rec = await loadBundledYear(y);
      if (rec && rec.sourceMode === 'cached') {
        state.statusMessage = { type: 'info', text: t.statusCached, showRetry: true };
      } else if (rec && rec.sourceMode === 'unavailable') {
        state.statusMessage = { type: 'warn', text: t.statusUnavailable, showRetry: true };
      }
    } else if (y >= 1992 && y <= 2080) {
      if (!state.histMonthCache.has(`${y}-${m}`)) {
        state.statusMessage = {
          type: 'info',
          text: t.statusLoadingHist
            .replace('{month}', BS_MONTHS[state.lang][m - 1])
            .replace('{year}', fmtNum(y, state.lang)),
          showRetry: false
        };
        renderStatusBanner();
      }
      const hist = await loadHistoricalMonth(y, m);
      if (hist && hist.sourceMode === 'cached') {
        state.statusMessage = { type: 'info', text: t.statusCached, showRetry: true };
      } else if (hist && hist.sourceMode === 'unavailable') {
        state.statusMessage = { type: 'warn', text: t.statusUnavailable, showRetry: true };
      } else {
        state.statusMessage = null;
      }
    }

    renderStatusBanner();
    renderCalendarGrid();
    renderInspector();
  };

  const handleSelectDate = async (bsIso, adIso, options = {}) => {
    state.selectedBsIso = bsIso;
    renderCalendarGrid();
    renderInspector();
    if (options.syncConverter && BRIDGE && typeof BRIDGE.selectFromCalendar === 'function') {
      BRIDGE.selectFromCalendar(bsIso, adIso);
    }
  };

  const navigateToBsDate = async (bsIso, options = {}) => {
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(bsIso);
    if (!match) return;
    const y = Math.min(BS_MAX_YEAR, Math.max(BS_MIN_YEAR, Number(match[1])));
    const m = Math.min(12, Math.max(1, Number(match[2])));
    const maxDay = getBsMonthLength(y, m);
    const d = Math.min(maxDay, Math.max(1, Number(match[3])));
    const normalizedBs = formatIso(y, m, d);
    const adObj = new DC(normalizedBs).toAd();
    const adIso = formatIso(adObj.year, adObj.month, adObj.date);

    state.viewYear = y;
    state.viewMonth = m;
    state.selectedBsIso = normalizedBs;

    populateSelectors();
    await ensureViewDataLoaded();
    if (options.syncConverter && BRIDGE && typeof BRIDGE.selectFromCalendar === 'function') {
      BRIDGE.selectFromCalendar(normalizedBs, adIso);
    }
    if (options.scrollToCalendar) {
      calendarRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const changeMonth = async (delta) => {
    let nextM = state.viewMonth + delta;
    let nextY = state.viewYear;
    if (nextM < 1) {
      nextM = 12;
      nextY -= 1;
    } else if (nextM > 12) {
      nextM = 1;
      nextY += 1;
    }
    if (nextY < BS_MIN_YEAR || nextY > BS_MAX_YEAR) return;

    state.viewYear = nextY;
    state.viewMonth = nextM;
    const maxDay = getBsMonthLength(nextY, nextM);
    const currentDay = Number(state.selectedBsIso.split('-')[2]) || 1;
    state.selectedBsIso = formatIso(nextY, nextM, Math.min(currentDay, maxDay));

    populateSelectors();
    await ensureViewDataLoaded();
  };

  // Event listeners
  if (dom.prevBtn) dom.prevBtn.addEventListener('click', () => changeMonth(-1));
  if (dom.nextBtn) dom.nextBtn.addEventListener('click', () => changeMonth(1));
  if (dom.todayBtn) {
    dom.todayBtn.addEventListener('click', () => navigateToBsDate(today.bsIso, { syncConverter: true }));
  }

  if (dom.monthSelect) {
    dom.monthSelect.addEventListener('change', async () => {
      state.viewMonth = Number(dom.monthSelect.value) || 1;
      const maxDay = getBsMonthLength(state.viewYear, state.viewMonth);
      const currentDay = Number(state.selectedBsIso.split('-')[2]) || 1;
      state.selectedBsIso = formatIso(state.viewYear, state.viewMonth, Math.min(currentDay, maxDay));
      await ensureViewDataLoaded();
    });
  }

  if (dom.yearSelect) {
    dom.yearSelect.addEventListener('change', async () => {
      state.viewYear = Number(dom.yearSelect.value) || today.bsYear;
      const maxDay = getBsMonthLength(state.viewYear, state.viewMonth);
      const currentDay = Number(state.selectedBsIso.split('-')[2]) || 1;
      state.selectedBsIso = formatIso(state.viewYear, state.viewMonth, Math.min(currentDay, maxDay));
      await ensureViewDataLoaded();
    });
  }

  if (dom.retryBtn) {
    dom.retryBtn.addEventListener('click', async () => {
      state.yearDatasets.delete(state.viewYear);
      state.histMonthCache.delete(`${state.viewYear}-${state.viewMonth}`);
      await ensureViewDataLoaded();
      renderUpcoming();
    });
  }

  dom.upcomingWindowBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.upcomingDays = Number(btn.dataset.upcomingDays) || 30;
      renderUpcoming();
    });
  });

  dom.upcomingCatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.upcomingCategory = btn.dataset.upcomingCat || 'all';
      renderUpcoming();
    });
  });

  window.addEventListener('smarttravel:dc-langchange', (event) => {
    const nextLang = event.detail && event.detail.lang;
    if (nextLang && COPY[nextLang] && nextLang !== state.lang) {
      state.lang = nextLang;
      applyTranslations();
    }
  });

  window.addEventListener('smarttravel:dc-converted', (event) => {
    const detail = event.detail;
    if (!detail || !detail.bsIso) return;
    // Highlight converted date smoothly on the calendar if in the currently viewed month
    const [y, m] = detail.bsIso.split('-').map(Number);
    if (y === state.viewYear && m === state.viewMonth) {
      state.selectedBsIso = detail.bsIso;
      renderCalendarGrid();
      renderInspector();
    }
  });

  window.addEventListener('smarttravel:dc-jump-calendar', (event) => {
    const detail = event.detail;
    if (detail && detail.bsIso) {
      navigateToBsDate(detail.bsIso, { syncConverter: false, scrollToCalendar: true });
    }
  });

  // Expose light inspection helper for automated tests & debugging
  window.SMART_TRAVEL_CALENDAR = {
    navigateToBsDate,
    getDayInfo,
    collectUpcomingEvents,
    getState: () => ({
      lang: state.lang,
      viewYear: state.viewYear,
      viewMonth: state.viewMonth,
      selectedBsIso: state.selectedBsIso,
      upcomingDays: state.upcomingDays
    })
  };

  // Boot: preload current BS year, next BS year (for upcoming window across New Year), and Supabase community overlay
  (async () => {
    applyTranslations();
    await Promise.all([
      loadBundledYear(today.bsYear),
      loadBundledYear(today.bsYear + 1),
      loadCommunityEvents()
    ]);
    await ensureViewDataLoaded();
    renderUpcoming();
  })();
})();
