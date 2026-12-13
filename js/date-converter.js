/* Smart Travel & Money Transfer: Offline Trilingual Nepali Calendar Date Converter (BS <-> AD) */
(() => {
  'use strict';

  const BS_MIN_YEAR = 1975;
  const BS_MAX_YEAR = 2099;
  const AD_MIN_STR = '1918-04-13';
  const AD_MAX_STR = '2043-04-13';
  const STORAGE_LANG_KEY = 'smart_travel_dc_lang';

  const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

  const BS_MONTHS = {
    en: [
      'Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
      'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
    ],
    ne: [
      'वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज',
      'कार्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'
    ],
    pt: [
      'Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
      'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
    ]
  };

  const AD_MONTHS = {
    en: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    ne: [
      'जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन',
      'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर'
    ],
    pt: [
      'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
      'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ]
  };

  const WEEKDAYS = {
    Sunday: { en: 'Sunday', ne: 'आइतबार', pt: 'Domingo' },
    Monday: { en: 'Monday', ne: 'सोमबार', pt: 'Segunda-feira' },
    Tuesday: { en: 'Tuesday', ne: 'मंगलबार', pt: 'Terça-feira' },
    Wednesday: { en: 'Wednesday', ne: 'बुधबार', pt: 'Quarta-feira' },
    Thursday: { en: 'Thursday', ne: 'बिहिबार', pt: 'Quinta-feira' },
    Friday: { en: 'Friday', ne: 'शुक्रबार', pt: 'Sexta-feira' },
    Saturday: { en: 'Saturday', ne: 'शनिबार', pt: 'Sábado' }
  };

  const UI_COPY = {
    en: {
      docTitle: 'Nepali Calendar & Date Converter | नेपाली पात्रो · Smart Travel',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Nepali Calendar & Date Converter',
      eyebrow: 'NEPALI CALENDAR & DATE CONVERTER · नेपाली पात्रो',
      pageTitle: 'Nepali Calendar & Date Converter | नेपाली पात्रो',
      pageDesc:
        'Explore the monthly Bikram Sambat (BS) calendar, public holidays, upcoming festivals in Nepal, and convert BS ↔ AD dates accurately in English, Nepali, or Portuguese.',
      cardTitle: 'Date Converter (BS ↔ AD)',
      rangeNote: '1975–2099 BS · 1918–2043 AD',
      dirBsToAdDesc: 'Convert a Nepali Bikram Sambat (BS) date into a Gregorian (AD) date.',
      dirAdToBsDesc: 'Convert a Gregorian (AD) date into a Nepali Bikram Sambat (BS) date.',
      fromTag: 'From',
      toTag: 'To',
      bsLabel: 'Bikram Sambat (BS)',
      adLabel: 'Gregorian (AD)',
      swapAria: 'Swap conversion direction',
      selectDate: 'Select Date',
      pickerHintBs: 'Pick BS year, month & day or type YYYY-MM-DD',
      pickerHintAd: 'Use the date picker or type YYYY-MM-DD',
      bsYearLabel: 'BS Year',
      bsMonthLabel: 'BS Month',
      bsDayLabel: 'BS Day',
      adDateLabel: 'Gregorian Date (AD)',
      manualLabel: 'Or type date (YYYY-MM-DD)',
      placeholderBs: 'YYYY-MM-DD (e.g. 2083-07-04)',
      placeholderAd: 'YYYY-MM-DD (e.g. 2026-10-21)',
      selectPlaceholderYear: 'Year',
      selectPlaceholderMonth: 'Month',
      selectPlaceholderDay: 'Day',
      convertBtn: 'Convert',
      todayBtn: 'Today',
      clearBtn: 'Clear',
      copyBtn: 'Copy Date',
      copiedBtn: 'Copied!',
      showInCalBtn: 'Show Month in Calendar →',
      copiedMsg: 'Converted date copied to clipboard.',
      copyFailedMsg: 'Clipboard access blocked. Please select and copy the date above.',
      todayBannerLabel: 'Today in Nepal',
      bsTag: 'BS',
      adTag: 'AD',
      resultTitle: 'Converted Date',
      resultPromptMain: 'Select a date and click Convert',
      resultPromptSub: 'Click any day on the calendar or enter a date to convert.',
      sourceLabel: 'Input Date',
      numericLabel: 'ISO',
      bsMonthDaysMeta: '{days} days in {month} {year} BS',
      adLeapMeta: 'Gregorian leap year ({year})',
      disclaimerTitle: 'Calendar Source, Accuracy & Official Notice',
      disclaimerText:
        'Bikram Sambat ↔ Gregorian conversion runs offline from verified calendar tables (1975–2099 BS / 1918–2043 AD). Festival and holiday data (2081–2084 BS) is compiled from the open-source MIT-licensed S4NKALP Nepali Calendar API and Nepal Panchang references, with optional community announcements posted by Smart Travel. This tool is provided for general planning only and is not officially endorsed by the Government of Nepal; please verify legal deadlines, visas, and official holidays against Nepal Gazette, AIMA, embassy, or airline notices.',
      ctaTitle: 'Planning travel, remittance, or visa paperwork between Portugal and Nepal?',
      ctaDesc: 'Share your travel dates or document questions directly with our Lisbon desk on WhatsApp.',
      ctaBtn: 'Contact Smart Travel ↗',
      errEmpty: 'Please select or enter a date before converting.',
      errFormat: 'Please enter a valid date in YYYY-MM-DD format (for example: {example}).',
      errInvalidAdDay: 'That Gregorian date does not exist on the calendar (for example, February 29 only occurs in leap years).',
      errInvalidBsDay: '{month} {year} BS only has {days} days. Please choose a day between 1 and {days}.',
      errOutOfRangeBs: 'Supported Bikram Sambat range is 1975-01-01 BS to 2099-12-30 BS.',
      errOutOfRangeAd: 'Supported Gregorian range is 1918-04-13 AD to 2043-04-13 AD.',
      errLibrary: 'Date converter library failed to load. Please refresh the page.'
    },
    ne: {
      docTitle: 'नेपाली पात्रो र मिति रूपान्तरण | Nepali Calendar · Smart Travel',
      breadcrumbHome: 'गृहपृष्ठ',
      breadcrumbCurrent: 'नेपाली पात्रो र मिति रूपान्तरण',
      eyebrow: 'नेपाली पात्रो र मिति रूपान्तरण · NEPALI CALENDAR',
      pageTitle: 'नेपाली पात्रो र मिति रूपान्तरण | Nepali Calendar',
      pageDesc:
        'बिक्रम संवत् (BS) मासिक पात्रो, नेपालका सार्वजनिक बिदा, आउँदा मुख्य चाडपर्व र BS ↔ AD मिति रूपान्तरण नेपाली, अंग्रेजी वा पोर्चुगिज भाषामा हेर्नुहोस्।',
      cardTitle: 'मिति रूपान्तरण (BS ↔ AD)',
      rangeNote: '१९७५–२०९९ बि.सं. · १९१८–२०४३ ई.सं.',
      dirBsToAdDesc: 'नेपाली बिक्रम संवत् (BS) मितिलाई अंग्रेजी ग्रेगोरियन (AD) मितिमा रूपान्तरण गर्नुहोस्।',
      dirAdToBsDesc: 'अंग्रेजी ग्रेगोरियन (AD) मितिलाई नेपाली बिक्रम संवत् (BS) मितिमा रूपान्तरण गर्नुहोस्।',
      fromTag: 'बाट',
      toTag: 'मा',
      bsLabel: 'बिक्रम संवत् (BS)',
      adLabel: 'ग्रेगोरियन (AD)',
      swapAria: 'रूपान्तरण दिशा बदल्नुहोस्',
      selectDate: 'मिति छान्नुहोस्',
      pickerHintBs: 'बिक्रम संवत् वर्ष, महिना र गते छान्नुहोस् वा YYYY-MM-DD लेख्नुहोस्',
      pickerHintAd: 'मिति पिकर छान्नुहोस् वा YYYY-MM-DD लेख्नुहोस्',
      bsYearLabel: 'वर्ष (BS)',
      bsMonthLabel: 'महिना (BS)',
      bsDayLabel: 'गते (BS)',
      adDateLabel: 'ग्रेगोरियन मिति (AD)',
      manualLabel: 'वा मिति लेख्नुहोस् (YYYY-MM-DD)',
      placeholderBs: 'YYYY-MM-DD (जस्तै: २०८३-०७-०४ वा 2083-07-04)',
      placeholderAd: 'YYYY-MM-DD (जस्तै: 2026-10-21)',
      selectPlaceholderYear: 'वर्ष',
      selectPlaceholderMonth: 'महिना',
      selectPlaceholderDay: 'गते',
      convertBtn: 'रूपान्तरण गर्नुहोस्',
      todayBtn: 'आजको मिति',
      clearBtn: 'खाली गर्नुहोस्',
      copyBtn: 'मिति कपी गर्नुहोस्',
      copiedBtn: 'कपी भयो!',
      showInCalBtn: 'पात्रोमा यो महिना हेर्नुहोस् →',
      copiedMsg: 'रूपान्तरित मिति क्लिपबोर्डमा कपी गरियो।',
      copyFailedMsg: 'क्लिपबोर्ड अनुमति मिलेन। कृपया माथिको मिति म्यानुअल रूपमा कपी गर्नुहोस्।',
      todayBannerLabel: 'नेपालमा आजको मिति',
      bsTag: 'बि.सं.',
      adTag: 'ई.सं.',
      resultTitle: 'रूपान्तरित मिति',
      resultPromptMain: 'मिति छान्नुहोस् र रूपान्तरण गर्नुहोस् थिच्नुहोस्',
      resultPromptSub: 'पात्रोको कुनै पनि दिन क्लिक गर्नुहोस् वा मिति लेखेर रूपान्तरण गर्नुहोस्।',
      sourceLabel: 'छानिएको मिति',
      numericLabel: 'ISO',
      bsMonthDaysMeta: '{year} {month} महिनामा {days} दिन',
      adLeapMeta: 'अधिक वर्ष / Leap Year ({year})',
      disclaimerTitle: 'पात्रो स्रोत, शुद्धता र आधिकारिक सूचना',
      disclaimerText:
        'बिक्रम संवत् ↔ ग्रेगोरियन मिति रूपान्तरण प्रमाणित अफलाइन पात्रो तालिका (१९७५–२०९९ बि.सं. / १९१८–२०४३ ई.सं.) बाट चल्दछ। चाडपर्व र बिदाको विवरण (२०८१–२०८४ बि.सं.) खुला स्रोत MIT-इजाजतपत्र प्राप्त S4NKALP Nepali Calendar API तथा पञ्चाङ्ग सन्दर्भबाट संकलन गरिएको हो। यो उपकरण नेपाल सरकारद्वारा आधिकारिक रूपमा अनुमोदित होइन; कानुनी, भिसा (AIMA), राजपत्र बिदा वा उडान मिति सम्बन्धमा आधिकारिक सूचना अवश्य रुजु गर्नुहोस्।',
      ctaTitle: 'पोर्चुगल र नेपाल बीच यात्रा, रेमिट्यान्स वा भिसा कागजातको योजना बनाउँदै हुनुहुन्छ?',
      ctaDesc: 'लिस्बनस्थित हाम्रो टिमसँग WhatsApp मार्फत सिधै यात्रा मिति वा कागजातबारे सोधपुछ गर्नुहोस्।',
      ctaBtn: 'Smart Travel सँग सम्पर्क गर्नुहोस् ↗',
      errEmpty: 'कृपया रूपान्तरण गर्नुअघि मिति छान्नुहोस् वा लेख्नुहोस्।',
      errFormat: 'कृपया YYYY-MM-DD ढाँचामा सही मिति लेख्नुहोस् (जस्तै: {example})।',
      errInvalidAdDay: 'यो ग्रेगोरियन मिति पात्रोमा मान्य छैन (उदाहरण: फेब्रुअरी २९ अधिक वर्षमा मात्र हुन्छ)।',
      errInvalidBsDay: '{year} {month} महिनामा जम्मा {days} दिन मात्र छन्। कृपया १ देखि {days} भित्रको गते छान्नुहोस्।',
      errOutOfRangeBs: 'समर्थित बिक्रम संवत् मिति दायरा 1975-01-01 BS देखि 2099-12-30 BS सम्म हो।',
      errOutOfRangeAd: 'समर्थित ग्रेगोरियन मिति दायरा 1918-04-13 AD देखि 2043-04-13 AD सम्म हो।',
      errLibrary: 'मिति रूपान्तरण लाइब्रेरी लोड हुन सकेन। कृपया पेज रिफ्रेस गर्नुहोस्।'
    },
    pt: {
      docTitle: 'Calendário Nepalês e Conversor de Datas | नेपाली पात्रो · Smart Travel',
      breadcrumbHome: 'Início',
      breadcrumbCurrent: 'Calendário Nepalês e Conversor',
      eyebrow: 'CALENDÁRIO NEPALÊS E CONVERSOR · नेपाली पात्रो',
      pageTitle: 'Calendário Nepalês e Conversor de Datas | नेपाली पात्रो',
      pageDesc:
        'Explore o calendário mensal Bikram Sambat (BS), feriados públicos do Nepal, próximos festivais e converta datas BS ↔ AD em Português, Inglês ou Nepalês.',
      cardTitle: 'Conversor de Datas (BS ↔ AD)',
      rangeNote: '1975–2099 BS · 1918–2043 AD',
      dirBsToAdDesc: 'Converta uma data Bikram Sambat (BS) para o calendário Gregoriano (AD).',
      dirAdToBsDesc: 'Converta uma data Gregoriana (AD) para o calendário Bikram Sambat (BS).',
      fromTag: 'De',
      toTag: 'Para',
      bsLabel: 'Bikram Sambat (BS)',
      adLabel: 'Gregoriano (AD)',
      swapAria: 'Inverter direção da conversão',
      selectDate: 'Selecionar Data',
      pickerHintBs: 'Escolha ano, mês e dia BS ou escreva AAAA-MM-DD',
      pickerHintAd: 'Use o seletor de data ou escreva AAAA-MM-DD',
      bsYearLabel: 'Ano BS',
      bsMonthLabel: 'Mês BS',
      bsDayLabel: 'Dia BS',
      adDateLabel: 'Data Gregoriana (AD)',
      manualLabel: 'Ou escreva a data (AAAA-MM-DD)',
      placeholderBs: 'AAAA-MM-DD (ex: 2083-07-04)',
      placeholderAd: 'AAAA-MM-DD (ex: 2026-10-21)',
      selectPlaceholderYear: 'Ano',
      selectPlaceholderMonth: 'Mês',
      selectPlaceholderDay: 'Dia',
      convertBtn: 'Converter',
      todayBtn: 'Hoje',
      clearBtn: 'Limpar',
      copyBtn: 'Copiar Data',
      copiedBtn: 'Copiado!',
      showInCalBtn: 'Ver Mês no Calendário →',
      copiedMsg: 'Data convertida copiada para a área de transferência.',
      copyFailedMsg: 'Não foi possível copiar automaticamente. Selecione e copie a data acima.',
      todayBannerLabel: 'Hoje no Nepal',
      bsTag: 'BS',
      adTag: 'AD',
      resultTitle: 'Data Convertida',
      resultPromptMain: 'Selecione uma data e clique em Converter',
      resultPromptSub: 'Clique em qualquer dia no calendário ou introduza uma data para converter.',
      sourceLabel: 'Data de Origem',
      numericLabel: 'ISO',
      bsMonthDaysMeta: '{days} dias em {month} {year} BS',
      adLeapMeta: 'Ano bissexto gregoriano ({year})',
      disclaimerTitle: 'Fonte de Dados, Precisão e Aviso Oficial',
      disclaimerText:
        'A conversão Bikram Sambat ↔ Gregoriano funciona offline através de tabelas verificadas (1975–2099 BS / 1918–2043 AD). Os festivais e feriados (2081–2084 BS) baseiam-se no projeto aberto S4NKALP Nepali Calendar API (licença MIT) e referências Panchang do Nepal. Esta página não tem aprovação oficial do Governo do Nepal; confirme sempre prazos legais, vistos da AIMA e feriados oficiais junto das entidades competentes.',
      ctaTitle: 'A planear viagem, remessas ou documentação entre Portugal e o Nepal?',
      ctaDesc: 'Partilhe as suas datas de viagem ou dúvidas diretamente com a nossa equipa em Lisboa via WhatsApp.',
      ctaBtn: 'Contactar Smart Travel ↗',
      errEmpty: 'Por favor, selecione ou introduza uma data antes de converter.',
      errFormat: 'Introduza uma data válida no formato AAAA-MM-DD (por exemplo: {example}).',
      errInvalidAdDay: 'Esta data gregoriana não existe no calendário (por exemplo, 29 de fevereiro só existe em anos bissextos).',
      errInvalidBsDay: 'O mês {month} de {year} BS tem apenas {days} dias. Escolha um dia entre 1 e {days}.',
      errOutOfRangeBs: 'O intervalo Bikram Sambat suportado é de 1975-01-01 BS a 2099-12-30 BS.',
      errOutOfRangeAd: 'O intervalo Gregoriano suportado é de 1918-04-13 AD a 2043-04-13 AD.',
      errLibrary: 'Não foi possível carregar a biblioteca de conversão. Atualize a página.'
    }
  };

  const dom = {
    langButtons: [...document.querySelectorAll('[data-dc-lang]')],
    breadcrumbHome: document.getElementById('dcBreadcrumbHome'),
    breadcrumbCurrent: document.getElementById('dcBreadcrumbCurrent'),
    eyebrow: document.getElementById('dcEyebrow'),
    pageTitle: document.getElementById('dcPageTitle'),
    pageDesc: document.getElementById('dcPageDesc'),
    todayBannerLabel: document.getElementById('dcTodayBannerLabel'),
    todayBsTag: document.getElementById('dcTodayBsTag'),
    todayAdTag: document.getElementById('dcTodayAdTag'),
    todayBsValue: document.getElementById('dcTodayBsValue'),
    todayAdValue: document.getElementById('dcTodayAdValue'),
    cardTitle: document.getElementById('dcCardTitle'),
    directionDesc: document.getElementById('dcDirectionDesc'),
    rangeNote: document.getElementById('dcRangeNote'),
    fromTag: document.getElementById('dcFromTag'),
    toTag: document.getElementById('dcToTag'),
    fromLabel: document.getElementById('dcFromLabel'),
    toLabel: document.getElementById('dcToLabel'),
    swapBtn: document.getElementById('dcSwapBtn'),
    form: document.getElementById('dcForm'),
    selectLabel: document.getElementById('dcSelectLabel'),
    pickerHint: document.getElementById('dcPickerHint'),
    bsPicker: document.getElementById('dcBsPicker'),
    adPicker: document.getElementById('dcAdPicker'),
    bsYearLabel: document.getElementById('dcBsYearLabel'),
    bsMonthLabel: document.getElementById('dcBsMonthLabel'),
    bsDayLabel: document.getElementById('dcBsDayLabel'),
    bsYearSelect: document.getElementById('dcBsYearSelect'),
    bsMonthSelect: document.getElementById('dcBsMonthSelect'),
    bsDaySelect: document.getElementById('dcBsDaySelect'),
    adDateLabel: document.getElementById('dcAdDateLabel'),
    adDateInput: document.getElementById('dcAdDateInput'),
    manualLabel: document.getElementById('dcManualLabel'),
    dateTextInput: document.getElementById('dcDateTextInput'),
    convertBtn: document.getElementById('dcConvertBtn'),
    todayBtn: document.getElementById('dcTodayBtn'),
    clearBtn: document.getElementById('dcClearBtn'),
    errorBox: document.getElementById('dcErrorBox'),
    resultCard: document.getElementById('dcResultCard'),
    resultTitle: document.getElementById('dcResultTitle'),
    resultPrimary: document.getElementById('dcResultPrimary'),
    resultSecondary: document.getElementById('dcResultSecondary'),
    resultMeta: document.getElementById('dcResultMeta'),
    showInCalBtn: document.getElementById('dcShowInCalBtn'),
    copyBtn: document.getElementById('dcCopyBtn'),
    copyBtnLabel: document.getElementById('dcCopyBtnLabel'),
    copyFeedback: document.getElementById('dcCopyFeedback'),
    disclaimerTitle: document.getElementById('dcDisclaimerTitle'),
    disclaimerText: document.getElementById('dcDisclaimerText'),
    ctaTitle: document.getElementById('dcCtaTitle'),
    ctaDesc: document.getElementById('dcCtaDesc'),
    ctaBtn: document.getElementById('dcCtaBtn')
  };

  if (!dom.form) return;

  const state = {
    lang: 'en',
    mode: 'BS_TO_AD', // 'BS_TO_AD' | 'AD_TO_BS'
    lastConversion: null,
    copyResetTimer: null
  };

  const pad2 = (n) => String(n).padStart(2, '0');
  const formatIso = (y, m, d) => `${String(y).padStart(4, '0')}-${pad2(m)}-${pad2(d)}`;

  const toNepaliDigits = (value) =>
    String(value).replace(/[0-9]/g, (digit) => NEPALI_DIGITS[Number(digit)]);

  const toAsciiDigits = (value) =>
    String(value).replace(/[०-९]/g, (digit) => String('०१२३४५६७८९'.indexOf(digit)));

  const formatNumForLang = (value, lang) =>
    lang === 'ne' ? toNepaliDigits(value) : String(value);

  const isGregorianLeapYear = (year) =>
    (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  const getBsMonthLength = (year, month) => {
    if (typeof window.DateConverter !== 'function') return 30;
    if (year < BS_MIN_YEAR || year > BS_MAX_YEAR || month < 1 || month > 12) return 30;
    for (let day = 32; day >= 29; day--) {
      try {
        new window.DateConverter(`${year}-${month}-${day}`).toAd();
        return day;
      } catch (_err) {
        // Check next smaller day
      }
    }
    return 30;
  };

  const getKathmanduTodayAd = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kathmandu',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      if (map.year && map.month && map.day) {
        return {
          year: Number(map.year),
          month: Number(map.month),
          date: Number(map.day),
          iso: `${map.year}-${map.month}-${map.day}`
        };
      }
    } catch (_err) {
      // Fallback below
    }
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    return { year: y, month: m, date: d, iso: formatIso(y, m, d) };
  };

  const formatBsHuman = (bsObj, lang) => {
    const weekday = (WEEKDAYS[bsObj.day] && WEEKDAYS[bsObj.day][lang]) || bsObj.day || '';
    const monthName = BS_MONTHS[lang][bsObj.month - 1] || BS_MONTHS.en[bsObj.month - 1];
    if (lang === 'ne') {
      return `${weekday}, ${toNepaliDigits(bsObj.date)} ${monthName} ${toNepaliDigits(bsObj.year)} बि.सं.`;
    }
    if (lang === 'pt') {
      return `${weekday}, ${bsObj.date} de ${monthName} de ${bsObj.year} BS`;
    }
    return `${weekday}, ${bsObj.date} ${monthName} ${bsObj.year} BS`;
  };

  const formatAdHuman = (adObj, lang) => {
    const weekday = (WEEKDAYS[adObj.day] && WEEKDAYS[adObj.day][lang]) || adObj.day || '';
    const monthName = AD_MONTHS[lang][adObj.month - 1] || AD_MONTHS.en[adObj.month - 1];
    if (lang === 'ne') {
      return `${weekday}, ${toNepaliDigits(adObj.date)} ${monthName} ${toNepaliDigits(adObj.year)} ई.सं.`;
    }
    if (lang === 'pt') {
      return `${weekday}, ${adObj.date} de ${monthName} de ${adObj.year} AD`;
    }
    return `${weekday}, ${adObj.date} ${monthName} ${adObj.year} AD`;
  };

  const populateBsYears = (selectedValue) => {
    if (!dom.bsYearSelect) return;
    const t = UI_COPY[state.lang];
    const current = selectedValue !== undefined ? selectedValue : dom.bsYearSelect.value;
    dom.bsYearSelect.innerHTML = '';

    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = t.selectPlaceholderYear;
    dom.bsYearSelect.appendChild(blank);

    for (let y = BS_MIN_YEAR; y <= BS_MAX_YEAR; y++) {
      const opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = formatNumForLang(y, state.lang);
      dom.bsYearSelect.appendChild(opt);
    }

    dom.bsYearSelect.value = current && Number(current) >= BS_MIN_YEAR && Number(current) <= BS_MAX_YEAR ? String(current) : '';
  };

  const populateBsMonths = (selectedValue) => {
    if (!dom.bsMonthSelect) return;
    const t = UI_COPY[state.lang];
    const current = selectedValue !== undefined ? selectedValue : dom.bsMonthSelect.value;
    dom.bsMonthSelect.innerHTML = '';

    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = t.selectPlaceholderMonth;
    dom.bsMonthSelect.appendChild(blank);

    BS_MONTHS[state.lang].forEach((name, idx) => {
      const m = idx + 1;
      const opt = document.createElement('option');
      opt.value = String(m);
      opt.textContent = `${formatNumForLang(pad2(m), state.lang)} · ${name}`;
      dom.bsMonthSelect.appendChild(opt);
    });

    dom.bsMonthSelect.value = current && Number(current) >= 1 && Number(current) <= 12 ? String(current) : '';
  };

  const populateBsDays = (yearVal, monthVal, selectedDayVal) => {
    if (!dom.bsDaySelect) return;
    const t = UI_COPY[state.lang];
    const y = Number(yearVal);
    const m = Number(monthVal);
    const maxDays = y >= BS_MIN_YEAR && y <= BS_MAX_YEAR && m >= 1 && m <= 12 ? getBsMonthLength(y, m) : 32;
    const current = selectedDayVal !== undefined ? selectedDayVal : dom.bsDaySelect.value;

    dom.bsDaySelect.innerHTML = '';
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = t.selectPlaceholderDay;
    dom.bsDaySelect.appendChild(blank);

    for (let d = 1; d <= maxDays; d++) {
      const opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = formatNumForLang(pad2(d), state.lang);
      dom.bsDaySelect.appendChild(opt);
    }

    const numCurrent = Number(current);
    if (current && numCurrent >= 1 && numCurrent <= maxDays) {
      dom.bsDaySelect.value = String(numCurrent);
    } else if (current && numCurrent > maxDays) {
      dom.bsDaySelect.value = String(maxDays);
    } else {
      dom.bsDaySelect.value = '';
    }
  };

  const showError = (message) => {
    if (!dom.errorBox) return;
    dom.errorBox.textContent = message;
    dom.errorBox.hidden = false;
  };

  const clearError = () => {
    if (!dom.errorBox) return;
    dom.errorBox.textContent = '';
    dom.errorBox.hidden = true;
  };

  const hideCopyFeedback = () => {
    if (!dom.copyFeedback) return;
    dom.copyFeedback.textContent = '';
    dom.copyFeedback.hidden = true;
  };

  const renderTodayBanner = () => {
    if (typeof window.DateConverter !== 'function') return;
    const adToday = getKathmanduTodayAd();
    try {
      const bsToday = new window.DateConverter(adToday.iso).toBs();
      if (dom.todayBsValue) {
        dom.todayBsValue.textContent = `${formatBsHuman(bsToday, state.lang)} (${formatNumForLang(
          formatIso(bsToday.year, bsToday.month, bsToday.date),
          state.lang
        )})`;
      }
      if (dom.todayAdValue) {
        const adObj = { ...adToday, day: bsToday.day };
        dom.todayAdValue.textContent = `${formatAdHuman(adObj, state.lang)} (${formatNumForLang(adToday.iso, state.lang)})`;
      }
    } catch (_err) {
      if (dom.todayBsValue) dom.todayBsValue.textContent = '—';
      if (dom.todayAdValue) dom.todayAdValue.textContent = adToday.iso;
    }
  };

  const renderResult = () => {
    const t = UI_COPY[state.lang];
    if (!state.lastConversion) {
      dom.resultCard.classList.remove('has-result');
      dom.resultPrimary.textContent = t.resultPromptMain;
      dom.resultSecondary.textContent = t.resultPromptSub;
      dom.resultMeta.innerHTML = '';
      dom.resultMeta.hidden = true;
      dom.copyBtn.disabled = true;
      if (dom.showInCalBtn) dom.showInCalBtn.hidden = true;
      hideCopyFeedback();
      return;
    }

    const { mode, bs, ad, bsIso, adIso, bsMonthDays } = state.lastConversion;
    const isBsToAd = mode === 'BS_TO_AD';

    const primaryHuman = isBsToAd ? formatAdHuman(ad, state.lang) : formatBsHuman(bs, state.lang);
    const primaryIso = isBsToAd ? adIso : bsIso;
    const sourceHuman = isBsToAd ? formatBsHuman(bs, state.lang) : formatAdHuman(ad, state.lang);
    const sourceIso = isBsToAd ? bsIso : adIso;

    dom.resultCard.classList.add('has-result');
    dom.resultPrimary.textContent = primaryHuman;
    dom.resultSecondary.textContent = `${t.sourceLabel}: ${sourceHuman} (${formatNumForLang(sourceIso, state.lang)})`;

    const bsMonthName = BS_MONTHS[state.lang][bs.month - 1] || BS_MONTHS.en[bs.month - 1];
    const items = [
      `${t.numericLabel}: ${formatNumForLang(primaryIso, state.lang)}`,
      t.bsMonthDaysMeta
        .replace('{days}', formatNumForLang(bsMonthDays, state.lang))
        .replace('{month}', bsMonthName)
        .replace('{year}', formatNumForLang(bs.year, state.lang))
    ];

    if (isGregorianLeapYear(ad.year)) {
      items.push(t.adLeapMeta.replace('{year}', formatNumForLang(ad.year, state.lang)));
    }

    dom.resultMeta.innerHTML = '';
    items.forEach((text) => {
      const span = document.createElement('span');
      span.className = 'converter-meta-item';
      span.textContent = text;
      dom.resultMeta.appendChild(span);
    });
    dom.resultMeta.hidden = false;
    dom.copyBtn.disabled = false;
    if (dom.showInCalBtn) {
      dom.showInCalBtn.textContent = t.showInCalBtn;
      dom.showInCalBtn.hidden = false;
    }
  };

  const applyTranslations = () => {
    const t = UI_COPY[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.docTitle;

    dom.langButtons.forEach((btn) => {
      const active = btn.dataset.dcLang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (dom.breadcrumbHome) dom.breadcrumbHome.textContent = t.breadcrumbHome;
    if (dom.breadcrumbCurrent) dom.breadcrumbCurrent.textContent = t.breadcrumbCurrent;
    if (dom.eyebrow) dom.eyebrow.textContent = t.eyebrow;
    if (dom.pageTitle) dom.pageTitle.textContent = t.pageTitle;
    if (dom.pageDesc) dom.pageDesc.textContent = t.pageDesc;

    if (dom.todayBannerLabel) dom.todayBannerLabel.textContent = t.todayBannerLabel;
    if (dom.todayBsTag) dom.todayBsTag.textContent = t.bsTag;
    if (dom.todayAdTag) dom.todayAdTag.textContent = t.adTag;

    if (dom.cardTitle) dom.cardTitle.textContent = t.cardTitle;
    if (dom.rangeNote) dom.rangeNote.textContent = t.rangeNote;
    if (dom.fromTag) dom.fromTag.textContent = t.fromTag;
    if (dom.toTag) dom.toTag.textContent = t.toTag;
    if (dom.swapBtn) dom.swapBtn.setAttribute('aria-label', t.swapAria);

    if (dom.selectLabel) {
      dom.selectLabel.textContent = t.selectDate;
      dom.selectLabel.setAttribute('for', state.mode === 'BS_TO_AD' ? 'dcBsYearSelect' : 'dcAdDateInput');
    }

    if (dom.bsYearLabel) dom.bsYearLabel.textContent = t.bsYearLabel;
    if (dom.bsMonthLabel) dom.bsMonthLabel.textContent = t.bsMonthLabel;
    if (dom.bsDayLabel) dom.bsDayLabel.textContent = t.bsDayLabel;
    if (dom.adDateLabel) dom.adDateLabel.textContent = t.adDateLabel;
    if (dom.manualLabel) dom.manualLabel.textContent = t.manualLabel;

    if (dom.convertBtn) dom.convertBtn.textContent = t.convertBtn;
    if (dom.todayBtn) dom.todayBtn.textContent = t.todayBtn;
    if (dom.clearBtn) dom.clearBtn.textContent = t.clearBtn;
    if (dom.resultTitle) dom.resultTitle.textContent = t.resultTitle;
    if (dom.copyBtnLabel) dom.copyBtnLabel.textContent = t.copyBtn;
    if (dom.showInCalBtn) dom.showInCalBtn.textContent = t.showInCalBtn;

    if (dom.disclaimerTitle) dom.disclaimerTitle.textContent = t.disclaimerTitle;
    if (dom.disclaimerText) dom.disclaimerText.textContent = t.disclaimerText;
    if (dom.ctaTitle) dom.ctaTitle.textContent = t.ctaTitle;
    if (dom.ctaDesc) dom.ctaDesc.textContent = t.ctaDesc;
    if (dom.ctaBtn) dom.ctaBtn.textContent = t.ctaBtn;

    syncModeUi();
    populateBsYears();
    populateBsMonths();
    populateBsDays(dom.bsYearSelect.value, dom.bsMonthSelect.value);
    renderTodayBanner();
    renderResult();
  };

  const syncModeUi = () => {
    const t = UI_COPY[state.lang];
    const isBsToAd = state.mode === 'BS_TO_AD';

    if (dom.directionDesc) {
      dom.directionDesc.textContent = isBsToAd ? t.dirBsToAdDesc : t.dirAdToBsDesc;
    }
    if (dom.fromLabel) dom.fromLabel.textContent = isBsToAd ? t.bsLabel : t.adLabel;
    if (dom.toLabel) dom.toLabel.textContent = isBsToAd ? t.adLabel : t.bsLabel;
    if (dom.pickerHint) dom.pickerHint.textContent = isBsToAd ? t.pickerHintBs : t.pickerHintAd;
    if (dom.dateTextInput) {
      dom.dateTextInput.placeholder = isBsToAd ? t.placeholderBs : t.placeholderAd;
    }
    if (dom.selectLabel) {
      dom.selectLabel.setAttribute('for', isBsToAd ? 'dcBsYearSelect' : 'dcAdDateInput');
    }
    if (dom.bsPicker) dom.bsPicker.hidden = !isBsToAd;
    if (dom.adPicker) dom.adPicker.hidden = isBsToAd;
  };

  const syncBsDropdownsToIso = (isoStr) => {
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(isoStr);
    if (!match) return;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    if (y < BS_MIN_YEAR || y > BS_MAX_YEAR || m < 1 || m > 12) return;
    dom.bsYearSelect.value = String(y);
    dom.bsMonthSelect.value = String(m);
    populateBsDays(y, m, String(d));
  };

  const parseManualParts = (rawText) => {
    const normalized = toAsciiDigits(rawText).replace(/[./,\s]/g, '-').trim();
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(normalized);
    if (!match) return null;
    return {
      year: Number(match[1]),
      month: Number(match[2]),
      day: Number(match[3]),
      normalized: formatIso(Number(match[1]), Number(match[2]), Number(match[3]))
    };
  };

  const getActiveInputString = () => {
    const manualRaw = (dom.dateTextInput.value || '').trim();
    if (manualRaw) return manualRaw;

    if (state.mode === 'BS_TO_AD') {
      const y = dom.bsYearSelect.value;
      const m = dom.bsMonthSelect.value;
      const d = dom.bsDaySelect.value;
      if (y && m && d) {
        return formatIso(Number(y), Number(m), Number(d));
      }
      return '';
    }

    return (dom.adDateInput.value || '').trim();
  };

  const dispatchConversionEvent = (conversion) => {
    if (!conversion) return;
    try {
      window.dispatchEvent(new CustomEvent('smarttravel:dc-converted', { detail: conversion }));
    } catch (_err) {
      // Ignore event errors in older environments
    }
  };

  const validateAndConvert = (inputRaw, options) => {
    const opts = options || {};
    const t = UI_COPY[state.lang];
    clearError();
    hideCopyFeedback();

    if (typeof window.DateConverter !== 'function') {
      showError(t.errLibrary);
      return false;
    }

    if (!inputRaw) {
      showError(t.errEmpty);
      return false;
    }

    const parts = parseManualParts(inputRaw);
    if (!parts) {
      const example = state.mode === 'BS_TO_AD' ? '2083-07-04' : '2026-10-21';
      showError(t.errFormat.replace('{example}', example));
      return false;
    }

    const { year, month, day, normalized } = parts;

    if (state.mode === 'BS_TO_AD') {
      if (year < BS_MIN_YEAR || year > BS_MAX_YEAR) {
        showError(t.errOutOfRangeBs);
        return false;
      }
      if (month < 1 || month > 12) {
        showError(t.errFormat.replace('{example}', '2083-07-04'));
        return false;
      }
      const maxDays = getBsMonthLength(year, month);
      if (day < 1 || day > maxDays) {
        const monthName = BS_MONTHS[state.lang][month - 1] || BS_MONTHS.en[month - 1];
        showError(
          t.errInvalidBsDay
            .replace('{month}', monthName)
            .replace('{year}', formatNumForLang(year, state.lang))
            .replace(/\{days\}/g, formatNumForLang(maxDays, state.lang))
        );
        return false;
      }
      if (year === 2099 && month === 12 && day > maxDays) {
        showError(t.errOutOfRangeBs);
        return false;
      }

      try {
        const adResult = new window.DateConverter(normalized).toAd();
        const bsResult = { year, month, date: day, day: adResult.day };
        const bsIso = formatIso(year, month, day);
        const adIso = formatIso(adResult.year, adResult.month, adResult.date);

        dom.dateTextInput.value = bsIso;
        syncBsDropdownsToIso(bsIso);

        state.lastConversion = {
          mode: 'BS_TO_AD',
          bs: bsResult,
          ad: adResult,
          bsIso,
          adIso,
          bsMonthDays: maxDays,
          silentCalendar: Boolean(opts.silentCalendar)
        };
        renderResult();
        if (!opts.silentCalendar) dispatchConversionEvent(state.lastConversion);
        return true;
      } catch (_err) {
        showError(t.errOutOfRangeBs);
        return false;
      }
    }

    // AD -> BS
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      showError(t.errInvalidAdDay);
      return false;
    }
    const utcCheck = new Date(Date.UTC(year, month - 1, day));
    if (
      utcCheck.getUTCFullYear() !== year ||
      utcCheck.getUTCMonth() !== month - 1 ||
      utcCheck.getUTCDate() !== day
    ) {
      showError(t.errInvalidAdDay);
      return false;
    }

    if (normalized < AD_MIN_STR || normalized > AD_MAX_STR) {
      showError(t.errOutOfRangeAd);
      return false;
    }

    try {
      const bsResult = new window.DateConverter(normalized).toBs();
      const adResult = { year, month, date: day, day: bsResult.day };
      const bsIso = formatIso(bsResult.year, bsResult.month, bsResult.date);
      const adIso = formatIso(year, month, day);
      const bsMonthDays = getBsMonthLength(bsResult.year, bsResult.month);

      dom.adDateInput.value = adIso;
      dom.dateTextInput.value = adIso;

      state.lastConversion = {
        mode: 'AD_TO_BS',
        bs: bsResult,
        ad: adResult,
        bsIso,
        adIso,
        bsMonthDays,
        silentCalendar: Boolean(opts.silentCalendar)
      };
      renderResult();
      if (!opts.silentCalendar) dispatchConversionEvent(state.lastConversion);
      return true;
    } catch (_err) {
      showError(t.errOutOfRangeAd);
      return false;
    }
  };

  const setToday = () => {
    const adToday = getKathmanduTodayAd();
    if (typeof window.DateConverter !== 'function') {
      showError(UI_COPY[state.lang].errLibrary);
      return;
    }

    if (state.mode === 'AD_TO_BS') {
      dom.adDateInput.value = adToday.iso;
      dom.dateTextInput.value = adToday.iso;
      validateAndConvert(adToday.iso);
      return;
    }

    try {
      const bsToday = new window.DateConverter(adToday.iso).toBs();
      const bsIso = formatIso(bsToday.year, bsToday.month, bsToday.date);
      syncBsDropdownsToIso(bsIso);
      dom.dateTextInput.value = bsIso;
      validateAndConvert(bsIso);
    } catch (_err) {
      showError(UI_COPY[state.lang].errOutOfRangeBs);
    }
  };

  const clearConverter = () => {
    clearError();
    hideCopyFeedback();
    state.lastConversion = null;
    dom.bsYearSelect.value = '';
    dom.bsMonthSelect.value = '';
    populateBsDays('', '');
    dom.adDateInput.value = '';
    dom.dateTextInput.value = '';
    renderResult();
  };

  const swapDirection = () => {
    clearError();
    hideCopyFeedback();
    const previous = state.lastConversion;

    state.mode = state.mode === 'BS_TO_AD' ? 'AD_TO_BS' : 'BS_TO_AD';
    syncModeUi();

    if (previous) {
      const nextInputIso = state.mode === 'BS_TO_AD' ? previous.bsIso : previous.adIso;
      if (state.mode === 'BS_TO_AD') {
        syncBsDropdownsToIso(nextInputIso);
      } else {
        dom.adDateInput.value = nextInputIso;
      }
      dom.dateTextInput.value = nextInputIso;
      validateAndConvert(nextInputIso, { silentCalendar: true });
    } else {
      dom.dateTextInput.value = '';
      renderResult();
    }
  };

  const copyConvertedDate = async () => {
    if (!state.lastConversion) return;
    const t = UI_COPY[state.lang];
    const { mode, bs, ad, bsIso, adIso } = state.lastConversion;
    const isBsToAd = mode === 'BS_TO_AD';
    const human = isBsToAd ? formatAdHuman(ad, state.lang) : formatBsHuman(bs, state.lang);
    const iso = isBsToAd ? adIso : bsIso;
    const textToCopy = `${human} (${formatNumForLang(iso, state.lang)})`;

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      } catch (_err) {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const temp = document.createElement('textarea');
        temp.value = textToCopy;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        copied = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch (_err) {
        copied = false;
      }
    }

    if (copied) {
      dom.copyBtnLabel.textContent = t.copiedBtn;
      dom.copyFeedback.textContent = t.copiedMsg;
      dom.copyFeedback.hidden = false;
      if (state.copyResetTimer) window.clearTimeout(state.copyResetTimer);
      state.copyResetTimer = window.setTimeout(() => {
        dom.copyBtnLabel.textContent = UI_COPY[state.lang].copyBtn;
      }, 2200);
    } else {
      dom.copyFeedback.textContent = t.copyFailedMsg;
      dom.copyFeedback.hidden = false;
    }
  };

  const setLanguage = (nextLang) => {
    if (!nextLang || !UI_COPY[nextLang] || nextLang === state.lang) return;
    state.lang = nextLang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, nextLang);
    } catch (_err) {
      // Ignore storage restrictions
    }
    clearError();
    applyTranslations();
    try {
      window.dispatchEvent(new CustomEvent('smarttravel:dc-langchange', { detail: { lang: state.lang } }));
    } catch (_err) {
      // Ignore
    }
  };

  // Event listeners
  dom.langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.dcLang));
  });

  const handleBsDropdownChange = () => {
    clearError();
    const y = dom.bsYearSelect.value;
    const m = dom.bsMonthSelect.value;
    const prevDay = dom.bsDaySelect.value;
    populateBsDays(y, m, prevDay);
    const d = dom.bsDaySelect.value;
    if (y && m && d) {
      dom.dateTextInput.value = formatIso(Number(y), Number(m), Number(d));
    }
  };

  dom.bsYearSelect.addEventListener('change', handleBsDropdownChange);
  dom.bsMonthSelect.addEventListener('change', handleBsDropdownChange);
  dom.bsDaySelect.addEventListener('change', () => {
    clearError();
    const y = dom.bsYearSelect.value;
    const m = dom.bsMonthSelect.value;
    const d = dom.bsDaySelect.value;
    if (y && m && d) {
      dom.dateTextInput.value = formatIso(Number(y), Number(m), Number(d));
    }
  });

  dom.adDateInput.addEventListener('change', () => {
    clearError();
    if (dom.adDateInput.value) {
      dom.dateTextInput.value = dom.adDateInput.value;
    }
  });

  dom.dateTextInput.addEventListener('input', () => {
    clearError();
    const parsed = parseManualParts(dom.dateTextInput.value);
    if (!parsed) return;
    if (state.mode === 'BS_TO_AD') {
      syncBsDropdownsToIso(parsed.normalized);
    } else if (parsed.normalized >= AD_MIN_STR && parsed.normalized <= AD_MAX_STR) {
      const check = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day));
      if (
        check.getUTCFullYear() === parsed.year &&
        check.getUTCMonth() === parsed.month - 1 &&
        check.getUTCDate() === parsed.day
      ) {
        dom.adDateInput.value = parsed.normalized;
      }
    }
  });

  dom.form.addEventListener('submit', (event) => {
    event.preventDefault();
    validateAndConvert(getActiveInputString());
  });

  dom.swapBtn.addEventListener('click', swapDirection);
  dom.todayBtn.addEventListener('click', setToday);
  dom.clearBtn.addEventListener('click', clearConverter);
  dom.copyBtn.addEventListener('click', copyConvertedDate);

  if (dom.showInCalBtn) {
    dom.showInCalBtn.addEventListener('click', () => {
      if (!state.lastConversion) return;
      try {
        window.dispatchEvent(
          new CustomEvent('smarttravel:dc-jump-calendar', {
            detail: { bsIso: state.lastConversion.bsIso, adIso: state.lastConversion.adIso }
          })
        );
      } catch (_err) {
        // Ignore
      }
    });
  }

  // Expose integration bridge for Nepali Calendar UI
  window.SMART_TRAVEL_DATE_CONVERTER = {
    BS_MIN_YEAR,
    BS_MAX_YEAR,
    BS_MONTHS,
    AD_MONTHS,
    WEEKDAYS,
    toNepaliDigits,
    toAsciiDigits,
    getBsMonthLength,
    getKathmanduTodayAd,
    formatBsHuman,
    formatAdHuman,
    getLang: () => state.lang,
    setLang: setLanguage,
    selectFromCalendar: (bsIso, adIso) => {
      if (state.mode === 'BS_TO_AD') {
        syncBsDropdownsToIso(bsIso);
        dom.dateTextInput.value = bsIso;
        validateAndConvert(bsIso, { silentCalendar: true });
      } else {
        dom.adDateInput.value = adIso;
        dom.dateTextInput.value = adIso;
        validateAndConvert(adIso, { silentCalendar: true });
      }
    }
  };

  // Initialize language from URL (?lang=ne|pt|en) or saved preference
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  let savedLang = null;
  try {
    savedLang = window.localStorage.getItem(STORAGE_LANG_KEY);
  } catch (_err) {
    savedLang = null;
  }

  if (urlLang && UI_COPY[urlLang]) {
    state.lang = urlLang;
  } else if (savedLang && UI_COPY[savedLang]) {
    state.lang = savedLang;
  }

  applyTranslations();
  setToday();
})();
