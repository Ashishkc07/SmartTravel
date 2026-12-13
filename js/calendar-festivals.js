/* Smart Travel & Money Transfer: Verified Trilingual Nepali Festival & Holiday Classifier */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SMART_TRAVEL_FESTIVALS = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SOURCE_MOA_URL = 'https://moha.gov.np/';
  const SOURCE_S4_URL = 'https://github.com/S4NKALP/nepali-calendar-api';
  const SOURCE_NTB_URL = 'https://ntb.gov.np/';

  const CATEGORY_META = {
    public_holiday: {
      en: 'Public Holiday',
      ne: 'सार्वजनिक बिदा',
      pt: 'Feriado Público'
    },
    regional_holiday: {
      en: 'Regional / Community Holiday',
      ne: 'प्रादेशिक / समुदाय बिदा',
      pt: 'Feriado Regional / Comunitário'
    },
    festival: {
      en: 'Major Festival',
      ne: 'प्रमुख चाडपर्व',
      pt: 'Festival Principal'
    },
    observance: {
      en: 'Cultural / Religious Observance',
      ne: 'सांस्कृतिक तथा धार्मिक पर्व',
      pt: 'Observância Cultural e Religiosa'
    },
    community_event: {
      en: 'Community Event',
      ne: 'समुदाय कार्यक्रम',
      pt: 'Evento Comunitário'
    }
  };

  const STATUS_META = {
    confirmed_holiday: {
      en: 'Confirmed Public Holiday',
      ne: 'प्रमाणित सार्वजनिक बिदा',
      pt: 'Feriado Público Confirmado'
    },
    confirmed_regional: {
      en: 'Confirmed Regional / Group Holiday',
      ne: 'प्रमाणित प्रादेशिक / समूहगत बिदा',
      pt: 'Feriado Regional / Grupo Confirmado'
    },
    observance: {
      en: 'Cultural / Religious Observance',
      ne: 'सांस्कृतिक तथा धार्मिक पर्व',
      pt: 'Observância Cultural e Religiosa'
    },
    provisional: {
      en: 'Provisional (Lunar Panchang Forecast)',
      ne: 'अनुमानित (पञ्चाङ्ग पूर्वानुमान)',
      pt: 'Provisório (Previsão Lunar)'
    },
    verified_community: {
      en: 'Verified Community Event',
      ne: 'प्रमाणित समुदाय कार्यक्रम',
      pt: 'Evento Comunitário Verificado'
    }
  };

  const CATALOG = {
    'nepali-new-year': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Nepali New Year (Baisakh 1)',
        ne: 'नेपाली नयाँ वर्ष (वैशाख १)',
        pt: 'Ano Novo Nepalês (Baisakh 1)'
      },
      descriptions: {
        en: 'First day of the Bikram Sambat solar calendar year, celebrated across Nepal with family gatherings, temple visits, and Biska Jatra in Bhaktapur.',
        ne: 'नेपाली बिक्रम संवत् पात्रोको पहिलो दिन, देशभर शुभकामना आदानप्रदान, मठमन्दिर दर्शन र भक्तपुरमा बिस्का जात्राका साथ मनाइन्छ।',
        pt: 'Primeiro dia do ano solar Bikram Sambat, celebrado em todo o Nepal com reuniões familiares, visitas a templos e o festival Biska Jatra em Bhaktapur.'
      }
    },
    'mothers-day': {
      category: 'observance',
      status: 'observance',
      sourceName: 'S4NKALP Calendar Dataset / Nepal Panchang',
      sourceUrl: SOURCE_S4_URL,
      titles: {
        en: "Mother's Day (Mata Tirtha Aunsi)",
        ne: 'मातातीर्थ औँसी (आमाको मुख हेर्ने दिन)',
        pt: 'Dia da Mãe (Mata Tirtha Aunsi)'
      },
      descriptions: {
        en: 'Nepali festival honouring mothers with gifts, sweets, and blessings on the new moon day of Baisakh.',
        ne: 'वैशाख कृष्ण औँसीका दिन आमाप्रति सम्मान व्यक्त गर्दै मिठाई, उपहार र आशीर्वाद लिने पारिवारिक पर्व।',
        pt: 'Celebração nepalesa que homenageia as mães com presentes, doces e bênçãos na lua nova do mês de Baisakh.'
      }
    },
    'buddha-jayanti': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Buddha Jayanti (Buddha Purnima)',
        ne: 'बुद्ध जयन्ती (स्वाँया पुन्हि)',
        pt: 'Buddha Jayanti (Nascimento de Buda)'
      },
      descriptions: {
        en: 'Commemorates the birth, enlightenment, and Mahaparinirvana of Siddhartha Gautama Buddha, marked with special prayers at Lumbini, Swayambhunath, and Boudhanath.',
        ne: 'भगवान् गौतम बुद्धको जन्म, बोधिज्ञान र महापरिनिर्वाणको स्मरणमा लुम्बिनी, स्वयम्भू र बौद्धनाथमा विशेष पूजा र दीप प्रज्वलन गरिन्छ।',
        pt: 'Comemora o nascimento, iluminação e Mahaparinirvana de Buda, com orações especiais em Lumbini, Swayambhunath e Boudhanath.'
      }
    },
    'labour-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'International Workers Day (May 1)',
        ne: 'अन्तर्राष्ट्रिय श्रमिक दिवस',
        pt: 'Dia Internacional do Trabalhador'
      },
      descriptions: {
        en: 'Public holiday in Nepal and Portugal recognizing workers rights and labour contributions.',
        ne: 'नेपाल र पोर्चुगल दुवै देशमा श्रमिकहरूको अधिकार र योगदानको सम्मानमा मनाइने सार्वजनिक बिदा।',
        pt: 'Feriado público no Nepal e em Portugal que reconhece os direitos e o contributo dos trabalhadores.'
      }
    },
    'republic-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Republic Day (Ganatantra Diwas)',
        ne: 'गणतन्त्र दिवस (जेठ १५)',
        pt: 'Dia da República (Ganatantra Diwas)'
      },
      descriptions: {
        en: 'National day marking the establishment of the Federal Democratic Republic of Nepal on Jestha 15.',
        ne: 'जेठ १५ गते नेपालमा संघीय लोकतान्त्रिक गणतन्त्र स्थापना भएको ऐतिहासिक दिनको सम्झनामा मनाइने राष्ट्रिय दिवस।',
        pt: 'Dia nacional que assinala a proclamação da República Democrática Federal do Nepal a 15 de Jestha.'
      }
    },
    'janai-purnima': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Janai Purnima (Rishi Tarpani & Raksha Bandhan)',
        ne: 'जनैपूर्णिमा, ऋषितर्पणी र रक्षाबन्धन',
        pt: 'Janai Purnima (Raksha Bandhan)'
      },
      descriptions: {
        en: 'Sacred full-moon festival where sacred threads (Janai) are renewed, protective wrist threads (Doro) are tied, and sprouted bean soup (Kwati) is shared.',
        ne: 'तागाधारीहरूले जनै फेर्ने, हातमा रक्षासूत्र (डोरो) बाँध्ने र नौ प्रकारका गेडागुडीको क्वाँटी खाने पवित्र पूर्णिमा पर्व।',
        pt: 'Festival sagrado da lua cheia em que se renova o cordão sagrado (Janai), se ata o fio protetor no pulso e se prepara a sopa tradicional Kwati.'
      }
    },
    'gai-jatra': {
      category: 'regional_holiday',
      status: 'confirmed_regional',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Gai Jatra (Festival of Cows)',
        ne: 'गाईजात्रा (सापारू)',
        pt: 'Gai Jatra (Festival das Vacas)'
      },
      descriptions: {
        en: 'Traditional Kathmandu Valley & Newar community procession honouring family members who passed away during the year, blending remembrance with gentle satire.',
        ne: 'वर्षभरि दिवंगत भएका आफन्तको सम्झनामा काठमाडौं उपत्यका तथा नेवार समुदायमा गाई र झाँकी परिक्रमा गरी मनाइने ऐतिहासिक पर्व।',
        pt: 'Procissão tradicional no Vale de Catmandu e na comunidade Newar em homenagem aos entes queridos falecidos no último ano.'
      }
    },
    'krishna-janmashtami': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Shree Krishna Janmashtami',
        ne: 'श्रीकृष्ण जन्माष्टमी',
        pt: 'Shree Krishna Janmashtami'
      },
      descriptions: {
        en: 'Celebrates the birth of Lord Krishna, observed with night-long vigils, hymns, and temple gatherings at Patan Krishna Mandir.',
        ne: 'भगवान् श्रीकृष्णको जन्मोत्सवको रूपमा पाटन कृष्ण मन्दिर लगायत देशभर भजनकीर्तन र पूजाआराधना गरी मनाइने पर्व।',
        pt: 'Celebra o nascimento do Senhor Krishna, marcado por vigílias noturnas, cânticos devocionais e peregrinações ao templo de Patan.'
      }
    },
    'fathers-day': {
      category: 'observance',
      status: 'observance',
      sourceName: 'S4NKALP Calendar Dataset / Nepal Panchang',
      sourceUrl: SOURCE_S4_URL,
      titles: {
        en: "Father's Day (Kushe Aunsi / Gokarna Aunsi)",
        ne: 'कुशे औँसी (बुबाको मुख हेर्ने दिन)',
        pt: 'Dia do Pai (Kushe Aunsi / Gokarna Aunsi)'
      },
      descriptions: {
        en: 'Day to honour fathers with sweets, gifts, and family meals on Bhadra new moon; also sacred for bringing Kusha grass into homes.',
        ne: 'भाद्र कृष्ण औँसीका दिन बुबाको सम्मान गरी मिठाई, उपहार र आदर अर्पण गरिने तथा घरमा पवित्र कुश भित्र्याइने दिन।',
        pt: 'Dia de homenagem aos pais com refeições em família, doces e presentes, coincidindo com a recolha tradicional da erva sagrada Kusha.'
      }
    },
    'teej': {
      category: 'regional_holiday',
      status: 'confirmed_regional',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Haritalika Teej',
        ne: 'हरितालिका तीज',
        pt: 'Haritalika Teej'
      },
      descriptions: {
        en: 'Vibrant festival celebrated by Nepali women with red attire, traditional folk songs, dancing, and fasting for family wellbeing and longevity.',
        ne: 'नेपाली महिलाहरूले रातो पहिरन, तीज गीत, नृत्य र व्रतका साथ परिवारको सुख, शान्ति र दीर्घायुको कामना गर्दै मनाउने प्रमुख पर्व।',
        pt: 'Festival vibrante celebrado pelas mulheres nepalesas com trajes vermelhos, cânticos tradicionais, dança e jejum pelo bem-estar da família.'
      }
    },
    'indra-jatra': {
      category: 'regional_holiday',
      status: 'confirmed_regional',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Indra Jatra (Yenya Punhi)',
        ne: 'इन्द्रजात्रा (यँया पुन्हिः)',
        pt: 'Indra Jatra (Yenya Punhi)'
      },
      descriptions: {
        en: 'Grand Kathmandu street festival featuring the Living Goddess Kumari chariot procession, Lakhey masked dances, and offerings to Lord Indra.',
        ne: 'काठमाडौंमा जीवित देवी कुमारीको रथयात्रा, लाखे नाच र इन्द्रध्वज उत्थानका साथ मनाइने प्रसिद्ध सांस्कृतिक उत्सव (काठमाडौं उपत्यका बिदा)।',
        pt: 'Grande festival cultural em Catmandu com a procissão de carruagem da Deusa Viva Kumari, danças Lakhey e oferendas a Indra.'
      }
    },
    'constitution-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Constitution Day (National Day)',
        ne: 'संविधान दिवस (राष्ट्रिय दिवस)',
        pt: 'Dia da Constituição (Dia Nacional)'
      },
      descriptions: {
        en: 'National public holiday commemorating the promulgation of the Constitution of Nepal on Ashwin 3, 2072 BS.',
        ne: 'वि.सं. २०७२ असोज ३ मा नेपालको संविधान जारी भएको ऐतिहासिक अवसरमा मनाइने राष्ट्रिय दिवस र सार्वजनिक बिदा।',
        pt: 'Feriado nacional que assinala a promulgação da Constituição do Nepal a 3 de Ashwin de 2072 BS.'
      }
    },
    'ghatasthapana': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Ghatasthapana (Start of Dashain)',
        ne: 'घटस्थापना (दशैँ आरम्भ)',
        pt: 'Ghatasthapana (Início do Dashain)'
      },
      descriptions: {
        en: 'Marks the first day of Bada Dashain, when sacred barley seeds (Jamara) are sown in sand inside prayer rooms.',
        ne: 'बडादशैँको पहिलो दिन, जसमा घरघरमा घटस्थापना गरी पवित्र जमरा राखिन्छ र नवरात्र पूजा आरम्भ हुन्छ।',
        pt: 'Primeiro dia do grande festival Bada Dashain, quando sementes de cevada sagrada (Jamara) são semeadas em casa.'
      }
    },
    'phulpati': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Phulpati (7th Day of Dashain)',
        ne: 'फूलपाती (सप्तमी)',
        pt: 'Phulpati (7.º Dia do Dashain)'
      },
      descriptions: {
        en: 'Sacred nine-plant offering brought from Gorkha to Hanuman Dhoka in Kathmandu, heralding the main days of Dashain.',
        ne: 'गोरखाबाट ल्याइएको नवपत्रिका (फूलपाती) भित्र्याउँदै दशैँको मुख्य उत्सव सुरु हुने दिन।',
        pt: 'Sétimo dia do Dashain marcado pela entrada cerimonial de nove plantas sagradas vindas de Gorkha.'
      }
    },
    'maha-ashtami': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Maha Ashtami (8th Day of Dashain)',
        ne: 'महाअष्टमी (कालरात्रि)',
        pt: 'Maha Ashtami (8.º Dia do Dashain)'
      },
      descriptions: {
        en: 'Eighth day of Dashain dedicated to Goddess Durga and Kalaratri worship with family feasts and temple prayers.',
        ne: 'दुर्गा भवानीको विशेष पूजा र कालरात्रि आराधनाका साथ मनाइने बडादशैँको आठौँ दिन।',
        pt: 'Oitavo dia do Dashain dedicado à Deusa Durga e às preces de Kalaratri.'
      }
    },
    'maha-navami': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Maha Navami (9th Day of Dashain)',
        ne: 'महानवमी',
        pt: 'Maha Navami (9.º Dia do Dashain)'
      },
      descriptions: {
        en: 'Ninth day of Dashain when Kathmandu’s historic Taleju Bhawani Temple opens to the public once a year.',
        ne: 'बडादशैँको नवौँ दिन, जब काठमाडौंको तलेजु भवानी मन्दिर वर्षमा एक पटक सर्वसाधारणका लागि खुला गरिन्छ।',
        pt: 'Nono dia do Dashain, único dia do ano em que o histórico Templo Taleju Bhawani em Catmandu abre ao público.'
      }
    },
    'vijaya-dashami': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Vijaya Dashami (Main Dashain Tika Day)',
        ne: 'विजया दशमी (दशैँको टीका)',
        pt: 'Vijaya Dashami (Dia Principal do Tika)'
      },
      descriptions: {
        en: 'Most auspicious day of Nepal’s biggest festival, when elders apply red Tika and golden Jamara on foreheads with blessings.',
        ne: 'नेपालको सबैभन्दा ठूलो चाड बडादशैँको मुख्य दिन—मान्यता र आशीर्वादका साथ मान्यजनको हातबाट रातो टीका र जमरा लगाइन्छ।',
        pt: 'Dia mais importante do maior festival do Nepal, em que os mais velhos colocam Tika vermelho e Jamara com bênçãos familiares.'
      }
    },
    'kaag-tihar': {
      category: 'festival',
      status: 'observance',
      sourceName: 'S4NKALP Calendar Dataset / NTB',
      sourceUrl: SOURCE_NTB_URL,
      titles: {
        en: 'Kaag Tihar (Day of Crows · Start of Tihar)',
        ne: 'काग तिहार (यमपञ्चक)',
        pt: 'Kaag Tihar (Dia dos Corvos · Início do Tihar)'
      },
      descriptions: {
        en: 'First main day of the five-day Tihar Festival of Lights, honouring crows as messengers and celebrating Dhanvantari Jayanti.',
        ne: 'पाँच दिने उज्यालो पर्व तिहार (यमपञ्चक) को पहिलो दिन, जसमा कागलाई पूजा गरी मीठो भोजन अर्पण गरिन्छ।',
        pt: 'Primeiro dia do festival de luzes Tihar (Yama Panchak), em homenagem aos corvos como mensageiros tradicionais.'
      }
    },
    'kukur-tihar': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Kukur Tihar (Day of Dogs)',
        ne: 'कुकुर तिहार (नरक चतुर्दशी)',
        pt: 'Kukur Tihar (Dia dos Cães)'
      },
      descriptions: {
        en: 'Beloved day of Tihar celebrating dogs for loyalty and guardianship with flower garlands, Tika, and treats.',
        ne: 'तिहारको दोस्रो दिन, जसमा कुकुरको इमानदारी र सुरक्षाभावको सम्मान गर्दै माला, टीका र मीठो खाना दिइन्छ।',
        pt: 'Dia especial do Tihar que celebra a lealdade dos cães com grinaldas de flores, Tika e alimentos.'
      }
    },
    'laxmi-puja': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Laxmi Puja & Gai Puja (Festival of Lights)',
        ne: 'लक्ष्मी पूजा तथा गाई पूजा',
        pt: 'Laxmi Puja e Gai Puja (Festival das Luzes)'
      },
      descriptions: {
        en: 'Brightest night of Tihar with oil lamps, marigold garlands, Rangoli mandalas, Bhailo songs, and prayers to Goddess Laxmi.',
        ne: 'दियो, बत्ती, रङ्गोली र भैलो गीतका साथ धनधान्यकी देवी लक्ष्मी र गाईको पूजा गरिने तिहारको उज्यालो रात।',
        pt: 'Noite mais luminosa do Tihar com lamparinas a óleo, mandalas Rangoli, cânticos Bhailo e preces à Deusa Laxmi.'
      }
    },
    'govardhan-puja': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Govardhan Puja & Mha Puja (Nepal Sambat New Year)',
        ne: 'गोवर्धन पूजा, गोरु पूजा र म्हः पूजा',
        pt: 'Govardhan Puja e Mha Puja (Ano Novo Nepal Sambat)'
      },
      descriptions: {
        en: 'Celebrates oxen, Govardhan Puja, Newar self-purification ritual (Mha Puja), and the Nepal Sambat New Year.',
        ne: 'गोरु र गोवर्धन पूजा, नेवार समुदायको आत्मपूजा (म्हः पूजा) तथा नेपाल संवत् नयाँ वर्ष मनाइने विशेष दिन।',
        pt: 'Celebra o Govardhan Puja, o ritual Newar Mha Puja de purificação pessoal e o Ano Novo lunar Nepal Sambat.'
      }
    },
    'bhai-tika': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Bhai Tika (Kija Puja · 5th Day of Tihar)',
        ne: 'भाइटीका (किजा पूजा)',
        pt: 'Bhai Tika (Kija Puja · Irmãos)'
      },
      descriptions: {
        en: 'Culmination of Tihar celebrating the bond between brothers and sisters with seven-colour Tika, garlands, and Sel Roti.',
        ne: 'तिहारको अन्तिम दिन, जसमा दिदीबहिनीले दाजुभाइलाई सप्तरङ्गी टीका, मखमली माला र सेलरोटीसहित दीर्घायुको शुभकामना दिन्छन्।',
        pt: 'Culminar do Tihar que celebra os laços entre irmãos e irmãs com Tika de sete cores, grinaldas e doces tradicionais.'
      }
    },
    'chhath': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Chhath Parva',
        ne: 'छठ पर्व',
        pt: 'Festival Chhath (Chhath Parva)'
      },
      descriptions: {
        en: 'Major festival especially across Nepal’s Terai and Kathmandu riverbanks, offering prayers to the setting and rising Sun.',
        ne: 'अस्ताउँदो र उदाउँदो सूर्य भगवान् र छठी माताको आराधना गर्दै तराई मधेश लगायत देशभर श्रद्धाका साथ मनाइने महापर्व।',
        pt: 'Importante festival dedicado ao Deus Sol e à Deusa Chhathi Maiya, celebrado nas margens dos rios com oferendas ao pôr e nascer do sol.'
      }
    },
    'yomari-punhi': {
      category: 'regional_holiday',
      status: 'confirmed_regional',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Yomari Punhi & Udhauli Parva',
        ne: 'यमरी पुन्हिः र उधौली पर्व',
        pt: 'Yomari Punhi e Udhauli Parva'
      },
      descriptions: {
        en: 'Post-harvest celebrations featuring steamed rice-flour Yomari dumplings in Newar homes and Kirat Sakela Udhauli dances.',
        ne: 'नयाँ अन्न भित्र्याइएको खुसियालीमा नेवार समुदायमा यमरी पकाएर र किरात समुदायमा साकेला उधौली नाचेर मनाइने पर्व।',
        pt: 'Celebração das colheitas com os tradicionais bolinhos doces Yomari na comunidade Newar e as danças Sakela Udhauli dos Kirat.'
      }
    },
    'christmas-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Christmas Day',
        ne: 'क्रिसमस डे',
        pt: 'Dia de Natal'
      },
      descriptions: {
        en: 'Observed as a public holiday in both Portugal and Nepal, celebrated with lights, church services, and family gatherings.',
        ne: 'नेपाल र पोर्चुगल दुवै देशमा सार्वजनिक बिदाका साथ हर्षोल्लासपूर्वक मनाइने क्रिसमस पर्व।',
        pt: 'Feriado público tanto em Portugal como no Nepal, celebrado com encontros familiares e festividades de Natal.'
      }
    },
    'tamu-lhosar': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Tamu Lhosar (Gurung New Year)',
        ne: 'तमु ल्होसार (गुरुङ नयाँ वर्ष)',
        pt: 'Tamu Lhosar (Ano Novo Gurung)'
      },
      descriptions: {
        en: 'New Year festival of Nepal’s Gurung (Tamu) community celebrated on Poush 15 with cultural dances, feasts, and community gatherings.',
        ne: 'पुस १५ मा गुरुङ (तमु) समुदायले नयाँ वर्ग (ल्यो) को स्वागत गर्दै परम्परागत पोसाक, नाचगान र शुभकामनाका साथ मनाउने पर्व।',
        pt: 'Ano Novo tradicional da comunidade Gurung (Tamu) do Nepal, celebrado a 15 de Poush com danças e música cultural.'
      }
    },
    'tola-lhosar': {
      category: 'observance',
      status: 'observance',
      sourceName: 'S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_S4_URL,
      titles: {
        en: 'Tola Lhosar',
        ne: 'तोल ल्होसार',
        pt: 'Tola Lhosar'
      },
      descriptions: {
        en: 'Traditional Himalayan lunar New Year celebrated in parts of western and northern Nepal including Humla and Mustang.',
        ne: 'हुम्ला, मुस्ताङ लगायत हिमाली क्षेत्रका समुदायले पुस शुक्ल प्रतिपदामा मनाउने परम्परागत तोल ल्होसार पर्व।',
        pt: 'Ano Novo lunar tradicional celebrado nas regiões montanhosas do oeste e norte do Nepal, como Humla e Mustang.'
      }
    },
    'prithvi-jayanti': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Prithvi Jayanti & National Unity Day',
        ne: 'पृथ्वी जयन्ती तथा राष्ट्रिय एकता दिवस',
        pt: 'Prithvi Jayanti (Dia da Unidade Nacional)'
      },
      descriptions: {
        en: 'Observed on Poush 27 in remembrance of King Prithvi Narayan Shah and the unification of modern Nepal.',
        ne: 'पुस २७ गते राष्ट्रनिर्माता पृथ्वीनारायण शाहको जन्मजयन्ती तथा राष्ट्रिय एकता दिवसका रूपमा मनाइने दिन।',
        pt: 'Comemorado a 27 de Poush em homenagem a Prithvi Narayan Shah e à unificação do Nepal.'
      }
    },
    'maghe-sankranti': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Maghe Sankranti (Maghi Parva)',
        ne: 'माघे संक्रान्ति (माघी पर्व)',
        pt: 'Maghe Sankranti (Festival Maghi)'
      },
      descriptions: {
        en: 'Marks the sun’s northward transition on Magh 1 and Tharu New Year (Maghi), shared with yams, ghee, chaku, and sesame sweets.',
        ne: 'माघ १ गते सूर्य उत्तरायण प्रवेश गर्ने दिन तथा थारु समुदायको मुख्य पर्व माघी—तरुल, घिउ, चाकु र तिलौरा खाएर मनाइन्छ।',
        pt: 'Marca a transição solar do mês de Magh e o Ano Novo Tharu (Maghi), celebrado em família com inhames, ghee, chaku e doces de sésamo.'
      }
    },
    'sonam-lhosar': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Sonam Lhosar (Tamang New Year)',
        ne: 'सोनाम ल्होसार (तामाङ ल्होछार)',
        pt: 'Sonam Lhosar (Ano Novo Tamang)'
      },
      descriptions: {
        en: 'Tamang community New Year celebrated on Magh Shukla Pratipada with Damphu drums, Selo dances, and khapse treats.',
        ne: 'माघ शुक्ल प्रतिपदामा तामाङ समुदायले डम्फु, तामाङ सेलो र पारिवारिक शुभकामना आदानप्रदानका साथ मनाउने नयाँ वर्ष।',
        pt: 'Ano Novo tradicional da comunidade Tamang, celebrado com tambores Damphu, danças Seelo e reuniões festivas.'
      }
    },
    'shree-panchami': {
      category: 'regional_holiday',
      status: 'confirmed_regional',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Shree Panchami (Basanta Panchami / Saraswati Puja)',
        ne: 'श्रीपञ्चमी (वसन्त पञ्चमी / सरस्वती पूजा)',
        pt: 'Shree Panchami (Dia da Deusa Saraswati)'
      },
      descriptions: {
        en: 'Spring festival honouring Goddess Saraswati—patroness of knowledge, music, and arts—and traditional day for children to begin learning.',
        ne: 'विद्या, बुद्धि र कलाकी देवी सरस्वतीको पूजा गर्ने तथा साना बालबालिकालाई अक्षरारम्भ गराउने वसन्त ऋतुको शुभ दिन (शैक्षिक संस्था बिदा)।',
        pt: 'Festival da primavera dedicado a Saraswati, deusa da sabedoria e das artes, dia tradicional em que as crianças iniciam a aprendizagem das letras.'
      }
    },
    'martyrs-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: "Martyrs' Day (Sahid Diwas)",
        ne: 'सहिद दिवस (माघ १६)',
        pt: 'Dia dos Mártires (Sahid Diwas)'
      },
      descriptions: {
        en: 'Honours Nepal’s national martyrs who sacrificed their lives for democracy, freedom, and human rights.',
        ne: 'प्रजातन्त्र र स्वतन्त्रताका लागि जीवन आहुति दिने अमर सहिदहरूको सम्मानमा माघ १६ मा मनाइने स्मृति दिवस।',
        pt: 'Dia em memória dos mártires nacionais que deram a vida pela liberdade e democracia no Nepal.'
      }
    },
    'democracy-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'National Democracy Day (Falgun 7)',
        ne: 'राष्ट्रिय प्रजातन्त्र दिवस (फागुन ७)',
        pt: 'Dia Nacional da Democracia (Falgun 7)'
      },
      descriptions: {
        en: 'Commemorates the historic dawn of democracy in Nepal in 2007 BS (1951 AD).',
        ne: 'वि.सं. २००७ फागुन ७ गते नेपालमा प्रजातन्त्र स्थापना भएको ऐतिहासिक दिनको स्मरणमा मनाइने राष्ट्रिय दिवस।',
        pt: 'Comemora a instauração histórica da democracia no Nepal em Falgun de 2007 BS (1951 AD).'
      }
    },
    'maha-shivaratri': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Maha Shivaratri',
        ne: 'महाशिवरात्रि',
        pt: 'Maha Shivaratri'
      },
      descriptions: {
        en: 'Sacred night dedicated to Lord Shiva, drawing hundreds of thousands of pilgrims to Pashupatinath Temple in Kathmandu.',
        ne: 'भगवान् शिवको आराधना गर्दै काठमाडौंको पशुपतिनाथ लगायत देशभरका शिवालयमा भक्तजनको घुइँचो लाग्ने पावन रात्रि पर्व।',
        pt: 'Noite sagrada dedicada ao Senhor Shiva, atraindo milhares de peregrinos ao Templo de Pashupatinath em Catmandu.'
      }
    },
    'gyalpo-lhosar': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Gyalpo Lhosar (Sherpa / Himalayan New Year)',
        ne: 'ग्याल्पो ल्होसार (हिमाली नयाँ वर्ष)',
        pt: 'Gyalpo Lhosar (Ano Novo Sherpa / Himalaio)'
      },
      descriptions: {
        en: 'New Year celebrated by Sherpa, Bhote, and Himalayan Buddhist communities with monasteries, prayers, and Guthuk soup.',
        ne: 'शेर्पा तथा हिमाली बौद्ध समुदायले गुम्बा दर्शन, पूजापाठ र पारिवारिक उत्सवका साथ मनाउने नयाँ वर्ष।',
        pt: 'Ano Novo das comunidades Sherpa e budistas dos Himalaias, celebrado com orações nos mosteiros e pratos festivos.'
      }
    },
    'womens-day': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: "International Women's Day (March 8)",
        ne: 'अन्तर्राष्ट्रिय महिला दिवस',
        pt: 'Dia Internacional da Mulher (8 de Março)'
      },
      descriptions: {
        en: 'Public holiday in Nepal celebrating women’s achievements, equality, and leadership worldwide.',
        ne: 'महिला समानता, अधिकार र सशक्तीकरणको सम्मानमा मार्च ८ मा मनाइने सार्वजनिक बिदा।',
        pt: 'Feriado público no Nepal em celebração dos direitos, igualdade e conquistas das mulheres.'
      }
    },
    'holi-hills': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Holi (Fagu Purnima · Kathmandu & Hill Districts)',
        ne: 'फागु पूर्णिमा / होली (पहाडी तथा हिमाली जिल्ला)',
        pt: 'Holi (Fagu Purnima · Catmandu e Colinas)'
      },
      descriptions: {
        en: 'Festival of Colours welcoming spring with vibrant powders, water play, and music across Kathmandu, Pokhara, and Nepal’s hill districts.',
        ne: 'वसन्त ऋतुको आगमनसँगै रङ्ग, अबिर र सद्भाव साटासाट गरी काठमाडौं, पोखरा तथा पहाडी–हिमाली ५६ जिल्लामा मनाइने रङ्गको पर्व।',
        pt: 'Festival das Cores celebrado em Catmandu, Pokhara e nas regiões montanhosas do Nepal com pós coloridos e música.'
      }
    },
    'holi-terai': {
      category: 'regional_holiday',
      status: 'confirmed_regional',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Holi in Terai Districts (Madhesh Holi)',
        ne: 'तराईमा होली (तराईका जिल्लाहरूमा बिदा)',
        pt: 'Holi na Região do Terai'
      },
      descriptions: {
        en: 'Festival of Colours celebrated the following day across Nepal’s southern Terai districts with community feasts and festivities.',
        ne: 'पहाडमा होलीको भोलिपल्ट तराई–मधेशका जिल्लाहरूमा रङ्ग र उमङ्गका साथ मनाइने होली पर्व।',
        pt: 'Segundo dia do Festival das Cores, celebrado oficialmente nos distritos do sul do Terai no Nepal.'
      }
    },
    'ram-navami': {
      category: 'public_holiday',
      status: 'confirmed_holiday',
      sourceName: 'Nepal Gazette / S4NKALP Calendar Dataset',
      sourceUrl: SOURCE_MOA_URL,
      titles: {
        en: 'Ram Navami (Birth of Lord Rama)',
        ne: 'राम नवमी (श्रीराम जयन्ती)',
        pt: 'Ram Navami (Nascimento de Rama)'
      },
      descriptions: {
        en: 'Celebrates the birth of Lord Rama on Chaitra Shukla Navami, marked with grand fairs at Janaki Mandir in Janakpurdham.',
        ne: 'चैत्र शुक्ल नवमीका दिन भगवान् श्रीरामको जन्मजयन्तीको अवसरमा जनकपुरधामको जानकी मन्दिर लगायत देशभर भव्य मेला र पूजा हुन्छ।',
        pt: 'Celebra o nascimento do Senhor Rama, com grandes peregrinações e festividades no Templo Janaki em Janakpurdham.'
      }
    }
  };

  // Ordered matching rules for S4NKALP raw festival strings
  const RULES = [
    { key: 'nepali-new-year', rx: /नववर्ष|नयाँ वर्ष/ },
    { key: 'mothers-day', rx: /मातातीर्थ|आमाको मुख/ },
    { key: 'buddha-jayanti', rx: /बुद्ध जयन्ती|गौतमबुद्ध/ },
    { key: 'labour-day', rx: /श्रमिक दिवस|मजदुर दिवस/ },
    { key: 'republic-day', rx: /गणतन्त्र दिवस/ },
    { key: 'janai-purnima', rx: /जनै|ऋषितर्पणी|रक्षाबन्धन/ },
    { key: 'gai-jatra', rx: /गाईजात्रा|सापारू/ },
    { key: 'krishna-janmashtami', rx: /कृष्णजन्माष्टमी|कृष्ण जन्माष्टमी/ },
    { key: 'fathers-day', rx: /कुशे औ|बाबुको मुख|बुबाको मुख|गोकर्ण औ/ },
    { key: 'teej', rx: /हरितालिका|तीज/ },
    { key: 'indra-jatra', rx: /इन्द्रजात्रा|ईन्द्रजात्रा|यँया पुन्हि|यैँया पुन्हि/ },
    { key: 'constitution-day', rx: /संविधान दिवस/ },
    { key: 'ghatasthapana', rx: /घटस्थापना/ },
    { key: 'phulpati', rx: /फूलपाती/ },
    { key: 'maha-ashtami', rx: /महाअष्टमी|महा अष्टमी|महाष्टमी/ },
    { key: 'maha-navami', rx: /महानवमी|महा नवमी|महानवमि/ },
    { key: 'vijaya-dashami', rx: /विजयादशमी|विजया दशमी|दशैको टिका|दर्शैको टीका|दशैंको टीका/ },
    { key: 'kaag-tihar', rx: /काग तिहार|कागतिहार/ },
    { key: 'kukur-tihar', rx: /कुकुर तिहार|नरक चतुर्दशी/ },
    { key: 'laxmi-puja', rx: /लक्ष्मीपूजा|लक्ष्मी पूजा|औंसी,\s*गाई पूजा/ },
    { key: 'govardhan-puja', rx: /गोवर्धन|गोवर्द्धन|गोरू पूजा|गोरु पूजा|स्वःन्ति पारू|म्हः पूजा/ },
    { key: 'bhai-tika', rx: /भाइटीका|भाइ टिका|किजा पूजा/ },
    { key: 'chhath', rx: /(^|[,\s])छठ\s*पर्व|(^|[,\s])छठपर्व/ },
    { key: 'yomari-punhi', rx: /यमरीपुन्ही|यमरी पुन्हि|उधौली/ },
    { key: 'christmas-day', rx: /क्रिसमस/ },
    { key: 'tola-lhosar', rx: /तोल ल्होसार/ },
    { key: 'tamu-lhosar', rx: /तमुल्होछार|तमु ल्होसार|तमु ल्होछार/ },
    { key: 'prithvi-jayanti', rx: /पृथ्वी जयन्ती|राष्ट्रिय एकता दिवस/ },
    { key: 'maghe-sankranti', rx: /माघे संक्रान्ति|माघी पर्व/ },
    { key: 'sonam-lhosar', rx: /सोनाम ल्होसार|तामाङ ल्होछार/ },
    { key: 'shree-panchami', rx: /श्रीपञ्चमी|श्रीपञ्यमी|वसन्तपञ्चमी|वसन्तपञ्यमी|सरस्वती पूजा/ },
    { key: 'martyrs-day', rx: /सहिद दिवस/ },
    { key: 'democracy-day', rx: /प्रजातन्त्र दिवस/ },
    { key: 'maha-shivaratri', rx: /महाशिवरात्रि|महाशिवरात्री|शिवरात्रि|शिवरात्री/ },
    { key: 'gyalpo-lhosar', rx: /ग्याल्पो ल्होसार/ },
    { key: 'womens-day', rx: /महिला दिवस/ },
    { key: 'holi-terai', rx: /तराइमा होली|तराईमा होली/ },
    { key: 'holi-hills', rx: /फागु पूर्णिमा|होलीपुन्ही|५६ जिल्लाहरूमा बिदा/ },
    { key: 'ram-navami', rx: /रामनवमी|राम नवमी/ }
  ];

  // Clean minor raw event text for days without a major catalog match
  function cleanRawEventText(rawNe) {
    return String(rawNe || '')
      .replace(/\s+/g, ' ')
      .replace(/^[,.\s]+|[,.\s]+$/g, '')
      .trim();
  }

  function matchCatalogKeys(rawNe, context) {
    const text = cleanRawEventText(rawNe);
    if (!text) return [];
    const matched = [];

    for (const rule of RULES) {
      if (rule.rx.test(text)) {
        matched.push(rule.key);
      }
    }

    // Context check: Kartik Aunsi during Tihar (e.g. 2082-07-04 'औंसी, दर्श श्राद्ध') between Kukur Tihar & Govardhan Puja
    if (
      !matched.includes('laxmi-puja') &&
      context &&
      context.month === 7 &&
      /औंसी|औँसी/.test(text) &&
      context.day >= 1 &&
      context.day <= 20 &&
      !/श्राद्ध|पित्रृ/.test(text)
    ) {
      matched.push('laxmi-puja');
    }

    return [...new Set(matched)];
  }

  function buildEventFromKey(key, rawNe, options) {
    const item = CATALOG[key];
    if (!item) return null;
    const isProvisional = Boolean(options && options.provisional);
    const hasGazetteFlag = Boolean(options && options.isNonSatHoliday);

    let category = item.category;
    let status = isProvisional ? 'provisional' : item.status;

    if (!isProvisional && hasGazetteFlag && status === 'observance') {
      status = 'confirmed_holiday';
      category = 'public_holiday';
    }

    return {
      key,
      category,
      status,
      titles: { ...item.titles },
      descriptions: { ...item.descriptions },
      rawNe: rawNe || item.titles.ne,
      sourceName: isProvisional ? 'Nepal Panchang Forecast / S4NKALP Dataset' : item.sourceName,
      sourceUrl: item.sourceUrl
    };
  }

  function classifyRawDay(rawNe, options) {
    const opts = options || {};
    const text = cleanRawEventText(rawNe);
    const isSat = Number(opts.weekday) === 7;
    const isNonSatHoliday = Boolean(opts.isHoliday) && !isSat;
    const keys = matchCatalogKeys(text, opts);
    const events = [];

    for (const key of keys) {
      const ev = buildEventFromKey(key, text, {
        provisional: opts.provisional,
        isNonSatHoliday
      });
      if (ev) events.push(ev);
    }

    // If the day has raw festival text or is a non-Saturday public holiday (e.g., Dashain Ekadashi/Dwadashi, Tihar Tritiya)
    if (events.length === 0 && (text || isNonSatHoliday)) {
      const fallbackNe = text || 'सार्वजनिक बिदा';
      const fallbackEn = text || 'National Holiday Observance';
      const fallbackPt = text || 'Observância de Feriado Nacional';
      const isLeaveDay = isNonSatHoliday || /\([^)]*बिदा[^)]*\)/.test(text);
      const isGroupLeave = /\([^)]*(मात्र|महिला|शिक्षण|समुदाय|जिल्ला)[^)]*बिदा[^)]*\)/.test(text);

      events.push({
        key: 'observance-' + (opts.bsIso || 'day'),
        category: isLeaveDay ? (isGroupLeave ? 'regional_holiday' : 'public_holiday') : 'observance',
        status: opts.provisional
          ? 'provisional'
          : isLeaveDay
            ? (isGroupLeave ? 'confirmed_regional' : 'confirmed_holiday')
            : 'observance',
        titles: {
          en: isNonSatHoliday && text ? `${text}` : fallbackEn,
          ne: fallbackNe,
          pt: isNonSatHoliday && text ? `${text}` : fallbackPt
        },
        descriptions: {
          en: isLeaveDay
            ? 'Official Nepali calendar public or regional holiday listed in the annual Nepal calendar.'
            : 'Traditional Nepali lunar tithi or cultural observance recorded in the Nepali calendar.',
          ne: isLeaveDay
            ? 'नेपाली वार्षिक पात्रोमा उल्लेखित आधिकारिक सार्वजनिक वा प्रादेशिक बिदा।'
            : 'नेपाली पात्रोमा उल्लेखित पारम्परिक तिथि, पर्व वा विशेष दिवस।',
          pt: isLeaveDay
            ? 'Feriado público ou regional registado no calendário anual do Nepal.'
            : 'Observância cultural ou data lunar tradicional registada no calendário nepalês.'
        },
        rawNe: text,
        sourceName: 'S4NKALP Nepali Calendar Dataset (MIT)',
        sourceUrl: SOURCE_S4_URL
      });
    }

    return events;
  }

  return {
    CATEGORY_META,
    STATUS_META,
    CATALOG,
    matchCatalogKeys,
    buildEventFromKey,
    classifyRawDay,
    cleanRawEventText
  };
});
