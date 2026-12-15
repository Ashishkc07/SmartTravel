(() => {
  'use strict';

  const TRAVEL_WA = '351920100670';
  const STUDIO_WA = '351920050017';
  const CONTACT_EMAIL = 'importancianotoria@gmail.com';
  const LANG_STORAGE_KEY = 'smartTravelLang';

  const BASELINE_RATES = {
    NPR: { rate: 147.2, fee: 4.5, label: 'NPR' },
    INR: { rate: 91.4, fee: 4.5, label: 'INR' },
    BDT: { rate: 129.8, fee: 4.5, label: 'BDT' },
    USD: { rate: 1.085, fee: 5.0, label: 'USD' },
    BRL: { rate: 6.18, fee: 4.5, label: 'BRL' },
    PKR: { rate: 301.5, fee: 4.5, label: 'PKR' },
    GBP: { rate: 0.855, fee: 5.0, label: 'GBP' }
  };

  const DEFAULT_NEWS = [
    {
      category: 'AIMA Updates',
      date: '2026-12-10',
      sourceName: 'aima.gov.pt',
      sourceUrl: 'https://aima.gov.pt/en',
      title: {
        en: 'AIMA residence card renewal checklist & biometrics readiness',
        pt: 'Checklist para renovação de autorização de residência na AIMA',
        ne: 'AIMA आवासीय कार्ड नवीकरण कागजात र बायोमेट्रिक्स तयारी सूची',
        hi: 'AIMA रेजिडेंस कार्ड नवीनीकरण चेकलिस्ट और बायोमेट्रिक्स तैयारी'
      },
      summary: {
        en: 'Keep NIF tax clearance, NISS social security proof, valid passport, and updated lease or address ready before your scheduled appointment.',
        pt: 'Tenha NIF regularizado, comprovativo da Segurança Social, passaporte válido e morada atualizada antes do agendamento.',
        ne: 'तोकिएको मिति अघि कर चुक्ता (Finanças), सामाजिक सुरक्षा (Segurança Social), मान्य पासपोर्ट र ठेगाना प्रमाण तयार राख्नुहोस्।',
        hi: 'अपॉइंटमेंट से पहले टैक्स प्रमाण (NIF), सोशल सिक्योरिटी (NISS), वैध पासपोर्ट और अपडेटेड पता तैयार रखें।'
      }
    },
    {
      category: 'Residence Permits',
      date: '2026-12-06',
      sourceName: 'aima.gov.pt',
      sourceUrl: 'https://aima.gov.pt/en',
      title: {
        en: 'Family reunification document formatting & legalized certificates',
        pt: 'Reagrupamento familiar: certidões apostiladas e traduções',
        ne: 'परिवार पुनर्मिलन (Family Reunification) कागजात र प्रमाणीकरण नियम',
        hi: 'फैमिली रीयूनिफिकेशन दस्तावेज़ और प्रमाणित अनुवाद नियम'
      },
      summary: {
        en: 'Birth and marriage certificates submitted for Portugal family reunification generally require Apostille or consular legalization plus certified translation.',
        pt: 'Certidões de nascimento e casamento exigem normalmente Apostila de Haia ou legalização consular e tradução certificada.',
        ne: 'जन्मदर्ता र विवाहदर्ता प्रमाणपत्रमा सामान्यतया Apostille वा कन्सुलर प्रमाणीकरण र प्रमाणित अनुवाद आवश्यक पर्छ।',
        hi: 'जन्म और विवाह प्रमाणपत्रों के लिए आमतौर पर एपोस्टिल या कांसुलर सत्यापन और प्रमाणित अनुवाद आवश्यक होता है।'
      }
    },
    {
      category: 'Travel Rules',
      date: '2026-12-02',
      sourceName: 'MNE Portugal',
      sourceUrl: 'https://portaldascomunidades.mne.gov.pt',
      title: {
        en: 'Travelling outside Schengen with an expired or pending card',
        pt: 'Viajar fora do Espaço Schengen com cartão caducado ou pendente',
        ne: 'म्याद सकिएको वा प्रतीक्षारत कार्डमा सेन्जेन बाहिर यात्रा गर्ने नियम',
        hi: 'एक्सपायर या पेंडिंग कार्ड के साथ शेंगेन से बाहर यात्रा के नियम'
      },
      summary: {
        en: 'Check airline transit rules before departure: Portuguese decree extensions inside Portugal do not automatically grant third-country Schengen transit.',
        pt: 'Verifique sempre as regras de trânsito das companhias aéreas: prorrogações nacionais podem não ser aceites em escalas fora de Portugal.',
        ne: 'उडान अघि ट्रान्जिट नियम अनिवार्य जाँच गर्नुहोस्: पोर्चुगल भित्रको म्याद थप अन्य देशको ट्रान्जिटमा स्वतः मान्य नहुन सक्छ।',
        hi: 'उड़ान से पहले एयरलाइन ट्रांजिट नियम जांचें: पुर्तगाल के भीतर विस्तार अन्य देशों के ट्रांजिट में स्वतः मान्य नहीं होता।'
      }
    }
  ];

  const I18N = {
    en: {
      navTransfer: 'Money Transfer',
      navFlights: 'Flights & Visas',
      navNews: 'Immigration News',
      navStudio: 'Creative Studio',
      navShop: 'Visit Our Shop',
      navCta: 'Get a Quote',
      linkRates: 'Live Rates',
      linkImmigration: 'AIMA Desk',
      linkCalendar: 'Nepali Calendar',
      linkPortfolio: 'Studio Portfolio',
      linkTeam: 'Our Team',
      linkContact: 'Contact Page',
      linkAllServices: 'All Services',
      linkAbout: 'About Smart Travel',
      heroEyebrow: 'Rua Arco da Graça N35, 1150-049 Lisbon · Trusted since 2015',
      heroTitleMain: 'Fast international transfers & global flights,',
      heroTitleAccent: 'backed by local support in central Lisbon.',
      heroLead:
        'Send EUR home with zero-surprise fees, book verified worldwide flights with visa documentation guidance, follow Portugal immigration updates, or collaborate with our creative studio.',
      heroHours: 'Open Daily 10:00 – 20:00',
      path1Title: 'Send Money',
      path1Desc: "Calculate live EUR payouts for NPR, INR, BDT, USD & BRL and lock today's rate.",
      path1Cta: 'Estimate Payout →',
      path2Title: 'Book Flights & Visas',
      path2Desc: 'Compare global airlines, add family passenger details, and include visa support.',
      path2Cta: 'Build Trip Quote →',
      path3Title: 'Immigration Updates',
      path3Desc: 'Stay informed on AIMA appointments, residence renewals, and travel entry rules.',
      path3Cta: 'Read Updates →',
      path4Title: 'Creative Studio',
      path4Desc: 'Commercial photography, reels, branding, and business websites in Lisbon.',
      path4Cta: 'Explore Studio →',
      transferKicker: 'MONEY TRANSFER CALCULATOR',
      transferTitle: 'Zero-surprise international transfers from Lisbon',
      transferDesc:
        'Know your exact exchange rate, fee breakdown, and recipient payout before visiting our counter or locking your quote on WhatsApp.',
      tStep1Title: 'Preview full payout & fee upfront',
      tStep1Desc:
        'Compare EUR payouts to Nepal, India, Bangladesh, USA, Brazil, Pakistan, and the UK with no hidden counter surprises.',
      tStep2Title: 'Lock your rate directly on WhatsApp',
      tStep2Desc: 'Tap once to send your exact amount and corridor to our desk before heading over.',
      tStep3Title: 'Complete in person with valid ID',
      tStep3Desc:
        'Fast bank deposit, mobile wallet, or cash pickup via regulated transfer partners at Rua Arco da Graça N35.',
      viewAllRatesLink: 'Compare all corridor rates & table →',
      calcHeading: 'Transfer Estimator',
      calcSendLabel: 'YOU SEND (EUR)',
      calcCurrencyLabel: 'RECIPIENT RECEIVES',
      calcRowSend: 'You send',
      calcRowFee: 'Zero-surprise fee',
      calcRowTotal: 'Total to pay',
      calcRowRate: 'Exchange rate',
      calcRowPayout: 'Estimated payout',
      lockRateWa: 'Lock This Rate on WhatsApp →',
      lockRateCopy: 'Copy Quote Summary',
      calcDisclaimer:
        'Indicative counter estimate. Exact verified rate, partner channel, and ID requirements are confirmed prior to settlement.',
      trustPartnersLabel: 'Regulated global transfer partners',
      trustAddressLabel: 'Lisbon storefront counter',
      trustAddressSub: 'Central Lisbon · Near Martim Moniz & Rossio',
      trustHoursLabel: 'Daily opening hours',
      trustHoursValue: 'Mon – Sun: 10:00 – 20:00',
      trustHoursSub: 'Walk-ins & WhatsApp desk open 7 days',
      flightsKicker: 'STEP-BY-STEP TRIP BUILDER',
      flightsTitle: 'Book worldwide flights & visa support',
      flightsDesc:
        'Complete three quick steps to get accurate airline fares, baggage rules, and optional visa documentation assistance from our Lisbon desk.',
      step1Tab: '1. Route',
      step2Tab: '2. Dates & Visa',
      step3Tab: '3. Confirm',
      modeRound: 'Round-Trip',
      modeOneWay: 'One-Way',
      modeMulti: 'Multi-City',
      labelFrom: 'DEPARTURE CITY OR AIRPORT',
      labelTo: 'DESTINATION CITY OR AIRPORT',
      popularRoutes: 'Popular corridors:',
      wizardStep1Hint: 'No passport details required yet — start with your route.',
      nextDatesVisa: 'Next: Dates & Visa →',
      labelDepart: 'DEPARTURE DATE',
      labelReturn: 'RETURN DATE',
      labelAdults: 'ADULTS (12+ YRS)',
      labelKids: 'KIDS / INFANTS (<12)',
      kidsAgesTitle: 'Exact age of each child / infant on travel date',
      kidsAgesSub: 'Used to calculate infant (<2 yrs) and child (2–11 yrs) airline fare brackets.',
      visaCheckTitle: 'Need Visa Documentation Support?',
      visaCheckDesc:
        'Add verified flight itinerary reservations, transit visa check, and travel insurance documentation help.',
      backRoute: '← Back to Route',
      nextConfirm: 'Next: Confirm Inquiry →',
      labelName: 'FULL NAME',
      labelPhone: 'WHATSAPP / PHONE',
      labelNotes: 'BAGGAGE / FLEXIBLE DATES / NOTES',
      backDates: '← Edit Dates & Visa',
      sendFlightWa: 'Send Quote via WhatsApp →',
      sendFlightEmail: 'Send via Email',
      copyFlightBtn: 'Copy Details',
      newsKicker: 'PORTUGAL IMMIGRATION FEED',
      newsTitle: 'Categorized AIMA, permit & travel rule updates',
      newsDesc:
        'Plain-language summaries with publication dates and direct official source links so you can prepare paperwork calmly.',
      catAll: 'All Updates',
      catAima: 'AIMA Updates',
      catPermits: 'Residence Permits',
      catTravel: 'Travel Rules',
      officeCheckTitle: 'Need an in-person visa or AIMA document check in Lisbon?',
      officeCheckDesc:
        'Visit our desk at Rua Arco da Graça N35 for document review, renewal checklist preparation, and itinerary bookings before submitting paperwork.',
      officeCheckWa: 'Book Document Check →',
      officeCheckHub: 'Open Full Immigration Desk',
      calTitle: 'Nepali Calendar & Date Converter',
      calDesc: 'Explore Nepali dates, festivals and important celebrations wherever you are.',
      calCta: 'Explore Calendar',
      studioKicker: 'CREATIVE BRANCH · LISBON STUDIO',
      studioTitle: 'Creative Studio',
      studioDesc:
        'Operated separately from our travel & remittance counter — commercial photography, brand videography, graphic identity, and custom websites for Lisbon businesses.',
      studioTabAll: 'All Work',
      studioTabPhoto: 'Photography',
      studioTabVideo: 'Videography',
      studioTabDesign: 'Graphic Design & Web',
      studioCard1Tag: 'Photography',
      studioCard1Title: 'Portraits, Products & Local Events',
      studioCard1Desc:
        'Editorial portraits, restaurant & shop menus, and family milestone coverage with clean natural color grading.',
      studioCard2Tag: 'Videography',
      studioCard2Title: 'Promo Reels & Brand Storytelling',
      studioCard2Desc:
        'Short-form vertical reels, hospitality highlight clips, and multi-language launch videos edited for web and social.',
      studioCard3Tag: 'Graphic Design & Web',
      studioCard3Title: 'Logos, Print Cards & Business Websites',
      studioCard3Desc:
        'Custom brand systems, flyers, packaging print-ready files, and responsive multilingual websites built to convert.',
      studioDirectorLabel: 'Creative Director:',
      studioBriefCta: 'Book Studio Project',
      studioPortfolioCta: 'Open Full Portfolio →',
      studioFormService: 'CREATIVE SERVICE',
      studioFormName: 'YOUR NAME',
      studioFormPhone: 'PHONE / WHATSAPP',
      studioFormNotes: 'PROJECT DETAILS',
      studioFormHint: 'Direct brief goes to Studio WhatsApp (+351 920 050 017).',
      studioSendWa: 'Send Brief on WhatsApp →',
      shopKicker: 'VISIT OUR LISBON OFFICE',
      shopTitle: 'Visit Our Shop in Central Lisbon',
      shopDesc:
        'Speak face-to-face in English, Portuguese, Nepali, or Hindi for transfers, flight tickets, visa checks, or studio appointments.',
      shopAddressLabel: 'STOREFRONT ADDRESS',
      shopHoursLabel: 'DAILY OPENING HOURS',
      shopHoursValue: 'Monday – Sunday: 10:00 – 20:00',
      shopTravelWaLabel: 'TRAVEL, MONEY TRANSFER & VISA DESK',
      shopStudioWaLabel: 'CREATIVE STUDIO (ASHISH KHATRI KC)',
      shopEmailLabel: 'EMAIL',
      shopChatBtn: 'Message Us on WhatsApp →',
      shopDirectionsBtn: 'Get Directions ↗',
      footerSummary:
        'International money transfers, worldwide flight ticketing, visa documentation guidance, and creative production in Lisbon since 2015.',
      footerColTools: 'SERVICES & TOOLS',
      footerColCompany: 'COMPANY & STUDIO',
      footerLegal:
        'Indicative exchange rates and AIMA guidance are informational. Final payout rates, transfer fees, partner terms, and airline fares are verified prior to confirmation.',
      floatingWa: 'Ask Rates / Flights',
      // Dynamic JS strings
      dynIndicative: 'Indicative daily rates · Updated',
      dynLive: 'Live counter rates · Updated',
      dynCopyOk: 'Quote copied to clipboard.',
      dynErrRoute: 'Please enter both departure and destination cities.',
      dynErrDepart: 'Please select a departure date.',
      dynErrReturn: 'Please choose a return date on or after your departure date.',
      dynErrContact: 'Please enter your full name and WhatsApp or phone number.',
      dynErrStudio: 'Please enter your name and WhatsApp or phone number.',
      dynWaOpened: 'WhatsApp inquiry prepared — confirm or use Email/Copy below.',
      dynCopiedFlight: 'Flight inquiry copied to clipboard.',
      dynOfficialSource: 'Official source:',
      dynEmptyNews: 'No articles in this category yet — see all updates or visit our Immigration Hub.',
      dynChildAge: 'Child {n} age',
      dynInfant: 'Under 2 yrs (Infant)',
      dynYrs: '{y} yrs',
      dynVisaYes: 'Yes — Include visa itinerary & document check',
      dynVisaNo: 'No visa assistance needed'
    },
    pt: {
      navTransfer: 'Transferências',
      navFlights: 'Voos e Vistos',
      navNews: 'Notícias AIMA',
      navStudio: 'Estúdio Criativo',
      navShop: 'Visitar Loja',
      navCta: 'Pedir Cotação',
      linkRates: 'Taxas ao Vivo',
      linkImmigration: 'Balcão AIMA',
      linkCalendar: 'Calendário Nepalês',
      linkPortfolio: 'Portfólio do Estúdio',
      linkTeam: 'Nossa Equipa',
      linkContact: 'Contactos',
      linkAllServices: 'Todos os Serviços',
      linkAbout: 'Sobre Nós',
      heroEyebrow: 'Rua Arco da Graça N35, 1150-049 Lisboa · Desde 2015',
      heroTitleMain: 'Transferências internacionais rápidas e voos globais,',
      heroTitleAccent: 'com apoio presencial no centro de Lisboa.',
      heroLead:
        'Envie EUR sem taxas surpresa, reserve voos mundiais com apoio documental para vistos, acompanhe notícias da AIMA ou contrate o nosso estúdio criativo.',
      heroHours: 'Aberto todos os dias 10:00 – 20:00',
      path1Title: 'Enviar Dinheiro',
      path1Desc: 'Calcule o valor em NPR, INR, BDT, USD e BRL e garanta a taxa do dia.',
      path1Cta: 'Calcular Envio →',
      path2Title: 'Voos e Vistos',
      path2Desc: 'Compare companhias aéreas, indique passageiros e adicione apoio de visto.',
      path2Cta: 'Criar Pedido →',
      path3Title: 'Atualizações AIMA',
      path3Desc: 'Acompanhe prazos da AIMA, renovações de residência e regras de viagem.',
      path3Cta: 'Ver Notícias →',
      path4Title: 'Estúdio Criativo',
      path4Desc: 'Fotografia comercial, vídeo, design gráfico e websites em Lisboa.',
      path4Cta: 'Ver Estúdio →',
      transferKicker: 'CALCULADORA DE TRANSFERÊNCIAS',
      transferTitle: 'Envios internacionais transparentes a partir de Lisboa',
      transferDesc:
        'Veja a taxa de câmbio, comissão exata e valor final recebido antes de visitar a loja ou bloquear a taxa por WhatsApp.',
      tStep1Title: 'Veja o valor total e a taxa antecipadamente',
      tStep1Desc:
        'Compare envios em EUR para Nepal, Índia, Bangladesh, EUA, Brasil, Paquistão e Reino Unido sem surpresas.',
      tStep2Title: 'Bloqueie a taxa no WhatsApp',
      tStep2Desc: 'Envie o montante e destino com um clique antes de passar pelo balcão.',
      tStep3Title: 'Conclua presencialmente com identificação',
      tStep3Desc:
        'Depósito bancário, carteira móvel ou levantamento com parceiros regulados na Rua Arco da Graça N35.',
      viewAllRatesLink: 'Ver tabela completa de taxas →',
      calcHeading: 'Simulador de Envio',
      calcSendLabel: 'ENVIA (EUR)',
      calcCurrencyLabel: 'DESTINATÁRIO RECEBE',
      calcRowSend: 'Montante a enviar',
      calcRowFee: 'Comissão transparente',
      calcRowTotal: 'Total a pagar',
      calcRowRate: 'Taxa de câmbio',
      calcRowPayout: 'Valor estimado recebido',
      lockRateWa: 'Bloquear Taxa no WhatsApp →',
      lockRateCopy: 'Copiar Resumo',
      calcDisclaimer:
        'Estimativa indicativa de balcão. A taxa final e os documentos exigidos são confirmados antes da operação.',
      trustPartnersLabel: 'Parceiros internacionais regulados',
      trustAddressLabel: 'Balcão em Lisboa',
      trustAddressSub: 'Centro de Lisboa · Junto ao Martim Moniz e Rossio',
      trustHoursLabel: 'Horário diário',
      trustHoursValue: 'Seg – Dom: 10:00 – 20:00',
      trustHoursSub: 'Atendimento presencial e WhatsApp 7 dias/semana',
      flightsKicker: 'PEDIDO DE VOO PASSO A PASSO',
      flightsTitle: 'Reservar voos mundiais e apoio para vistos',
      flightsDesc:
        'Preencha três passos simples para receber tarifas aéreas reais, regras de bagagem e apoio documental de visto.',
      step1Tab: '1. Rota',
      step2Tab: '2. Datas e Visto',
      step3Tab: '3. Confirmar',
      modeRound: 'Ida e Volta',
      modeOneWay: 'Só Ida',
      modeMulti: 'Várias Cidades',
      labelFrom: 'CIDADE OU AEROPORTO DE ORIGEM',
      labelTo: 'CIDADE OU AEROPORTO DE DESTINO',
      popularRoutes: 'Rotas populares:',
      wizardStep1Hint: 'Não precisa de dados de passaporte agora — comece pela rota.',
      nextDatesVisa: 'Seguinte: Datas e Visto →',
      labelDepart: 'DATA DE PARTIDA',
      labelReturn: 'DATA DE REGRESSO',
      labelAdults: 'ADULTOS (12+ ANOS)',
      labelKids: 'CRIANÇAS / BEBÉS (<12)',
      kidsAgesTitle: 'Idade exata de cada criança à data da viagem',
      kidsAgesSub: 'Necessário para tarifas de bebé (<2 anos) e criança (2–11 anos).',
      visaCheckTitle: 'Precisa de Apoio Documental para Visto?',
      visaCheckDesc:
        'Inclui reserva de itinerário verificada, verificação de escalas/trânsito e orientação de seguro de viagem.',
      backRoute: '← Voltar à Rota',
      nextConfirm: 'Seguinte: Confirmar →',
      labelName: 'NOME COMPLETO',
      labelPhone: 'WHATSAPP / TELEFONE',
      labelNotes: 'BAGAGEM / DATAS FLEXÍVEIS / NOTAS',
      backDates: '← Editar Datas e Visto',
      sendFlightWa: 'Enviar Pedido por WhatsApp →',
      sendFlightEmail: 'Enviar por Email',
      copyFlightBtn: 'Copiar Resumo',
      newsKicker: 'INFORMAÇÃO DE IMIGRAÇÃO EM PORTUGAL',
      newsTitle: 'Atualizações da AIMA, residência e regras de viagem',
      newsDesc:
        'Resumos objetivos com data de publicação e ligação direta às fontes oficiais.',
      catAll: 'Todas',
      catAima: 'AIMA',
      catPermits: 'Residência',
      catTravel: 'Regras de Viagem',
      officeCheckTitle: 'Precisa de verificação presencial de visto ou documentos AIMA em Lisboa?',
      officeCheckDesc:
        'Visite o nosso balcão na Rua Arco da Graça N35 para revisão de processos, renovações e reservas de viagem.',
      officeCheckWa: 'Marcar Verificação →',
      officeCheckHub: 'Abrir Central de Imigração',
      calTitle: 'Calendário Nepalês e Conversor de Datas',
      calDesc: 'Explore datas nepalesas, festivais e feriados importantes em qualquer lugar.',
      calCta: 'Abrir Calendário',
      studioKicker: 'ESTÚDIO CRIATIVO · LISBOA',
      studioTitle: 'Estúdio Criativo',
      studioDesc:
        'Serviço independente do balcão de viagens — fotografia comercial, vídeo promocional, identidade visual e websites para negócios em Lisboa.',
      studioTabAll: 'Todos',
      studioTabPhoto: 'Fotografia',
      studioTabVideo: 'Vídeo',
      studioTabDesign: 'Design e Web',
      studioCard1Tag: 'Fotografia',
      studioCard1Title: 'Retratos, Produtos e Eventos',
      studioCard1Desc:
        'Sessões comerciais, menus de restaurantes e retratos profissionais com edição natural.',
      studioCard2Tag: 'Vídeo',
      studioCard2Title: 'Reels Promocionais e Marca',
      studioCard2Desc:
        'Vídeos verticais, clips de lançamento e filmes curtos preparados para redes sociais e web.',
      studioCard3Tag: 'Design e Web',
      studioCard3Title: 'Logótipos, Cartões e Websites',
      studioCard3Desc:
        'Identidade visual completa, materiais impressos e websites multilingues rápidos.',
      studioDirectorLabel: 'Diretor Criativo:',
      studioBriefCta: 'Pedir Orçamento de Estúdio',
      studioPortfolioCta: 'Ver Portfólio Completo →',
      studioFormService: 'SERVIÇO CRIATIVO',
      studioFormName: 'O SEU NOME',
      studioFormPhone: 'TELEFONE / WHATSAPP',
      studioFormNotes: 'DETALHES DO PROJETO',
      studioFormHint: 'Pedido enviado diretamente para o WhatsApp do Estúdio (+351 920 050 017).',
      studioSendWa: 'Enviar por WhatsApp →',
      shopKicker: 'VISITE A NOSSA LOJA EM LISBOA',
      shopTitle: 'Visite a Nossa Loja no Centro de Lisboa',
      shopDesc:
        'Atendimento presencial em Português, Inglês, Nepalês e Hindi para envios, bilhetes, vistos e estúdio.',
      shopAddressLabel: 'MORADA DA LOJA',
      shopHoursLabel: 'HORÁRIO DIÁRIO',
      shopHoursValue: 'Segunda – Domingo: 10:00 – 20:00',
      shopTravelWaLabel: 'BALCÃO DE VIAGENS, ENVIOS E VISTOS',
      shopStudioWaLabel: 'ESTÚDIO CRIATIVO (ASHISH KHATRI KC)',
      shopEmailLabel: 'EMAIL',
      shopChatBtn: 'Falar no WhatsApp →',
      shopDirectionsBtn: 'Ver Direções ↗',
      footerSummary:
        'Transferências internacionais, bilhetes de avião, apoio documental e produção criativa em Lisboa desde 2015.',
      footerColTools: 'SERVIÇOS E FERRAMENTAS',
      footerColCompany: 'EMPRESA E ESTÚDIO',
      footerLegal:
        'Taxas indicativas e notas AIMA têm carácter informativo. Valores finais e comissões são confirmados antes de cada operação.',
      floatingWa: 'Taxas / Voos',
      dynIndicative: 'Taxas indicativas · Atualizado',
      dynLive: 'Taxas ativas · Atualizado',
      dynCopyOk: 'Resumo copiado com sucesso.',
      dynErrRoute: 'Indique a origem e o destino do voo.',
      dynErrDepart: 'Selecione a data de partida.',
      dynErrReturn: 'Escolha uma data de regresso igual ou posterior à partida.',
      dynErrContact: 'Indique o seu nome completo e WhatsApp ou telefone.',
      dynErrStudio: 'Indique o seu nome e WhatsApp ou telefone.',
      dynWaOpened: 'Pedido preparado para WhatsApp — pode também enviar por email ou copiar abaixo.',
      dynCopiedFlight: 'Detalhes do voo copiados.',
      dynOfficialSource: 'Fonte oficial:',
      dynEmptyNews: 'Sem artigos nesta categoria — veja todas as notícias na Central de Imigração.',
      dynChildAge: 'Idade criança {n}',
      dynInfant: 'Menos de 2 anos (Bebé)',
      dynYrs: '{y} anos',
      dynVisaYes: 'Sim — Incluir itinerário para visto e verificação',
      dynVisaNo: 'Sem apoio de visto'
    },
    ne: {
      navTransfer: 'पैसा पठाउने',
      navFlights: 'फ्लाइट र भिसा',
      navNews: 'अध्यागमन समाचार',
      navStudio: 'क्रिएटिभ स्टुडियो',
      navShop: 'हाम्रो पसल',
      navCta: 'भाउ बुझ्नुहोस्',
      linkRates: 'आजको दर',
      linkImmigration: 'AIMA सहायता',
      linkCalendar: 'नेपाली पात्रो',
      linkPortfolio: 'स्टुडियो काम',
      linkTeam: 'हाम्रो टिम',
      linkContact: 'सम्पर्क',
      linkAllServices: 'सबै सेवाहरू',
      linkAbout: 'हाम्रो बारेमा',
      heroEyebrow: 'Rua Arco da Graça N35, 1150-049 लिस्बन · सन् २०१५ देखि विश्वसनीय सेवा',
      heroTitleMain: 'छिटो अन्तर्राष्ट्रिय रेमिट्यान्स र विश्वव्यापी फ्लाइट,',
      heroTitleAccent: 'लिस्बनकै भरपर्दो स्थानीय सहयोगसहित।',
      heroLead:
        'स्पष्ट शुल्कमा युरोपबाट पैसा पठाउनुहोस्, भिसा कागजात सहयोगसहित फ्लाइट टिकट काट्नुहोस्, पोर्चुगलको AIMA अपडेट पढ्नुहोस् वा हाम्रो क्रिएटिभ स्टुडियोसँग काम गर्नुहोस्।',
      heroHours: 'हरेक दिन खुला १०:०० – २०:००',
      path1Title: 'पैसा पठाउनुहोस्',
      path1Desc: 'NPR, INR, BDT, USD र BRL को आजको दर र शुल्क हेरेर WhatsApp मा दर सुरक्षित गर्नुहोस्।',
      path1Cta: 'दर हिसाब गर्नुहोस् →',
      path2Title: 'फ्लाइट र भिसा',
      path2Desc: 'संसारभरका उडान, परिवार टिकट र भिसा कागजात सहयोगका लागि सोध्नुहोस्।',
      path2Cta: 'टिकट सोधपुछ →',
      path3Title: 'अध्यागमन समाचार',
      path3Desc: 'AIMA अपोइन्टमेन्ट, कार्ड नवीकरण र यात्रा नियमबारे ताजा जानकारी।',
      path3Cta: 'समाचार पढ्नुहोस् →',
      path4Title: 'क्रिएटिभ स्टुडियो',
      path4Desc: 'लिस्बनमा व्यावसायिक फोटोग्राफी, भिडियो, लोगो डिजाइन र वेबसाइट सेवा।',
      path4Cta: 'स्टुडियो हेर्नुहोस् →',
      transferKicker: 'रेमिट्यान्स क्याल्कुलेटर',
      transferTitle: 'लुकेको शुल्क बिना लिस्बनबाट स्पष्ट पैसा पठाउने सेवा',
      transferDesc:
        'काउन्टरमा आउनु वा WhatsApp मा दर तय गर्नु अघि नै आजको विनिमय दर, सेवा शुल्क र प्राप्त हुने रकम प्रस्ट हेर्नुहोस्।',
      tStep1Title: 'रकम र शुल्क पहिले नै हेर्नुहोस्',
      tStep1Desc: 'नेपाल, भारत, बंगलादेश, अमेरिका, ब्राजिल, पाकिस्तान र बेलायतको दर तुलना गर्नुहोस्।',
      tStep2Title: 'WhatsApp बाट दर सुरक्षित गर्नुहोस्',
      tStep2Desc: 'एक क्लिकमै रकम र देशको विवरण पठाएर आजको दर पक्का गर्नुहोस्।',
      tStep3Title: 'मान्य परिचयपत्रसहित काउन्टरबाट पठाउनुहोस्',
      tStep3Desc: 'Rua Arco da Graça N35 बाट बैंक खाता, वालेट वा नगद भुक्तानी सुरक्षित पठाउनुहोस्।',
      viewAllRatesLink: 'सबै देशको विनिमय दर तालिका →',
      calcHeading: 'रेमिट्यान्स हिसाब',
      calcSendLabel: 'पठाउने रकम (EUR)',
      calcCurrencyLabel: 'प्राप्त हुने मुद्रा',
      calcRowSend: 'पठाउने रकम',
      calcRowFee: 'सेवा शुल्क',
      calcRowTotal: 'जम्मा तिर्नुपर्ने',
      calcRowRate: 'विनिमय दर',
      calcRowPayout: 'प्राप्त हुने अनुमानित रकम',
      lockRateWa: 'WhatsApp मा यो दर पक्का गर्नुहोस् →',
      lockRateCopy: 'हिसाब कपी गर्नुहोस्',
      calcDisclaimer:
        'यो काउन्टरको अनुमानित हिसाब हो। अन्तिम दर र परिचयपत्र विवरण कारोबार अघि पुष्टि गरिनेछ।',
      trustPartnersLabel: 'नियमन गरिएका अन्तर्राष्ट्रिय साझेदारहरू',
      trustAddressLabel: 'लिस्बन पसल ठेगाना',
      trustAddressSub: 'मध्य लिस्बन · मार्टिम मोनिज र रोसियो नजिक',
      trustHoursLabel: 'दैनिक खुल्ने समय',
      trustHoursValue: 'सोमबार – आइतबार: १०:०० – २०:००',
      trustHoursSub: 'साताको सातै दिन काउन्टर र WhatsApp खुला',
      flightsKicker: 'चरणबद्ध फ्लाइट र भिसा फारम',
      flightsTitle: 'विश्वव्यापी फ्लाइट र भिसा सहायता बुक गर्नुहोस्',
      flightsDesc:
        'सजिलो ३ चरण पूरा गरी एयरलाइन भाडा, ब्यागेज नियम र भिसा कागजात सहयोग पाउनुहोस्।',
      step1Tab: '१. रुट',
      step2Tab: '२. मिति र भिसा',
      step3Tab: '३. पक्का गर्नुहोस्',
      modeRound: 'दोहोरो (Round-Trip)',
      modeOneWay: 'एकतर्फी (One-Way)',
      modeMulti: 'मल्टी-सिटी',
      labelFrom: 'प्रस्थान सहर वा एयरपोर्ट',
      labelTo: 'गन्तव्य सहर वा एयरपोर्ट',
      popularRoutes: 'प्रमुख रुटहरू:',
      wizardStep1Hint: 'अहिले पासपोर्ट विवरण चाहिँदैन — पहिले यात्रा रुट छान्नुहोस्।',
      nextDatesVisa: 'अर्को: मिति र भिसा →',
      labelDepart: 'प्रस्थान मिति',
      labelReturn: 'फिर्ती मिति',
      labelAdults: 'वयस्क (१२+ वर्ष)',
      labelKids: 'बालबालिका / शिशु (<१२)',
      kidsAgesTitle: 'यात्राको मितिमा प्रत्येक बच्चाको उमेर',
      kidsAgesSub: 'शिशु (<२ वर्ष) र बालबालिका (२–११ वर्ष) छुट हिसाबका लागि आवश्यक।',
      visaCheckTitle: 'भिसा कागजात सहयोग चाहिन्छ?',
      visaCheckDesc: 'प्रमाणित फ्लाइट इटिनररी, ट्रान्जिट नियम जाँच र ट्राभल इन्स्योरेन्स सहयोग थप्नुहोस्।',
      backRoute: '← रुट सच्याउनुहोस्',
      nextConfirm: 'अर्को: विवरण पक्का →',
      labelName: 'पूरा नाम',
      labelPhone: 'WHATSAPP / फोन नम्बर',
      labelNotes: 'ब्यागेज / लचिलो मिति / नोट',
      backDates: '← मिति सच्याउनुहोस्',
      sendFlightWa: 'WhatsApp मा पठाउनुहोस् →',
      sendFlightEmail: 'इमेल पठाउनुहोस्',
      copyFlightBtn: 'विवरण कपी गर्नुहोस्',
      newsKicker: 'पोर्चुगल अध्यागमन समाचार',
      newsTitle: 'AIMA, कार्ड नवीकरण र यात्रा नियम अपडेट',
      newsDesc: 'प्रकाशित मिति र आधिकारिक स्रोत लिङ्कसहित सरल जानकारी।',
      catAll: 'सबै समाचार',
      catAima: 'AIMA अपडेट',
      catPermits: 'आवास अनुमति',
      catTravel: 'यात्रा नियम',
      officeCheckTitle: 'लिस्बन कार्यालयमा प्रत्यक्ष भिसा वा AIMA कागजात जाँच चाहिन्छ?',
      officeCheckDesc:
        'फाइल मिलाउन, कार्ड नवीकरण सूची र टिकट बुकिङका लागि Rua Arco da Graça N35 मा भेट्नुहोस्।',
      officeCheckWa: 'काउन्टर समय बुक गर्नुहोस् →',
      officeCheckHub: 'सबै अध्यागमन समाचार हेर्नुहोस्',
      calTitle: 'नेपाली पात्रो र मिति रूपान्तरण',
      calDesc: 'जहाँ भए पनि नेपाली मिति, चाडपर्व र महत्त्वपूर्ण तिथिहरू हेर्नुहोस्।',
      calCta: 'पात्रो हेर्नुहोस्',
      studioKicker: 'क्रिएटिभ शाखा · लिस्बन स्टुडियो',
      studioTitle: 'क्रिएटिभ स्टुडियो',
      studioDesc:
        'ट्राभल र रेमिट्यान्स सेवाभन्दा छुट्टै सञ्चालित — व्यावसायिक फोटोग्राफी, प्रोमो भिडियो, ग्राफिक डिजाइन र वेबसाइट निर्माण।',
      studioTabAll: 'सबै काम',
      studioTabPhoto: 'फोटोग्राफी',
      studioTabVideo: 'भिडियोग्राफी',
      studioTabDesign: 'डिजाइन र वेब',
      studioCard1Tag: 'फोटोग्राफी',
      studioCard1Title: 'पोर्ट्रेट, उत्पादन र इभेन्ट फोटो',
      studioCard1Desc: 'व्यवसाय, रेस्टुरेन्ट र पारिवारिक कार्यक्रमका लागि सफा र प्राकृतिक फोटो एडिटिङ।',
      studioCard2Tag: 'भिडियोग्राफी',
      studioCard2Title: 'प्रोमो रिल्स र ब्रान्ड भिडियो',
      studioCard2Desc: 'सोसल मिडिया र व्यवसाय प्रवर्द्धनका लागि आकर्षक रिल्स तथा ब्रान्ड भिडियो।',
      studioCard3Tag: 'डिजाइन र वेब',
      studioCard3Title: 'लोगो, भिजिटिङ कार्ड र वेबसाइट',
      studioCard3Desc: 'आकर्षक ब्रान्ड पहिचान, प्रिन्ट डिजाइन र मोबाइलमैत्री व्यावसायिक वेबसाइट।',
      studioDirectorLabel: 'क्रिएटिभ निर्देशक:',
      studioBriefCta: 'स्टुडियो काम बुक गर्नुहोस्',
      studioPortfolioCta: 'पूरा पोर्टफोलियो हेर्नुहोस् →',
      studioFormService: 'आवश्यक सेवा',
      studioFormName: 'तपाईंको नाम',
      studioFormPhone: 'फोन / WHATSAPP',
      studioFormNotes: 'परियोजनाको विवरण',
      studioFormHint: 'यो विवरण सिधै स्टुडियो WhatsApp (+351 920 050 017) मा जानेछ।',
      studioSendWa: 'WhatsApp मा पठाउनुहोस् →',
      shopKicker: 'हाम्रो लिस्बन पसल',
      shopTitle: 'मध्य लिस्बनस्थित हाम्रो कार्यालय आउनुहोस्',
      shopDesc: 'पैसा पठाउन, टिकट काट्न, कागजात बुझ्न वा स्टुडियो कामका लागि सिधै भेट्नुहोस्।',
      shopAddressLabel: 'पसलको ठेगाना',
      shopHoursLabel: 'दैनिक खुल्ने समय',
      shopHoursValue: 'सोमबार – आइतबार: १०:०० – २०:००',
      shopTravelWaLabel: 'ट्राभल, रेमिट्यान्स र भिसा डेस्क',
      shopStudioWaLabel: 'क्रिएटिभ स्टुडियो (आशिष खत्री केसी)',
      shopEmailLabel: 'इमेल',
      shopChatBtn: 'WhatsApp मा कुरा गर्नुहोस् →',
      shopDirectionsBtn: 'गुगल म्याप हेर्नुहोस् ↗',
      footerSummary:
        'सन् २०१५ देखि लिस्बनमा अन्तर्राष्ट्रिय पैसा पठाउने, विश्वव्यापी फ्लाइट टिकट, भिसा मार्गदर्शन र क्रिएटिभ सेवा।',
      footerColTools: 'सेवा र उपकरण',
      footerColCompany: 'कम्पनी र स्टुडियो',
      footerLegal:
        'देखाइएका दर र अध्यागमन नोट जानकारीका लागि मात्र हुन्। अन्तिम दर, शुल्क र टिकट मूल्य पुष्टि पछि तय हुन्छ।',
      floatingWa: 'दर / फ्लाइट सोध्नुहोस्',
      dynIndicative: 'अनुमानित दैनिक दर · अद्यावधिक',
      dynLive: 'लाइभ काउन्टर दर · अद्यावधिक',
      dynCopyOk: 'हिसाब कपी गरियो।',
      dynErrRoute: 'कृपया प्रस्थान र गन्तव्य सहर दुवै भर्नुहोस्।',
      dynErrDepart: 'कृपया प्रस्थान मिति छान्नुहोस्।',
      dynErrReturn: 'कृपया प्रस्थान मिति वा त्यसपछिको फिर्ती मिति छान्नुहोस्।',
      dynErrContact: 'कृपया आफ्नो नाम र WhatsApp वा फोन नम्बर भर्नुहोस्।',
      dynErrStudio: 'कृपया आफ्नो नाम र फोन नम्बर भर्नुहोस्।',
      dynWaOpened: 'WhatsApp विवरण तयार छ — आवश्यक परे तलबाट इमेल वा कपी गर्नुहोस्।',
      dynCopiedFlight: 'फ्लाइट विवरण कपी गरियो।',
      dynOfficialSource: 'आधिकारिक स्रोत:',
      dynEmptyNews: 'यस श्रेणीमा समाचार छैन — कृपया सबै समाचार वा अध्यागमन पेज हेर्नुहोस्।',
      dynChildAge: 'बच्चा {n} को उमेर',
      dynInfant: '२ वर्ष मुनि (शिशु)',
      dynYrs: '{y} वर्ष',
      dynVisaYes: 'हो — भिसा इटिनररी र कागजात जाँच थप्नुहोस्',
      dynVisaNo: 'भिसा सहयोग नचाहिने'
    },
    hi: {
      navTransfer: 'मनी ट्रांसफर',
      navFlights: 'फ्लाइट और वीज़ा',
      navNews: 'इमिग्रेशन न्यूज़',
      navStudio: 'क्रिएटिव स्टूडियो',
      navShop: 'हमारा ऑफिस',
      navCta: 'कोटेशन लें',
      linkRates: 'लाइव रेट्स',
      linkImmigration: 'AIMA डेस्क',
      linkCalendar: 'नेपाली कैलेंडर',
      linkPortfolio: 'स्टूडियो पोर्टफोलियो',
      linkTeam: 'हमारी टीम',
      linkContact: 'संपर्क',
      linkAllServices: 'सभी सेवाएं',
      linkAbout: 'हमारे बारे में',
      heroEyebrow: 'Rua Arco da Graça N35, 1150-049 लिस्बन · 2015 से विश्वसनीय',
      heroTitleMain: 'तेज़ अंतरराष्ट्रीय मनी ट्रांसफर और ग्लोबल फ्लाइट्स,',
      heroTitleAccent: 'सेंट्रल लिस्बन में भरोसेमंद स्थानीय सहयोग के साथ।',
      heroLead:
        'बिना किसी छुपे शुल्क के EUR घर भेजें, वीज़ा दस्तावेज़ सहायता के साथ फ्लाइट बुक करें, पुर्तगाल इमिग्रेशन अपडेट पढ़ें या हमारे क्रिएटिव स्टूडियो से जुड़ें।',
      heroHours: 'प्रतिदिन खुला 10:00 – 20:00',
      path1Title: 'पैसे भेजें',
      path1Desc: 'NPR, INR, BDT, USD और BRL के लाइव पेआउट देखें और WhatsApp पर रेट लॉक करें।',
      path1Cta: 'पेआउट देखें →',
      path2Title: 'फ्लाइट और वीज़ा',
      path2Desc: 'दुनिया भर की उड़ानें, परिवार टिकट और वीज़ा दस्तावेज़ सहायता पाएं।',
      path2Cta: 'ट्रिप कोट बनाएं →',
      path3Title: 'इमिग्रेशन अपडेट',
      path3Desc: 'AIMA अपॉइंटमेंट, रेजिडेंस रिन्यूअल और ट्रैवल नियमों की ताज़ा जानकारी।',
      path3Cta: 'न्यूज़ पढ़ें →',
      path4Title: 'क्रिएटिव स्टूडियो',
      path4Desc: 'लिस्बन में कमर्शियल फोटोग्राफी, रील्स, ग्राफिक डिज़ाइन और वेबसाइट सेवा।',
      path4Cta: 'स्टूडियो देखें →',
      transferKicker: 'मनी ट्रांसफर कैलकुलेटर',
      transferTitle: 'लिस्बन से बिना किसी छुपे शुल्क के पारदर्शी मनी ट्रांसफर',
      transferDesc:
        'काउंटर पर आने या WhatsApp पर रेट लॉक करने से पहले ही सटीक एक्सचेंज रेट, फीस और पेआउट राशि जानें।',
      tStep1Title: 'पूरा पेआउट और शुल्क पहले देखें',
      tStep1Desc: 'नेपाल, भारत, बांग्लादेश, अमेरिका, ब्राज़ील, पाकिस्तान और यूके के रेट तुलना करें।',
      tStep2Title: 'WhatsApp पर अपना रेट लॉक करें',
      tStep2Desc: 'ऑफिस आने से पहले एक क्लिक में अपनी राशि और करेंसी हमारे डेस्क को भेजें।',
      tStep3Title: 'वैध ID के साथ काउंटर पर पूरा करें',
      tStep3Desc: 'Rua Arco da Graça N35 से बैंक जमा, वॉलेट या कैश पिकअप सुरक्षित भेजें।',
      viewAllRatesLink: 'सभी देशों की रेट तालिका देखें →',
      calcHeading: 'ट्रांसफर एस्टिमेटर',
      calcSendLabel: 'आप भेजते हैं (EUR)',
      calcCurrencyLabel: 'प्राप्त होने वाली मुद्रा',
      calcRowSend: 'भेजी गई राशि',
      calcRowFee: 'पारदर्शी शुल्क',
      calcRowTotal: 'कुल भुगतान',
      calcRowRate: 'एक्सचेंज रेट',
      calcRowPayout: 'अनुमानित पेआउट',
      lockRateWa: 'WhatsApp पर यह रेट लॉक करें →',
      lockRateCopy: 'कोटेशन कॉपी करें',
      calcDisclaimer:
        'यह अनुमानित काउंटर राशि है। अंतिम रेट और ID जांच लेनदेन से पहले पुष्टि की जाएगी।',
      trustPartnersLabel: 'नियमित अंतरराष्ट्रीय ट्रांसफर पार्टनर',
      trustAddressLabel: 'लिस्बन स्टोर पता',
      trustAddressSub: 'सेंट्रल लिस्बन · मार्टिम मोनिज़ और रोसियो के पास',
      trustHoursLabel: 'दैनिक खुलने का समय',
      trustHoursValue: 'सोम – रवि: 10:00 – 20:00',
      trustHoursSub: 'सप्ताह के सातों दिन काउंटर और WhatsApp खुला',
      flightsKicker: 'स्टेप-बाय-स्टेप फ्लाइट और वीज़ा बिल्डर',
      flightsTitle: 'वर्ल्डवाइड फ्लाइट्स और वीज़ा सहायता बुक करें',
      flightsDesc:
        'तीन आसान चरणों में सही एयरलाइन किराया, बैगेज नियम और वैकल्पिक वीज़ा दस्तावेज़ सहायता प्राप्त करें।',
      step1Tab: '1. रूट',
      step2Tab: '2. तारीख और वीज़ा',
      step3Tab: '3. कन्फर्म',
      modeRound: 'राउंड-ट्रिप',
      modeOneWay: 'वन-वे',
      modeMulti: 'मल्टी-सिटी',
      labelFrom: 'प्रस्थान शहर या एयरपोर्ट',
      labelTo: 'गंतव्य शहर या एयरपोर्ट',
      popularRoutes: 'प्रमुख रूट्स:',
      wizardStep1Hint: 'अभी पासपोर्ट विवरण की आवश्यकता नहीं — बस रूट चुनें।',
      nextDatesVisa: 'अगला: तारीख और वीज़ा →',
      labelDepart: 'प्रस्थान तारीख',
      labelReturn: 'वापसी तारीख',
      labelAdults: 'वयस्क (12+ वर्ष)',
      labelKids: 'बच्चे / शिशु (<12)',
      kidsAgesTitle: 'यात्रा की तारीख पर प्रत्येक बच्चे की उम्र',
      kidsAgesSub: 'शिशु (<2 वर्ष) और बच्चे (2–11 वर्ष) के एयरलाइन किराए के लिए आवश्यक।',
      visaCheckTitle: 'क्या आपको वीज़ा दस्तावेज़ सहायता चाहिए?',
      visaCheckDesc: 'सत्यापित फ्लाइट आइटिनररी, ट्रांजिट नियम जांच और ट्रैवल इंश्योरेंस सहायता जोड़ें।',
      backRoute: '← रूट पर वापस',
      nextConfirm: 'अगला: कन्फर्म करें →',
      labelName: 'पूरा नाम',
      labelPhone: 'WHATSAPP / फ़ोन नंबर',
      labelNotes: 'बैगेज / लचीली तारीख / नोट्स',
      backDates: '← तारीख संपादित करें',
      sendFlightWa: 'WhatsApp पर कोट भेजें →',
      sendFlightEmail: 'ईमेल से भेजें',
      copyFlightBtn: 'विवरण कॉपी करें',
      newsKicker: 'पुर्तगाल इमिग्रेशन न्यूज़',
      newsTitle: 'AIMA, रेजिडेंस परमिट और यात्रा नियमों के अपडेट',
      newsDesc: 'प्रकाशन तिथि और आधिकारिक स्रोत लिंक के साथ स्पष्ट जानकारी।',
      catAll: 'सभी अपडेट',
      catAima: 'AIMA अपडेट',
      catPermits: 'रेजिडेंस परमिट',
      catTravel: 'यात्रा नियम',
      officeCheckTitle: 'क्या लिस्बन ऑफिस में वीज़ा या AIMA दस्तावेज़ जांच करवानी है?',
      officeCheckDesc:
        'फ़ाइल तैयारी, रिन्यूअल चेकलिस्ट और बुकिंग सहायता के लिए Rua Arco da Graça N35 आएं।',
      officeCheckWa: 'चेक बुक करें →',
      officeCheckHub: 'पूरा इमिग्रेशन डेस्क खोलें',
      calTitle: 'नेपाली कैलेंडर और डेट कन्वर्टर',
      calDesc: 'कहीं भी रहें, नेपाली तिथियां, त्योहार और प्रमुख उत्सव देखें।',
      calCta: 'कैलेंडर खोलें',
      studioKicker: 'क्रिएटिव शाखा · लिस्बन स्टूडियो',
      studioTitle: 'क्रिएटिव स्टूडियो',
      studioDesc:
        'ट्रैवल और रेमिटेंस डेस्क से अलग — कमर्शियल फोटोग्राफी, ब्रांड वीडियोग्राफी, ग्राफिक डिज़ाइन और बिज़नेस वेबसाइट्स।',
      studioTabAll: 'सभी कार्य',
      studioTabPhoto: 'फोटोग्राफी',
      studioTabVideo: 'वीडियोग्राफी',
      studioTabDesign: 'डिज़ाइन और वेब',
      studioCard1Tag: 'फोटोग्राफी',
      studioCard1Title: 'पोर्ट्रेट, प्रोडक्ट और इवेंट शूट',
      studioCard1Desc: 'बिज़नेस, रेस्टोरेंट और पारिवारिक अवसरों के लिए साफ और नेचुरल कलर एडिटिंग।',
      studioCard2Tag: 'वीडियोग्राफी',
      studioCard2Title: 'प्रोमो रील्स और ब्रांड वीडियो',
      studioCard2Desc: 'सोशल मीडिया और वेबसाइट के लिए आकर्षक वर्टिकल रील्स और ब्रांड स्टोरी वीडियो।',
      studioCard3Tag: 'डिज़ाइन और वेब',
      studioCard3Title: 'लोगो, विज़िटिंग कार्ड और वेबसाइट',
      studioCard3Desc: 'कस्टम ब्रांड आइडेंटिटी, प्रिंट डिज़ाइन और तेज़ मल्टी-लैंग्वेज वेबसाइट्स।',
      studioDirectorLabel: 'क्रिएटिव डायरेक्टर:',
      studioBriefCta: 'स्टूडियो प्रोजेक्ट बुक करें',
      studioPortfolioCta: 'पूरा पोर्टफोलियो देखें →',
      studioFormService: 'क्रिएटिव सेवा',
      studioFormName: 'आपका नाम',
      studioFormPhone: 'फ़ोन / WHATSAPP',
      studioFormNotes: 'प्रोजेक्ट विवरण',
      studioFormHint: 'यह विवरण सीधे स्टूडियो WhatsApp (+351 920 050 017) पर जाएगा।',
      studioSendWa: 'WhatsApp पर भेजें →',
      shopKicker: 'हमारा लिस्बन ऑफिस',
      shopTitle: 'सेंट्रल लिस्बन में हमारी दुकान पर आएं',
      shopDesc: 'पैसे भेजने, टिकट, वीज़ा जांच या स्टूडियो प्रोजेक्ट के लिए सीधे ऑफिस आएं।',
      shopAddressLabel: 'दुकान का पता',
      shopHoursLabel: 'दैनिक खुलने का समय',
      shopHoursValue: 'सोमवार – रविवार: 10:00 – 20:00',
      shopTravelWaLabel: 'ट्रैवल, मनी ट्रांसफर और वीज़ा डेस्क',
      shopStudioWaLabel: 'क्रिएटिव स्टूडियो (आशीष खत्री केसी)',
      shopEmailLabel: 'ईमेल',
      shopChatBtn: 'WhatsApp पर चैट करें →',
      shopDirectionsBtn: 'रास्ता देखें ↗',
      footerSummary:
        '2015 से लिस्बन में अंतरराष्ट्रीय मनी ट्रांसफर, वर्ल्डवाइड फ्लाइट बुकिंग, वीज़ा मार्गदर्शन और क्रिएटिव प्रोडक्शन।',
      footerColTools: 'सेवाएं और टूल्स',
      footerColCompany: 'कंपनी और स्टूडियो',
      footerLegal:
        'दिखाए गए रेट और इमिग्रेशन नोट जानकारी के लिए हैं। अंतिम दर, शुल्क और किराया पुष्टि के समय तय होंगे।',
      floatingWa: 'रेट्स / फ्लाइट पूछें',
      dynIndicative: 'अनुमानित दैनिक दर · अपडेटेड',
      dynLive: 'लाइव काउंटर दर · अपडेटेड',
      dynCopyOk: 'कोटेशन कॉपी हो गया।',
      dynErrRoute: 'कृपया प्रस्थान और गंतव्य शहर दोनों भरें।',
      dynErrDepart: 'कृपया प्रस्थान तारीख चुनें।',
      dynErrReturn: 'कृपया प्रस्थान तारीख या उसके बाद की वापसी तारीख चुनें।',
      dynErrContact: 'कृपया अपना पूरा नाम और WhatsApp या फ़ोन नंबर भरें।',
      dynErrStudio: 'कृपया अपना नाम और फ़ोन नंबर भरें।',
      dynWaOpened: 'WhatsApp विवरण तैयार है — चाहें तो नीचे से ईमेल या कॉपी करें।',
      dynCopiedFlight: 'फ्लाइट विवरण कॉपी हो गया।',
      dynOfficialSource: 'आधिकारिक स्रोत:',
      dynEmptyNews: 'इस श्रेणी में अभी कोई खबर नहीं — सभी अपडेट देखें।',
      dynChildAge: 'बच्चा {n} की उम्र',
      dynInfant: '2 वर्ष से कम (शिशु)',
      dynYrs: '{y} वर्ष',
      dynVisaYes: 'हाँ — वीज़ा आइटिनररी और दस्तावेज़ जांच शामिल करें',
      dynVisaNo: 'वीज़ा सहायता की आवश्यकता नहीं'
    }
  };

  const state = {
    lang: 'en',
    rates: { ...BASELINE_RATES },
    ratesAreLive: false,
    ratesTimestamp: '',
    newsItems: [...DEFAULT_NEWS],
    activeNewsCat: 'all',
    wizardStep: 1,
    tripMode: 'Round-Trip',
    studioFilter: 'all'
  };

  const $ = (id) => document.getElementById(id);

  const t = (key) => {
    const pack = I18N[state.lang] || I18N.en;
    return pack[key] || I18N.en[key] || '';
  };

  const safeExternalUrl = (raw) => {
    try {
      const parsed = new URL(String(raw || ''));
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch (_err) {
      /* ignore invalid url */
    }
    return 'https://aima.gov.pt/en';
  };

  const withTimeout = (promise, ms = 7000) =>
    Promise.race([
      promise,
      new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Request timed out')), ms);
      })
    ]);

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_err) {
      /* fallback below */
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  };

  // 1. Language Switcher
  const initLanguage = () => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    let saved = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch (_e) {
      saved = null;
    }
    const chosen = [urlLang, saved, 'en'].find((code) => code && I18N[code]) || 'en';
    applyLanguage(chosen, false);

    const select = $('siteLangSelect');
    if (select) {
      select.value = chosen;
      select.addEventListener('change', () => {
        const next = I18N[select.value] ? select.value : 'en';
        applyLanguage(next, true);
      });
    }
  };

  const applyLanguage = (lang, persist) => {
    state.lang = I18N[lang] ? lang : 'en';
    document.documentElement.lang = state.lang;
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, state.lang);
      } catch (_e) {
        /* ignore storage restrictions */
      }
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (translated) {
        el.textContent = translated;
      }
    });

    const floatingWa = $('floatingWaBtn');
    if (floatingWa) {
      const waMessages = {
        en: "Hello Smart Travel, please share today's daily exchange rates or flight deals.",
        pt: 'Olá Smart Travel, gostaria de saber as taxas de câmbio de hoje ou ofertas de voos.',
        ne: 'नमस्ते Smart Travel, आजको विनिमय दर र फ्लाइट भाडाबारे जानकारी दिनुहोस्।',
        hi: 'नमस्ते Smart Travel, कृपया आज के एक्सचेंज रेट और फ्लाइट डील्स बताएं।'
      };
      floatingWa.href = `https://wa.me/${TRAVEL_WA}?text=${encodeURIComponent(waMessages[state.lang] || waMessages.en)}`;
    }

    updateEstimator();
    renderKidsAges(false);
    updateWizardSummary();
    renderNewsCards();
    updateRatesTimestampLabel();
  };

  // 2. Mobile Drawer Navigation
  const initMobileMenu = () => {
    const btn = $('mobileMenuBtn');
    const drawer = $('mobileDrawer');
    if (!btn || !drawer) return;

    const setOpen = (open) => {
      drawer.hidden = !open;
      drawer.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (!drawer.hidden && !drawer.contains(e.target) && !btn.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
      }
    });
  };

  // 3. Money Transfer Estimator
  const getFeeForAmount = (amount, currencyEntry) => {
    if (!Number.isFinite(amount) || amount <= 0) return 0;
    const baseFee = Number(currencyEntry?.fee);
    if (Number.isFinite(baseFee) && baseFee > 0) {
      return baseFee;
    }
    if (amount >= 1000) return 6.0;
    return 4.5;
  };

  const updateRatesTimestampLabel = () => {
    const el = $('estimatorUpdated');
    if (!el) return;
    const prefix = state.ratesAreLive ? t('dynLive') : t('dynIndicative');
    const stamp = state.ratesTimestamp || new Date().toLocaleDateString();
    el.textContent = `${prefix}: ${stamp}`;
  };

  const buildRateQuoteText = (amount, fee, totalPay, rateValue, payout, currency) =>
    [
      'Smart Travel & Money Transfer — Rate Quote',
      `Send Amount: €${amount.toFixed(2)}`,
      `Transfer Fee: €${fee.toFixed(2)}`,
      `Total to Pay: €${totalPay.toFixed(2)}`,
      `Exchange Rate: 1 EUR = ${rateValue.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${currency}`,
      `Estimated Payout: ${payout.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}`,
      'Office: Rua Arco da Graça N35, Lisbon'
    ].join('\n');

  const updateEstimator = () => {
    const amountInput = $('transferAmountInput');
    const currencySelect = $('transferCurrencySelect');
    const sendEl = $('calcSendRow');
    const feeEl = $('calcFeeRow');
    const totalEl = $('calcTotalRow');
    const rateEl = $('calcRateRow');
    const payoutEl = $('calcPayoutValue');
    const waBtn = $('lockRateWaBtn');
    if (!amountInput || !currencySelect || !sendEl || !feeEl || !totalEl || !rateEl || !payoutEl) {
      return;
    }

    const rawAmount = Number(amountInput.value);
    const amount = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : 0;
    const currency = currencySelect.value || 'NPR';
    const entry = state.rates[currency] || BASELINE_RATES[currency] || BASELINE_RATES.NPR;
    const rateVal = Number(entry.rate);
    const feeVal = getFeeForAmount(amount, entry);
    const totalToPay = amount > 0 ? amount + feeVal : 0;
    const payout = amount * rateVal;

    sendEl.textContent = `€${amount.toFixed(2)}`;
    feeEl.textContent = `€${feeVal.toFixed(2)}`;
    totalEl.textContent = `€${totalToPay.toFixed(2)}`;
    rateEl.textContent = `1 EUR = ${rateVal.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${currency}`;
    payoutEl.textContent = `${payout.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}`;

    const quoteSummary = buildRateQuoteText(amount, feeVal, totalToPay, rateVal, payout, currency);
    if (waBtn) {
      waBtn.href = `https://wa.me/${TRAVEL_WA}?text=${encodeURIComponent(
        `Hello Smart Travel, I want to lock this transfer quote:\n${quoteSummary}`
      )}`;
    }
    waBtn?.setAttribute('data-quote-text', quoteSummary);
  };

  const initEstimator = async () => {
    const amountInput = $('transferAmountInput');
    const currencySelect = $('transferCurrencySelect');
    const presetButtons = [...document.querySelectorAll('.preset-chip[data-eur-preset]')];
    const copyBtn = $('lockRateCopyBtn');
    const statusBox = $('lockRateStatus');

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!amountInput) return;
        amountInput.value = btn.dataset.eurPreset || '250';
        presetButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateEstimator();
      });
    });

    amountInput?.addEventListener('input', () => {
      const val = Number(amountInput.value);
      presetButtons.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.eurPreset) === val));
      updateEstimator();
    });

    currencySelect?.addEventListener('change', updateEstimator);

    copyBtn?.addEventListener('click', async () => {
      const quoteText = $('lockRateWaBtn')?.getAttribute('data-quote-text') || '';
      if (!quoteText || !statusBox) return;
      const ok = await copyText(quoteText);
      if (ok) {
        statusBox.textContent = t('dynCopyOk');
        statusBox.hidden = false;
        setTimeout(() => {
          statusBox.hidden = true;
        }, 3500);
      }
    });

    updateEstimator();
    updateRatesTimestampLabel();

    const cfg = window.SMART_TRAVEL_SUPABASE;
    if (!window.supabase || !cfg || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) {
      return;
    }

    try {
      const db = window.supabase.createClient(cfg.url, cfg.publishableKey);
      const { data, error } = await withTimeout(
        db
          .from('exchange_rates')
          .select('payout_currency,exchange_rate,fee,updated_at,valid_until')
          .eq('is_published', true)
          .gt('valid_until', new Date().toISOString()),
        7000
      );

      if (!error && Array.isArray(data) && data.length) {
        data.forEach((row) => {
          const code = String(row.payout_currency || '').toUpperCase();
          if (!code || !Number.isFinite(Number(row.exchange_rate))) return;
          const prev = state.rates[code] || { fee: 4.5, label: code };
          state.rates[code] = {
            rate: Number(row.exchange_rate),
            fee: row.fee != null && Number(row.fee) >= 0 ? Number(row.fee) : prev.fee,
            label: code
          };
        });

        const latest = data
          .map((r) => new Date(r.updated_at))
          .filter((d) => !Number.isNaN(d.getTime()))
          .sort((a, b) => b - a)[0];

        state.ratesAreLive = true;
        state.ratesTimestamp = latest ? latest.toLocaleDateString() : new Date().toLocaleDateString();
        updateRatesTimestampLabel();
        updateEstimator();
      }
    } catch (_err) {
      /* keep indicative baseline rates seamlessly */
    }
  };

  // 4. Step-by-Step Flight & Visa Inquiry Builder
  const goToWizardStep = (stepNum) => {
    state.wizardStep = stepNum;
    document.querySelectorAll('.wizard-step-btn[data-wizard-step]').forEach((btn) => {
      const num = Number(btn.dataset.wizardStep);
      btn.classList.toggle('is-active', num === stepNum);
      btn.classList.toggle('is-complete', num < stepNum);
    });
    document.querySelectorAll('.wizard-panel[data-step-panel]').forEach((panel) => {
      panel.hidden = Number(panel.dataset.stepPanel) !== stepNum;
    });
    if (stepNum === 3) {
      updateWizardSummary();
    }
  };

  const renderKidsAges = (preserve = true) => {
    const kidsInput = $('flightKids');
    const box = $('kidsAgesBox');
    const grid = $('flightKidsAgesGrid');
    if (!kidsInput || !box || !grid) return;

    const count = Math.max(0, Math.min(8, Number(kidsInput.value) || 0));
    if (count === 0) {
      box.hidden = true;
      grid.innerHTML = '';
      return;
    }

    const previousValues = preserve
      ? [...grid.querySelectorAll('select')].map((sel) => sel.value)
      : [];

    box.hidden = false;
    grid.innerHTML = '';

    for (let i = 1; i <= count; i += 1) {
      const field = document.createElement('div');
      field.className = 'field';
      const label = document.createElement('label');
      label.setAttribute('for', `flightKidAge${i}`);
      label.textContent = t('dynChildAge').replace('{n}', String(i));

      const select = document.createElement('select');
      select.id = `flightKidAge${i}`;
      const infantOpt = document.createElement('option');
      infantOpt.value = 'Under 2 yrs (Infant)';
      infantOpt.textContent = t('dynInfant');
      select.appendChild(infantOpt);

      for (let age = 2; age <= 11; age += 1) {
        const opt = document.createElement('option');
        opt.value = `${age} yrs`;
        opt.textContent = t('dynYrs').replace('{y}', String(age));
        select.appendChild(opt);
      }

      if (previousValues[i - 1]) {
        select.value = previousValues[i - 1];
      }
      select.addEventListener('change', updateWizardSummary);
      field.append(label, select);
      grid.appendChild(field);
    }
  };

  const collectWizardSummary = () => {
    const mode = $('flightTripMode')?.value || state.tripMode || 'Round-Trip';
    const from = ($('flightFrom')?.value || '').trim() || '—';
    const to = ($('flightTo')?.value || '').trim() || '—';
    const depart = $('flightDepartDate')?.value || '—';
    const ret = mode === 'One-Way' ? 'N/A (One-Way)' : $('flightReturnDate')?.value || 'Flexible';
    const adults = Number($('flightAdults')?.value) || 1;
    const kids = Number($('flightKids')?.value) || 0;
    const kidsAges = [...document.querySelectorAll('#flightKidsAgesGrid select')].map((s) => s.value);
    const visaHelp = Boolean($('flightVisaSupport')?.checked);
    const name = ($('flightName')?.value || '').trim() || 'Pending';
    const phone = ($('flightPhone')?.value || '').trim() || 'Pending';
    const notes = ($('flightNotes')?.value || '').trim() || 'None';

    const lines = [
      'Smart Travel — Flight & Visa Inquiry',
      `Trip Type: ${mode}`,
      `Route: ${from} → ${to}`,
      `Departure: ${depart}`,
      `Return: ${ret}`,
      `Passengers: ${adults} Adult(s), ${kids} Child/Infant(s)`
    ];
    if (kidsAges.length) {
      lines.push(`Children Ages: ${kidsAges.join(', ')}`);
    }
    lines.push(`Visa Documentation Support: ${visaHelp ? t('dynVisaYes') : t('dynVisaNo')}`);
    lines.push(`Name: ${name}`);
    lines.push(`Phone / WhatsApp: ${phone}`);
    lines.push(`Notes: ${notes}`);
    return lines.join('\n');
  };

  const updateWizardSummary = () => {
    const summaryEl = $('flightLiveSummary');
    const emailBtn = $('flightEmailBtn');
    const text = collectWizardSummary();
    if (summaryEl) {
      summaryEl.textContent = text;
    }
    if (emailBtn) {
      const from = ($('flightFrom')?.value || '').trim();
      const to = ($('flightTo')?.value || '').trim();
      const subject = `Flight & Visa Inquiry: ${from || 'Lisbon'} to ${to || 'Destination'}`;
      emailBtn.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    }
  };

  const initFlightWizard = () => {
    const tripModeInput = $('flightTripMode');
    const modeButtons = [...document.querySelectorAll('.trip-mode-btn[data-trip-mode]')];
    const stepButtons = [...document.querySelectorAll('.wizard-step-btn[data-wizard-step]')];
    const returnWrap = $('flightReturnWrap');
    const returnInput = $('flightReturnDate');
    const departInput = $('flightDepartDate');

    const todayStr = new Date().toISOString().slice(0, 10);
    if (departInput) departInput.min = todayStr;
    if (returnInput) returnInput.min = todayStr;

    departInput?.addEventListener('change', () => {
      if (returnInput && departInput.value) {
        returnInput.min = departInput.value;
        if (returnInput.value && returnInput.value < departInput.value) {
          returnInput.value = departInput.value;
        }
      }
      updateWizardSummary();
    });

    const setTripMode = (mode) => {
      state.tripMode = mode;
      if (tripModeInput) tripModeInput.value = mode;
      modeButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.tripMode === mode));
      const isOneWay = mode === 'One-Way';
      if (returnWrap) {
        returnWrap.style.opacity = isOneWay ? '0.45' : '1';
      }
      if (returnInput) {
        returnInput.disabled = isOneWay;
        if (isOneWay) returnInput.value = '';
      }
      updateWizardSummary();
    };

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => setTripMode(btn.dataset.tripMode || 'Round-Trip'));
    });

    $('swapRouteBtn')?.addEventListener('click', () => {
      const from = $('flightFrom');
      const to = $('flightTo');
      if (!from || !to) return;
      const tmp = from.value;
      from.value = to.value;
      to.value = tmp;
      updateWizardSummary();
    });

    document.querySelectorAll('.route-preset-btn[data-from][data-to]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if ($('flightFrom')) $('flightFrom').value = btn.dataset.from || '';
        if ($('flightTo')) $('flightTo').value = btn.dataset.to || '';
        const err1 = $('wizardStep1Error');
        if (err1) err1.hidden = true;
        updateWizardSummary();
      });
    });

    const validateStep1 = () => {
      const from = ($('flightFrom')?.value || '').trim();
      const to = ($('flightTo')?.value || '').trim();
      const err = $('wizardStep1Error');
      if (!from || !to) {
        if (err) {
          err.textContent = t('dynErrRoute');
          err.hidden = false;
        }
        return false;
      }
      if (err) err.hidden = true;
      return true;
    };

    const validateStep2 = () => {
      const depart = $('flightDepartDate')?.value || '';
      const ret = $('flightReturnDate')?.value || '';
      const mode = $('flightTripMode')?.value || state.tripMode;
      const err = $('wizardStep2Error');
      if (!depart) {
        if (err) {
          err.textContent = t('dynErrDepart');
          err.hidden = false;
        }
        return false;
      }
      if (mode !== 'One-Way' && ret && ret < depart) {
        if (err) {
          err.textContent = t('dynErrReturn');
          err.hidden = false;
        }
        return false;
      }
      if (err) err.hidden = true;
      return true;
    };

    $('wizardNext1Btn')?.addEventListener('click', () => {
      if (validateStep1()) goToWizardStep(2);
    });
    $('wizardBack2Btn')?.addEventListener('click', () => goToWizardStep(1));
    $('wizardNext2Btn')?.addEventListener('click', () => {
      if (validateStep2()) goToWizardStep(3);
    });
    $('wizardBack3Btn')?.addEventListener('click', () => goToWizardStep(2));

    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.wizardStep);
        if (target === 1) {
          goToWizardStep(1);
        } else if (target === 2 && validateStep1()) {
          goToWizardStep(2);
        } else if (target === 3 && validateStep1() && validateStep2()) {
          goToWizardStep(3);
        }
      });
    });

    $('flightKids')?.addEventListener('input', () => {
      renderKidsAges(true);
      updateWizardSummary();
    });

    ['flightFrom', 'flightTo', 'flightReturnDate', 'flightAdults', 'flightVisaSupport', 'flightName', 'flightPhone', 'flightNotes'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('input', updateWizardSummary);
      el.addEventListener('change', updateWizardSummary);
    });

    $('flightSubmitWaBtn')?.addEventListener('click', () => {
      const name = ($('flightName')?.value || '').trim();
      const phone = ($('flightPhone')?.value || '').trim();
      const err3 = $('wizardStep3Error');
      const status = $('flightSubmitStatus');

      if (!name || !phone) {
        if (err3) {
          err3.textContent = t('dynErrContact');
          err3.hidden = false;
        }
        return;
      }
      if (err3) err3.hidden = true;

      const summary = collectWizardSummary();
      updateWizardSummary();
      const waHref = `https://wa.me/${TRAVEL_WA}?text=${encodeURIComponent(summary)}`;

      if (status) {
        status.innerHTML = '';
        const textNode = document.createTextNode(`${t('dynWaOpened')} `);
        const link = document.createElement('a');
        link.className = 'text-link';
        link.href = waHref;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'WhatsApp ↗';
        status.append(textNode, link);
        status.hidden = false;
      }

      const tempLink = document.createElement('a');
      tempLink.href = waHref;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      tempLink.click();
    });

    $('flightCopyBtn')?.addEventListener('click', async () => {
      const status = $('flightSubmitStatus');
      const ok = await copyText(collectWizardSummary());
      if (ok && status) {
        status.textContent = t('dynCopiedFlight');
        status.hidden = false;
      }
    });
  };

  // 5. Categorized Immigration News Feed
  const mapSupabaseCategory = (raw) => {
    const val = String(raw || '').toLowerCase();
    if (val.includes('aima') || val.includes('appointment')) return 'AIMA Updates';
    if (val.includes('visa') || val.includes('travel')) return 'Travel Rules';
    return 'Residence Permits';
  };

  const renderNewsCards = () => {
    const grid = $('homeNewsGrid');
    if (!grid) return;

    const filtered =
      state.activeNewsCat === 'all'
        ? state.newsItems
        : state.newsItems.filter((item) => item.category === state.activeNewsCat);

    const visible = filtered.slice(0, 3);
    grid.innerHTML = '';

    if (!visible.length) {
      const empty = document.createElement('div');
      empty.className = 'news-card';
      const p = document.createElement('p');
      p.textContent = t('dynEmptyNews');
      empty.appendChild(p);
      grid.appendChild(empty);
      return;
    }

    const catLabels = {
      'AIMA Updates': t('catAima'),
      'Residence Permits': t('catPermits'),
      'Travel Rules': t('catTravel')
    };

    visible.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'news-card';

      const top = document.createElement('div');
      const meta = document.createElement('div');
      meta.className = 'news-meta';

      const catSpan = document.createElement('span');
      catSpan.textContent = catLabels[item.category] || item.category;
      const dot = document.createElement('span');
      dot.textContent = '·';
      const dateSpan = document.createElement('span');
      dateSpan.className = 'news-meta-date';
      dateSpan.textContent = item.date;
      meta.append(catSpan, dot, dateSpan);

      const h3 = document.createElement('h3');
      h3.textContent = item.title[state.lang] || item.title.en || '';

      const p = document.createElement('p');
      p.textContent = item.summary[state.lang] || item.summary.en || '';

      top.append(meta, h3, p);

      const footer = document.createElement('div');
      footer.className = 'news-card-footer';
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = safeExternalUrl(item.sourceUrl);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `${t('dynOfficialSource')} ${item.sourceName || 'aima.gov.pt'} ↗`;
      footer.appendChild(link);

      card.append(top, footer);
      grid.appendChild(card);
    });
  };

  const initImmigrationFeed = async () => {
    document.querySelectorAll('.filter-tab-btn[data-news-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeNewsCat = btn.dataset.newsCat || 'all';
        document.querySelectorAll('.filter-tab-btn[data-news-cat]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderNewsCards();
      });
    });

    renderNewsCards();

    const cfg = window.SMART_TRAVEL_SUPABASE;
    if (!window.supabase || !cfg || cfg.url.startsWith('YOUR_') || cfg.publishableKey.startsWith('YOUR_')) {
      return;
    }

    try {
      const db = window.supabase.createClient(cfg.url, cfg.publishableKey);
      const { data, error } = await withTimeout(
        db
          .from('immigration_articles')
          .select('category,title,excerpt,source_name,source_url,published_at')
          .eq('is_published', true)
          .order('is_featured', { ascending: false })
          .order('published_at', { ascending: false })
          .limit(6),
        7000
      );

      if (!error && Array.isArray(data) && data.length) {
        const mapped = data.map((row) => ({
          category: mapSupabaseCategory(row.category),
          date: row.published_at ? new Date(row.published_at).toISOString().slice(0, 10) : '2026-12-01',
          sourceName: row.source_name || 'aima.gov.pt',
          sourceUrl: row.source_url || 'https://aima.gov.pt/en',
          title: {
            en: row.title?.en || '',
            pt: row.title?.pt || row.title?.en || '',
            ne: row.title?.ne || row.title?.en || '',
            hi: row.title?.hi || row.title?.en || ''
          },
          summary: {
            en: row.excerpt?.en || '',
            pt: row.excerpt?.pt || row.excerpt?.en || '',
            ne: row.excerpt?.ne || row.excerpt?.en || '',
            hi: row.excerpt?.hi || row.excerpt?.en || ''
          }
        }));

        // Keep at least one article per category by appending defaults if needed
        const seenCats = new Set(mapped.map((m) => m.category));
        DEFAULT_NEWS.forEach((fallbackItem) => {
          if (!seenCats.has(fallbackItem.category)) {
            mapped.push(fallbackItem);
          }
        });
        state.newsItems = mapped;
        renderNewsCards();
      }
    } catch (_err) {
      /* keep curated DEFAULT_NEWS fallback cleanly */
    }
  };

  // 6. Creative Studio Showcase Filter + Quick Project Brief
  const initCreativeStudio = () => {
    const tabBtns = [...document.querySelectorAll('.studio-tab-btn[data-studio-filter]')];
    const cards = [...document.querySelectorAll('.studio-card[data-studio-cat]')];

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.studioFilter || 'all';
        state.studioFilter = filter;
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        cards.forEach((card) => {
          card.hidden = filter !== 'all' && card.dataset.studioCat !== filter;
        });
      });
    });

    const toggleBtn = $('studioInquiryToggle');
    const panel = $('studioBriefPanel');
    if (toggleBtn && panel) {
      toggleBtn.addEventListener('click', () => {
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }

    $('studioSendWaBtn')?.addEventListener('click', () => {
      const name = ($('studioClientName')?.value || '').trim();
      const phone = ($('studioClientPhone')?.value || '').trim();
      const service = $('studioService')?.value || 'Photography';
      const notes = ($('studioBriefNotes')?.value || '').trim() || 'Not specified';
      const err = $('studioBriefError');
      const status = $('studioBriefStatus');

      if (!name || !phone) {
        if (err) {
          err.textContent = t('dynErrStudio');
          err.hidden = false;
        }
        return;
      }
      if (err) err.hidden = true;

      const msg = [
        'Smart Creative Studio — Project Inquiry',
        `Service: ${service}`,
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Details: ${notes}`
      ].join('\n');

      const waHref = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(msg)}`;
      if (status) {
        status.innerHTML = '';
        status.append(document.createTextNode(`${t('dynWaOpened')} `));
        const a = document.createElement('a');
        a.className = 'text-link';
        a.href = waHref;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'WhatsApp ↗';
        status.appendChild(a);
        status.hidden = false;
      }

      const tempLink = document.createElement('a');
      tempLink.href = waHref;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      tempLink.click();
    });
  };

  initMobileMenu();
  initFlightWizard();
  initCreativeStudio();
  initLanguage();
  initEstimator();
  initImmigrationFeed();
})();
