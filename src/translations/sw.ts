import { TranslationSchema } from './types';

export const sw: TranslationSchema = {
  languageMeta: {
    code: 'sw',
    label: 'SW',
    switchToLabel: 'English',
  },
  nav: {
    home: 'Nyumbani',
    about: 'Kuhusu Sisi',
    services: 'Huduma',
    products: 'Bidhaa',
    innovation: 'Ubunifu',
    learning: 'Mafunzo',
    contact: 'Mawasiliano',
    requestService: 'Omba Huduma',
    openMenu: 'Fungua menyu',
    closeMenu: 'Funga menyu',
    adminPreview: 'Mwonekano wa Usimamizi',
  },
  common: {
    brandPositioning: 'Mifumo • AI • Programu • Teknolojia',
    brandStatement: 'Teknolojia inayobadilisha mawazo kuwa suluhisho.',
    brandPhilosophy: 'Kabla ANZO haijawa kampuni, ilikuwa imani.',
    locationLabel: 'Dodoma, Tanzania',
    learnMore: 'Jifunze zaidi',
    requestThisService: 'Omba Huduma Hii',
    requestTraining: 'Omba Mafunzo',
    developMyIdea: 'Endeleza Wazo Langu',
    backToHome: 'Rudi Nyumbani',
    editablePlaceholderLabel: 'Sehemu Inayoweza Kuhaririwa',
  },
  home: {
    hero: {
      eyebrow: 'Dodoma, Tanzania · Mifumo • AI • Programu • Teknolojia',
      headline: 'Teknolojia inayobadilisha mawazo kuwa suluhisho.',
      subheadline:
        'ANZO TECHNOLOGIES inabuni na kujenga mifumo imara ya programu, suluhisho za Akili Bandia (AI), majukwaa ya ukusanyaji data za utafiti, na mafunzo ya vitendo ya teknolojia kwa taasisi na watu binafsi.',
      primaryCta: 'Omba Huduma',
      secondaryCta: 'Tazama Huduma',
      logoCaption: 'Utambulisho Rasmi wa Kampuni — ANZO TECHNOLOGIES',
      showcaseControls: {
        previous: 'Slaidi iliyotangulia',
        next: 'Slaidi inayofuata',
        pause: 'Simamisha onyesho',
        play: 'Endeleza onyesho',
      },
      showcaseSlides: [
        {
          id: 'identity',
          kicker: '',
          title: '',
          insight: '',
          alt: 'Nembo rasmi ya kampuni ya ANZO TECHNOLOGIES',
        },
        {
          id: 'tanzaniaEnv',
          kicker: 'Dodoma · Mazingira ya Teknolojia Tanzania',
          title: 'Teknolojia iliyojengwa Tanzania kwa taasisi zinazounda kesho.',
          insight:
            'Mabadiliko ya kweli ya kidijitali huanza programu zinapoelewa mazingira yetu—zikiziwezesha biashara, NGOs, na taasisi za Tanzania kufanya kazi kwa uwazi na kasi ya kimataifa.',
          alt: 'Mazingira ya kisasa ya biashara na teknolojia nchini Tanzania',
        },
        {
          id: 'tanzaniaTeam',
          kicker: 'Watu · Ushirikiano · Uhandisi',
          title: 'Nyuma ya kila mfumo imara kuna wabunifu wanaosikiliza kwanza.',
          insight:
            'Kabla ANZO haijawa kampuni, ilikuwa imani: wataalamu wa Tanzania wanapounganisha uhandisi makini na kusudi la pamoja, mawazo hugeuka suluhisho za kudumu.',
          alt: 'Wataalamu wa programu kutoka Tanzania wakishirikiana ofisini',
        },
        {
          id: 'techSystems',
          kicker: 'Mifumo · Usanifu wa Programu',
          title: 'Programu ni muundo usioonekana wa uaminifu katika shirika.',
          insight:
            'Kubadilisha kazi za mikono kuwa mifumo iliyopangwa kidijitali huleta usahihi, uwazi, na uwezo wa kukua bila kuongeza ugumu wa kiutendaji.',
          alt: 'Muundo wa kijiometri unaoonyesha mifumo ya kiteknolojia',
        },
        {
          id: 'aiBrain',
          kicker: 'Akili Bandia · Fikra ya Binadamu',
          title: 'AI hufanya kazi bora inaponoa uwezo wa kufikiri wa binadamu.',
          insight:
            'Akili katika programu inapaswa kuongeza uwezo wa binadamu wa kuchambua, kutafiti, na kuamua—ikibadilisha data kuwa maarifa yenye maono.',
          alt: 'Taswira ya kisayansi ya ubongo na nyaya za Akili Bandia',
        },
      ],
    },
    intro: {
      eyebrow: 'Utangulizi wa Kampuni',
      title: 'Uhandisi wa vitendo wenye kusudi thabiti.',
      body: 'Kutoka Dodoma, Tanzania, ANZO TECHNOLOGIES inashirikiana na biashara, taasisi, mashirika yasiyo ya kiserikali (NGOs), na wajasiriamali kubadilisha changamoto za kiutendaji na mawazo ya awali kuwa mifumo na bidhaa za kidijitali zinazotegemeka.',
      philosophyTitle: 'Falsafa Yetu',
      philosophyQuote: 'Kabla ANZO haijawa kampuni, ilikuwa imani.',
      philosophyNote:
        'Tunakaribia kila mfumo, bidhaa, na programu ya mafunzo kwa uwazi, uaminifu, na manufaa halisi ya muda mrefu.',
    },
    services: {
      eyebrow: 'Huduma Zetu Kuu',
      title: 'Huduma nane zilizolenga mahitaji ya teknolojia.',
      subtitle:
        'Kuanzia utengenezaji wa programu na ujumuishaji wa Akili Bandia hadi uautomatishaji wa biashara na mafunzo ya vitendo.',
      viewAllCta: 'Tazama Huduma Zote 8',
    },
    products: {
      eyebrow: 'Bidhaa za Kidijitali',
      title: 'Majukwaa yaliyojengwa na ANZO.',
      subtitle:
        'Bidhaa za programu za kidijitali zilizotengenezwa ndani ya ANZO TECHNOLOGIES kusaidia ukusanyaji wa data na usimamizi wa fedha.',
      viewAllCta: 'Tazama Bidhaa',
    },
    audience: {
      eyebrow: 'Tunaowahudumia',
      title: 'Kwa taasisi, biashara zinazokua, na wabunifu.',
      subtitle:
        'Kazi zetu zinaendana na ukubwa wa uendeshaji, mahitaji ya taarifa, na kiwango cha teknolojia cha kila mshirika.',
      groups: [
        {
          title: 'Biashara na Makampuni',
          description:
            'Tovuti za kibiashara, majukwaa ya biashara mtandaoni, mifumo ya uendeshaji otomatiki, na programu maalum za usimamizi.',
        },
        {
          title: 'Taasisi na Mashirika (NGOs)',
          description:
            'Ukusanyaji wa data kidijitali, mifumo ya taarifa za utafiti, utunzaji wa kumbukumbu kidijitali, na matumizi ya teknolojia kazini.',
        },
        {
          title: 'Wajasiriamali na Waanzilishi',
          description:
            'Ujenzi wa dhana za miradi, mipango ya kitaalamu ya bidhaa za kidijitali, na utengenezaji wa programu kutoka wazo hadi matumizi.',
        },
        {
          title: 'Watu Binafsi na Wanafunzi',
          description:
            'Mafunzo ya vitendo katika utengenezaji wa tovuti, programu, matumizi ya zana za AI, na ujuzi wa msingi wa kidijitali.',
        },
      ],
    },
    whyAnzo: {
      eyebrow: 'Kwa Nini Uchague ANZO',
      title: 'Utekelezaji makini kuanzia wazo hadi mfumo kamili.',
      subtitle:
        'Tunazingatia mawasiliano ya uwazi, usanifu safi wa programu, na suluhisho zinazolingana na mazingira halisi ya kazi.',
      pillars: [
        {
          title: 'Usanifu Unaolenga Tatizo',
          description:
            'Kila mfumo huanza kwa kuchambua mtiririko wako wa kazi, vikwazo vilivyopo, na malengo yanayopimika.',
        },
        {
          title: 'Uwezo wa Mwanzo Hadi Mwisho',
          description:
            'Ushauri, uhandisi wa programu, ujumuishaji wa AI, zana za data, na mafunzo ya timu chini ya paa moja Dodoma.',
        },
        {
          title: 'Viwango vya Ndani na Kimataifa',
          description:
            'Mifumo inayozingatia mazingira halisi ya Tanzania huku ikifuata mbinu bora za kisasa za kimataifa.',
        },
        {
          title: 'Uendelevu wa Muda Mrefu',
          description:
            'Mifumo safi, nyaraka zilizopangwa, na usaidizi wa moja kwa moja ili shirika lako liwe na udhibiti kamili.',
        },
      ],
    },
    innovationLearning: {
      eyebrow: 'Ubunifu na Mafunzo',
      title: 'Kusaidia mawazo mapya na kujenga uwezo wa kiteknolojia.',
      subtitle:
        'Zaidi ya miradi ya wateja, ANZO inasaidia kugeuza mawazo mapya ya teknolojia kuwa mipango halisi na kutoa mafunzo ya vitendo.',
      innovationTitle: 'Ukuzaji wa Mawazo ya Teknolojia',
      innovationBody:
        'Shirikiana na timu yetu kuboresha dhana ya mradi, kupanga muundo wa kiufundi, na kuongoza bidhaa mpya za kidijitali.',
      innovationCta: 'Tazama Ubunifu',
      learningTitle: 'Mafunzo ya Vitendo ya Teknolojia',
      learningBody:
        'Mafunzo ya moja kwa moja yanayohusu utengenezaji wa tovuti, programu, zana za AI, na ujuzi wa vitendo wa kidijitali.',
      learningCta: 'Tazama Mafunzo',
    },
    cta: {
      eyebrow: 'Anza Mazungumzo',
      title: 'Je, una mradi, hitaji la mafunzo, au wazo la teknolojia?',
      body: 'Tuma maombi yako kupitia fomu yetu rasmi au wasiliana nasi moja kwa moja kwa barua pepe, simu, au WhatsApp.',
      primaryCta: 'Omba Huduma',
      secondaryCta: 'Wasiliana Nasi',
    },
  },
  about: {
    eyebrow: 'Kuhusu ANZO TECHNOLOGIES',
    title: 'Kabla ANZO haijawa kampuni, ilikuwa imani.',
    subtitle:
      'Kampuni ya teknolojia iliyopo Dodoma, Tanzania inayojikita katika Mifumo, Akili Bandia (AI), Programu, na mabadiliko ya kidijitali.',
    overviewTitle: 'Muhtasari wa Kampuni',
    overviewBody:
      'ANZO TECHNOLOGIES ni kampuni ya teknolojia iliyoko Dodoma, Tanzania. Tunajihusisha na utengenezaji wa programu na tovuti, suluhisho za Akili Bandia (AI), mifumo ya data za utafiti, uautomatishaji wa biashara, mabadiliko ya kidijitali, ushauri wa teknolojia, mafunzo ya vitendo, na ukuzaji wa mawazo ya ubunifu.',
    storyTitle: 'Hadithi ya Kampuni',
    storyLead: 'Teknolojia inayobadilisha mawazo kuwa suluhisho.',
    storyBody:
      'Kabla ANZO haijawa kampuni, ilikuwa imani kwamba teknolojia yenye umakini na uaminifu inapaswa kupatikana kwa mashirika, watafiti, wajasiriamali, na wanafunzi nchini Tanzania na kwingineko. Imani hiyo inaongoza namna tunavyobuni mifumo na kushirikiana na wateja.',
    storyPlaceholderTitle: 'Historia na Hatua Muhimu za Kampuni',
    storyPlaceholderBody:
      'Sehemu hii imehifadhiwa kwa ajili ya tarehe rasmi za kuanzishwa, hatua muhimu za kampuni, na maelezo ya uongozi yatakayothibitishwa baadaye.',
    visionTitle: 'Maono Yetu (Vision)',
    visionBody:
      'Kuwa mshirika anayeaminika wa teknolojia nchini Tanzania na kimataifa, anayejulikana kwa kujenga mifumo ya vitendo, programu zenye akili, na bidhaa za kidijitali zinazotatua changamoto halisi.',
    missionTitle: 'Dhamira Yetu (Mission)',
    missionBody:
      'Kubadilisha mawazo kuwa suluhisho za kidijitali zinazotegemeka kupitia uhandisi makini wa programu, matumizi ya Akili Bandia, majukwaa ya data, na elimu ya vitendo ya teknolojia.',
    valuesTitle: 'Maadili Yetu Makuu',
    valuesSubtitle: 'Misingi ya kiutendaji inayoongoza kila kazi katika ANZO TECHNOLOGIES.',
    values: [
      {
        title: 'Uwazi na Uaminifu',
        description:
          'Tunawasiliana kwa uwazi kuhusu wigo wa kazi, uwezekano wa kiufundi, muda, na matokeo halisi.',
      },
      {
        title: 'Uhandisi wa Vitendo',
        description:
          'Tunatanguliza mifumo imara na rahisi kutumika kwa watumiaji halisi badala ya ugumu usio na tija.',
      },
      {
        title: 'Kujifunza Daima',
        description:
          'Teknolojia inabadilika kwa kasi; tunasimama kwenye misingi imara huku tukitumia zana bora za kisasa na AI.',
      },
      {
        title: 'Ubunifu Wenye Kusudi',
        description:
          'Kila bidhaa na dhana tunayojenga inalenga kutatua hitaji halisi la kiutendaji, kiutafiti, au kiuchumi.',
      },
    ],
    editableSectionTitle: 'Sehemu za Wasifu Zinazosubiri Uthibitisho',
    editableSectionSubtitle:
      'Ili kulinda uhalisia, hatutungi takwimu, tuzo, au ushirikiano usiothibitishwa. Sehemu zilizo hapa chini zimeandaliwa kwa taarifa rasmi zijazo.',
    editablePlaceholders: [
      {
        slotName: 'Orodha ya Uongozi na Timu',
        guidance: 'Sehemu inayoweza kuhaririwa kwa wasifu wa waanzilishi, wahandisi wakuu, na washauri.',
      },
      {
        slotName: 'Ushirikiano na Ithibati Rasmi',
        guidance: 'Sehemu inayoweza kuhaririwa kwa washirika wa kitaasisi, vyeti, au usajili rasmi.',
      },
      {
        slotName: 'Muhtasari wa Miradi Iliyokamilika',
        guidance: 'Sehemu inayoweza kuhaririwa kwa mifano iliyoidhinishwa ya miradi na matokeo yake.',
      },
    ],
  },
  servicesPage: {
    eyebrow: 'Huduma Rasmi',
    title: 'Nyanja nane maalumu za huduma za teknolojia.',
    subtitle:
      'Kila huduma inaweza kuombwa pekee au kuunganishwa kuwa mpango kamili wa kidijitali unaoendana na shirika lako.',
    deliverablesHeading: 'Wigo Mkuu wa Huduma',
    items: [
      {
        id: 'software-web-dev',
        title: 'Utengenezaji wa Programu na Tovuti',
        description:
          'Ubunifu na ujenzi wa tovuti imara, majukwaa ya mtandaoni, programu za simu, na mifumo maalum ya kidijitali kwa ajili ya ukuaji na usalama.',
        deliverables: [
          'Tovuti za biashara',
          'Tovuti za makampuni',
          'Tovuti za biashara mtandaoni (E-commerce)',
          'Programu za mtandaoni (Web applications)',
          'Programu za simu (Mobile applications)',
          'Programu maalum na mifumo ya kidijitali',
        ],
      },
      {
        id: 'ai-solutions',
        title: 'Suluhisho za Akili Bandia (AI)',
        description:
          'Ujumuishaji wa Akili Bandia moja kwa moja katika programu na mtiririko wa kazi wa shirika ili kuboresha kasi na usahihi wa maamuzi.',
        deliverables: [
          'Programu zinazotumia AI',
          'Ujumuishaji wa AI',
          'Suluhisho za kidijitali zenye akili',
          'Mifumo ya kazi inayotumia AI',
        ],
      },
      {
        id: 'data-research',
        title: 'Suluhisho za Data na Utafiti',
        description:
          'Mifumo iliyopangwa kwa ajili ya ukusanyaji wa data shambani, usimamizi wa taarifa, teknolojia ya utafiti, na uchambuzi wa ripoti.',
        deliverables: [
          'Ukusanyaji wa data kidijitali',
          'Usimamizi wa data',
          'Suluhisho za teknolojia ya utafiti',
          'Uchambuzi wa data na uandaaji wa ripoti',
        ],
      },
      {
        id: 'business-automation',
        title: 'Uautomatishaji wa Biashara',
        description:
          'Kubadilisha shughuli za kiofisi zinazojirudia kwa kutumia mifumo ya kidijitali, utunzaji wa kumbukumbu, na zana za usimamizi wa biashara.',
        deliverables: [
          'Uautomatishaji wa michakato ya biashara',
          'Usimamizi wa kumbukumbu kidijitali',
          'Uautomatishaji wa mtiririko wa kazi',
          'Mifumo ya usimamizi wa biashara',
        ],
      },
      {
        id: 'digital-transformation',
        title: 'Mabadiliko ya Kidijitali',
        description:
          'Kuzisaidia taasisi na biashara kuhamia kutoka mifumo ya karatasi au iliyotawanyika kwenda kwenye mazingira ya kidijitali yaliyounganishwa.',
        deliverables: [
          'Kugeuza shughuli za mikono kuwa za kidijitali',
          'Suluhisho za biashara za kidijitali',
          'Upokeaji na ujumuishaji wa teknolojia',
        ],
      },
      {
        id: 'technology-consultancy',
        title: 'Ushauri wa Teknolojia',
        description:
          'Mwongozo wa kitaalamu kusaidia viongozi kupanga miradi ya kidijitali, kutathmini chaguo za programu, na kufanya maamuzi sahihi ya uwekezaji.',
        deliverables: [
          'Mwongozo wa teknolojia',
          'Upangaji wa miradi ya kidijitali',
          'Mapendekezo ya programu na teknolojia',
        ],
      },
      {
        id: 'technology-training',
        title: 'Mafunzo na Elimu ya Teknolojia',
        description:
          'Mafunzo ya vitendo yanayolenga kujenga uwezo halisi katika utengenezaji wa tovuti, programu, zana za AI, na ujuzi wa kidijitali.',
        deliverables: [
          'Mafunzo ya utengenezaji wa tovuti',
          'Mafunzo ya utengenezaji wa programu',
          'Ujuzi wa vitendo wa teknolojia',
          'Mafunzo ya zana za AI na ujuzi wa kidijitali',
        ],
      },
      {
        id: 'idea-innovation',
        title: 'Ukuzaji wa Mawazo ya Teknolojia na Ubunifu',
        description:
          'Usaidizi wa kimuundo kwa waanzilishi, taasisi, na wabunifu wanaotaka kugeuza wazo la awali la teknolojia kuwa dhana thabiti ya bidhaa.',
        deliverables: [
          'Ukuzaji wa mawazo ya teknolojia',
          'Uundaji wa dhana ya mradi',
          'Mwongozo wa uundaji wa bidhaa za teknolojia',
          'Usaidizi wa ubunifu',
        ],
      },
    ],
    bottomCtaTitle: 'Unahitaji ushauri wa huduma inayofaa mradi wako?',
    bottomCtaBody:
      'Tuma maombi ya huduma ukiwa na malengo yako na timu yetu itapendekeza wigo unaofaa wa kiufundi.',
    bottomCtaButton: 'Fungua Fomu ya Maombi ya Huduma',
  },
  productsPage: {
    eyebrow: 'Bidhaa na Miradi ya ANZO',
    title: 'Bidhaa na mifumo iliyojengwa na ANZO TECHNOLOGIES.',
    subtitle:
      'Tazama bidhaa rasmi za ANZO pamoja na tovuti, programu, na mifumo ya wateja iliyotengenezwa na ANZO TECHNOLOGIES.',
    anzoProductsTitle: 'Bidhaa za ANZO',
    anzoProductsSubtitle:
      'Bidhaa rasmi za kidijitali zinazomilikiwa na kuendelezwa ndani ya ANZO TECHNOLOGIES.',
    createdByAnzoTitle: 'Zilizotengenezwa na ANZO',
    createdByAnzoSubtitle:
      'Tovuti za wateja, programu, na mifumo iliyotengenezwa na ANZO TECHNOLOGIES kwa ajili ya biashara na taasisi.',
    createdByAnzoEmpty:
      'Mifumo na tovuti za wateja zilizotengenezwa na ANZO zitaonekana hapa mara tu zikipakiwa na msimamizi.',
    anzoProductBadge: 'Bidhaa ya ANZO',
    createdByAnzoBadge: 'Imetengenezwa na ANZO',
    externalLinkTitle: 'Kiungo cha Tovuti / Mfumo',
    linkPendingNotice: 'Kiungo kitawekwa hapa mfumo ukianza kufanya kazi.',
    visitPlatformCta: 'Fungua Tovuti',
    inquireProductCta: 'Ulizia Kuhusu Bidhaa Hii',
    requestSimilarCta: 'Omba Mfumo Kama Huu',
    filterAll: 'Zote',
    items: [
      {
        id: 'anzo-data-collect',
        name: 'ANZO DATA COLLECT',
        category: 'Jukwaa la Data na Utafiti',
        description: 'Jukwaa la kidijitali kwa ajili ya ukusanyaji wa data za utafiti.',
        externalUrlNote: 'Kiungo kinasimamiwa kupitia paneli ya admin.',
        externalUrl: '',
        ctaLabel: 'Omba Maelezo / Onyesho la Bidhaa',
      },
      {
        id: 'anzo-money',
        name: 'ANZO MONEY',
        category: 'Bidhaa ya Usimamizi wa Fedha',
        description: 'Bidhaa ya kidijitali ya ANZO kwa usimamizi wa fedha.',
        externalUrlNote: 'Kiungo kinasimamiwa kupitia paneli ya admin.',
        externalUrl: '',
        ctaLabel: 'Omba Maelezo / Onyesho la Bidhaa',
      },
    ],
  },
  innovationPage: {
    eyebrow: 'Ubunifu wa ANZO',
    title: 'Kubadilisha mawazo ya teknolojia kuwa suluhisho halisi za kidijitali.',
    subtitle:
      'Mawazo mengi mazuri hayafiki hatua ya utekelezaji kwa kukosa muundo wa kiufundi. ANZO TECHNOLOGIES inasaidia watu binafsi, wajasiriamali, na mashirika kugeuza dhana kuwa miradi inayoweza kujengwa.',
    pillars: [
      {
        title: 'Ukuzaji wa Mawazo',
        description:
          'Kuweka bayana tatizo kuu, walengwa, mahitaji ya mfumo, na thamani halisi ya dhana ya teknolojia.',
        points: [
          'Mpangilio wa tatizo kwenda suluhisho',
          'Uchoraji wa mtiririko wa mtumiaji',
          'Vipaumbele vya vipengele vikuu',
        ],
      },
      {
        title: 'Usaidizi wa Ubunifu',
        description:
          'Ushauri endelevu wa kiufundi na maoni ya usanifu kadri wazo linavyokua kutoka hatua ya awali hadi mpango uliothibitishwa.',
        points: [
          'Mapitio ya uwezekano wa kiufundi',
          'Tathmini ya fursa za mifumo na AI',
          'Uboreshaji wa hatua kwa hatua wa bidhaa',
        ],
      },
      {
        title: 'Upangaji wa Miradi ya Teknolojia',
        description:
          'Kutafsiri dhana iliyoboreshwa kuwa ramani ya utekelezaji yenye hatua zinazotekelezeka na chaguo sahihi za teknolojia.',
        points: [
          'Muhtasari wa usanifu wa mfumo',
          'Mpango wa utekelezaji kwa awamu',
          'Maelezo ya kiufundi tayari kwa ujenzi',
        ],
      },
    ],
    processTitle: 'Namna tunavyoshughulikia mawazo mapya',
    processSubtitle: 'Mchakato ulio wazi wa hatua tatu kuanzia wazo ghafi hadi utayari wa ujenzi.',
    steps: [
      {
        title: 'Kupokea Wazo na Uelewa wa Awali',
        description:
          'Shiriki wazo lako, muktadha, na malengo kupitia fomu ya Ukuzaji wa Wazo ili tuelewe unachotaka kutatua.',
      },
      {
        title: 'Mpangilio wa Kiufundi',
        description:
          'Tunapanga dhana kuwa mtiririko wa watumiaji, sehemu za mfumo, mahitaji ya data, na teknolojia zinazofaa.',
      },
      {
        title: 'Ramani ya Bidhaa na Hatua za Ujenzi',
        description:
          'Pata mwongozo wa wazi kuhusu hatua zinazofuata za kihandisi, majaribio, au ushirikiano wa ujenzi na ANZO.',
      },
    ],
    ctaTitle: 'Uko tayari kuunda dhana yako ya teknolojia?',
    ctaBody:
      'Tuambie kuhusu wazo lako na tatizo linalolenga kutatua. Timu yetu itapitia na kujadili hatua za vitendo.',
    ctaButton: 'Endeleza Wazo Langu',
  },
  learningPage: {
    eyebrow: 'Mafunzo ya Teknolojia',
    title: 'Ujuzi wa vitendo wa kidijitali na programu kwa wabunifu wa kisasa.',
    subtitle:
      'ANZO TECHNOLOGIES inatoa fursa za mafunzo yanayolenga vitendo kwa watu binafsi, timu, na taasisi zinazohitaji uwezo halisi wa kiteknolojia.',
    noteBanner:
      'Maelezo ya mafunzo, upatikanaji, na utaratibu unaofaa hupangwa moja kwa moja baada ya maombi. Wasiliana nasi au tuma Maombi ya Mafunzo kujadili malengo yako.',
    tracksTitle: 'Maeneo Makuu ya Mafunzo',
    tracks: [
      {
        id: 'website-development',
        title: 'Utengenezaji wa Tovuti',
        description:
          'Misingi ya ubunifu wa tovuti za kisasa, mpangilio unaoendana na vifaa vyote, muundo bora, na ujenzi wa tovuti zinazofanya kazi.',
        focusAreas: [
          'HTML, CSS na muundo unaobadilika (responsive)',
          'Mpangilio wa tovuti na urahisi wa matumizi',
          'Kuchapisha na kutunza kurasa za wavuti',
        ],
      },
      {
        id: 'application-development',
        title: 'Utengenezaji wa Programu',
        description:
          'Mafunzo ya vitendo ya uhandisi wa programu kwa ajili ya kujenga programu za wavuti na simu zenye mantiki safi.',
        focusAreas: [
          'Uhandisi wa kiolesura cha mtumiaji (Frontend)',
          'Muundo wa programu na usimamizi wa taarifa',
          'Kuunganisha programu na mifumo ya data',
        ],
      },
      {
        id: 'ai-tools',
        title: 'Zana za Akili Bandia (AI)',
        description:
          'Mwongozo wa vitendo kuhusu matumizi bora na ya kuwajibika ya zana za kisasa za AI katika kazi za kila siku, utafiti, na programu.',
        focusAreas: [
          'Matumizi yenye tija ya zana za AI kazini',
          'Usaidizi katika utafiti na uandaaji wa kazi',
          'Kutathmini usahihi wa matokeo ya AI',
        ],
      },
      {
        id: 'practical-digital-skills',
        title: 'Ujuzi wa Vitendo wa Kidijitali',
        description:
          'Uwezo muhimu wa kiteknolojia kwa wafanyakazi, wanafunzi, na wajasiriamali wanaoingia katika matumizi ya mifumo ya kidijitali.',
        focusAreas: [
          'Ushirikiano wa kidijitali na nyaraka',
          'Misingi ya utunzaji bora wa data',
          'Tabia salama na bora za matumizi ya teknolojia',
        ],
      },
    ],
    ctaTitle: 'Unahitaji mafunzo kwako binafsi au kwa shirika lako?',
    ctaBody:
      'Tuma Maombi ya Mafunzo ukieleza eneo unalopenda na tutawasiliana nawe kupitia njia uliyochagua.',
    ctaButton: 'Omba Mafunzo',
  },
  contactPage: {
    eyebrow: 'Wasiliana na ANZO TECHNOLOGIES',
    title: 'Wasiliana moja kwa moja na timu yetu Dodoma.',
    subtitle:
      'Tumia barua pepe, simu, au WhatsApp kwa maswali, ushirikiano, na ushauri, au tumia mfumo wetu wa maombi.',
    directChannelsTitle: 'Njia Rasmi za Mawasiliano',
    directChannelsSubtitle: 'Mawasiliano ya moja kwa moja ya ANZO TECHNOLOGIES.',
    emailLabel: 'Barua Pepe Rasmi',
    emailAction: 'Tuma Barua Pepe',
    phoneLabel: 'Simu',
    phoneAction: 'Piga +255 652 399 879',
    whatsappLabel: 'WhatsApp',
    whatsappAction: 'Zungumza WhatsApp',
    locationLabel: 'Eneo',
    locationDetail: 'Dodoma, Tanzania',
    requestBoxTitle: 'Tuma Maombi Yaliyopangwa',
    requestBoxBody:
      'Chagua aina ya maombi yanayoendana na hitaji lako ili timu yetu ipate taarifa kamili za mradi, mafunzo, au wazo lako.',
    requestBoxServiceCta: 'Omba Huduma',
    requestBoxTrainingCta: 'Omba Mafunzo',
    requestBoxIdeaCta: 'Endeleza Wazo Langu',
  },
  requestPage: {
    eyebrow: 'Mfumo wa Maombi ya Wateja',
    title: 'Tuambie unachotaka kujenga, kujifunza, au kuchunguza.',
    subtitle:
      'Chagua aina ya maombi hapa chini na ujaze taarifa zako. Maombi yako yatahifadhiwa moja kwa moja ili timu ya ANZO TECHNOLOGIES iyashughulikie.',
    phaseNotice:
      'Muunganisho wa Moja kwa Moja: Maombi yanayotumwa yanahifadhiwa kwa usalama kwenye kanzidata ya Cloud Firestore ya ANZO TECHNOLOGIES.',
    typeSelectorLabel: 'Chagua Aina ya Maombi',
    types: {
      service: {
        label: 'Maombi ya Huduma',
        description: 'Omba programu, AI, data, uautomatishaji, ushauri, au huduma za mabadiliko ya kidijitali.',
        categoryLabel: 'Kipengele cha Huduma',
        descriptionLabel: 'Maelezo ya Mradi',
        descriptionPlaceholder:
          'Eleza malengo ya shirika lako, changamoto zilizopo, na suluhisho la kidijitali unalohitaji...',
        extraFieldLabel: 'Kiwango Kinachotarajiwa cha Mradi',
        extraFieldOptions: ['Mradi Mdogo / Wa Mwanzo', 'Mfumo wa Shirika / Biashara', 'Sijui — Nahitaji Ushauri'],
      },
      training: {
        label: 'Maombi ya Mafunzo',
        description: 'Ulizia kuhusu mafunzo ya tovuti, programu, zana za AI, au ujuzi wa vitendo wa kidijitali.',
        categoryLabel: 'Eneo la Mafunzo',
        descriptionLabel: 'Malengo ya Kujifunza na Msingi Wako',
        descriptionPlaceholder:
          'Eleza ujuzi unaotaka kujifunza au kufundisha kikundi chako, kiwango cha sasa, na utaratibu unaopendelea...',
        extraFieldLabel: 'Aina ya Washiriki',
        extraFieldOptions: ['Mshiriki Binafsi', 'Kikundi Kidogo / Timu', 'Taasisi / Shirika'],
      },
      idea: {
        label: 'Maombi ya Ukuzaji wa Wazo',
        description: 'Wasilisha dhana ya awali ya teknolojia kwa ajili ya kupangwa, kushauriwa, na kuendelezwa.',
        categoryLabel: 'Nyanja ya Wazo',
        descriptionLabel: 'Maelezo ya Wazo na Tatizo',
        descriptionPlaceholder:
          'Eleza tatizo uliloliona, linaathiri nani, na wazo lako la suluhisho la kidijitali au kiteknolojia...',
        extraFieldLabel: 'Hatua ya Sasa ya Wazo',
        extraFieldOptions: ['Wazo la Awali / Kumbukumbu', 'Dhana Iko Tayari — Inahitaji Mpango', 'Mfano wa Awali / Tayari Kujengwa'],
      },
    },
    fields: {
      fullName: 'Jina Kamili',
      fullNamePlaceholder: 'Weka jina lako kamili',
      phone: 'Namba ya Simu',
      phonePlaceholder: '+255 6XX XXX XXX',
      email: 'Barua Pepe',
      emailPlaceholder: 'jina@mfano.com',
      organization: 'Jina la Shirika au Biashara',
      organizationPlaceholder: 'Jina la kampuni, NGO, au taasisi',
      optionalTag: 'Si lazima',
      categoryPlaceholder: 'Chagua kipengele',
      preferredContact: 'Njia Unayopendelea ya Mawasiliano',
      contactMethods: {
        email: 'Barua Pepe',
        phone: 'Kupigiwa Simu',
        whatsapp: 'WhatsApp',
      },
      submitButton: 'Tuma Maombi',
      submittingButton: 'Inatuma Maombi...',
      submitError: 'Imeshindwa kutuma maombi kwa sasa. Tafadhali jaribu tena au wasiliana nasi kupitia WhatsApp au barua pepe.',
      resetButton: 'Futa Fomu',
    },
    trainingCategories: [
      'Utengenezaji wa Tovuti',
      'Utengenezaji wa Programu',
      'Zana za Akili Bandia (AI)',
      'Ujuzi wa Vitendo wa Kidijitali',
      'Mafunzo Mchanganyiko / Maalum ya Timu',
    ],
    ideaCategories: [
      'Wazo la Jukwaa la Wavuti au Simu',
      'Programu ya Akili Bandia (AI)',
      'Zana ya Utafiti au Data',
      'Dhana ya Uautomatishaji wa Biashara',
      'Ubunifu Mwingine wa Teknolojia',
    ],
    validation: {
      fullNameRequired: 'Tafadhali weka jina lako kamili.',
      phoneRequired: 'Tafadhali weka namba yako ya simu.',
      phoneInvalid: 'Tafadhali weka namba sahihi ya simu (tarakimu 7 hadi 15).',
      emailRequired: 'Tafadhali weka anwani yako ya barua pepe.',
      emailInvalid: 'Tafadhali weka anwani sahihi ya barua pepe.',
      categoryRequired: 'Tafadhali chagua kipengele cha maombi.',
      descriptionRequired: 'Tafadhali weka maelezo mafupi.',
      descriptionTooShort: 'Tafadhali andika angalau herufi 20 ili tuelewe maombi yako.',
      fixErrorsNotice: 'Tafadhali sahihisha sehemu zilizoonyeshwa kabla ya kuendelea.',
    },
    previewSuccess: {
      title: 'Maombi Yamehifadhiwa Kikamilifu',
      notice:
        'Asante. Maombi yako yamehifadhiwa kwenye kanzidata yetu kwa namba ya kumbukumbu iliyo hapa chini. Timu yetu itawasiliana nawe kupitia njia uliyochagua.',
      summaryHeading: 'Muhtasari wa Maombi Yaliyotumwa',
      referenceLabel: 'Namba ya Kumbukumbu',
      typeLabel: 'Aina ya Maombi',
      nameLabel: 'Jina Kamili',
      contactLabel: 'Simu / Barua Pepe',
      organizationLabel: 'Shirika / Biashara',
      noneProvided: 'Halikuwekwa',
      categoryLabel: 'Kipengele',
      extraLabel: 'Maelezo ya Ziada',
      preferredMethodLabel: 'Njia Pendwa ya Mawasiliano',
      descriptionLabel: 'Maelezo',
      submitAnotherButton: 'Tuma Maombi Mengine',
    },
  },
  admin: {
    previewBadge: 'Cloud Firestore Moja kwa Moja',
    previewBannerTitle: 'Ofisi ya Super Admin — ANZO TECHNOLOGIES',
    previewBannerBody:
      'Maombi ya wateja, bidhaa za ANZO, mifumo iliyotengenezwa na ANZO, nembo (logo) kutoka gallery, huduma, na maudhui yanasawazishwa moja kwa moja kwenye Cloud Firestore.',
    authGateTitle: 'Kuingia kwa Super Admin',
    authGateSubtitle:
      'Eneo hili ni kwa ajili ya Super Admin wa ANZO TECHNOLOGIES pekee. Ingia kwa barua pepe na nenosiri lililoidhinishwa au Google.',
    emailLabel: 'Barua Pepe ya Super Admin',
    passwordLabel: 'Nenosiri (Password)',
    signInEmailButton: 'Ingia kama Super Admin',
    forgotPasswordLink: 'Umesahau password? Tengeneza mpya kwa email',
    resetTitle: 'Weka Upya Nenosiri la Super Admin',
    resetSubtitle:
      'Weka barua pepe yako iliyoidhinishwa ya ANZO ili upokee kiungo salama cha kutengeneza nenosiri jipya.',
    sendResetLinkButton: 'Tuma Kiungo cha Password Mpya',
    resetLinkSentNotice:
      'Kiungo cha kutengeneza password mpya kimetumwa kwenye barua pepe yako. Weka password mpya kisha uingie.',
    backToSignIn: 'Rudi kwenye Kuingia kwa Admin',
    orDivider: 'au',
    signInGoogleButton: 'Ingia na Google',
    signingInLabel: 'Inaingia...',
    signOutButton: 'Toka',
    verifyEmailTitle: 'Thibitisha Barua Pepe ya Admin',
    verifyEmailBody:
      'Umeingia kwa barua pepe ya msimamizi, lakini lazima uithibitishe kupitia kiungo kwenye kikasha chako au uingie na Google ili kufungua kumbukumbu za siri.',
    resendVerifyButton: 'Tuma Barua Pepe ya Uthibitisho',
    refreshVerifyButton: 'Nimethibitisha — Sasisha',
    verifySentNotice: 'Barua pepe ya uthibitisho imetumwa.',
    accessDeniedTitle: 'Super Admin Pekee',
    accessDeniedBody:
      'Eneo hili linafikiwa na Super Admin aliyeidhinishwa wa ANZO TECHNOLOGIES pekee.',
    backToSite: 'Rudi kwenye Tovuti ya Umma',
    sidebarTitle: 'ANZO Super Admin',
    sections: {
      overview: 'Muhtasari wa Dashibodi',
      requests: 'Usimamizi wa Maombi',
      services: 'Usimamizi wa Huduma',
      products: 'Bidhaa na Miradi',
      content: 'Maudhui ya Tovuti',
      profile: 'Wasifu wa Msimamizi',
    },
    overview: {
      title: 'Muhtasari wa Dashibodi',
      subtitle: 'Muhtasari wa moja kwa moja wa maombi ya wateja, huduma rasmi, bidhaa za ANZO, miradi ya wateja, na idadi ya Likes.',
      sampleStatsNote: 'Imeunganishwa moja kwa moja na Cloud Firestore',
      totalRequestsLabel: 'Maombi ya Wateja',
      totalRequestsNote: 'Yaliyohifadhiwa kwenye Firestore',
      officialServicesLabel: 'Huduma Zinazoonekana',
      officialServicesNote: 'Kati ya huduma 8 rasmi',
      listedProductsLabel: 'Bidhaa na Miradi',
      listedProductsNote: 'Bidhaa za ANZO na Zilizotengenezwa na ANZO',
      totalLikesLabel: 'Jumla ya Likes',
      totalLikesNote: 'Kutoka kwa watembeleaji wa tovuti',
      languagesLabel: 'Lugha Zinazotumika',
      languagesNote: 'Kiingereza na Kiswahili',
      recentTitle: 'Maombi ya Hivi Karibuni',
    },
    requests: {
      title: 'Usimamizi wa Maombi',
      subtitle: 'Kagua maombi yanayoingia kwa wakati halisi, sasisha hali ya ufuatiliaji, na hifadhi maelezo ya ndani.',
      searchPlaceholder: 'Tafuta kwa kumbukumbu, jina, shirika, au kipengele...',
      filterAll: 'Aina Zote',
      statusLabels: {
        new: 'Jipya',
        in_review: 'Linakaguliwa',
        contacted: 'Amewasiliana',
      },
      columns: {
        reference: 'Kumb.',
        client: 'Mteja / Shirika',
        type: 'Aina',
        category: 'Kipengele',
        preferred: 'Njia Pendwa',
        status: 'Hali',
        action: 'Kagua',
      },
      viewDetail: 'Kagua',
      emptyState: 'Hakuna maombi yaliyopatikana bado.',
      detailTitle: 'Maelezo ya Ombi la Mteja',
      updateStatusLabel: 'Hali ya Ufuatiliaji',
      notesLabel: 'Maelezo ya Ndani ya Msimamizi',
      notesPlaceholder: 'Andika dokezo la ufuatiliaji au mapendekezo ya kiufundi...',
      saveNotesButton: 'Hifadhi Maelezo',
      localUpdateNote: 'Mabadiliko yanahifadhiwa moja kwa moja kwenye Cloud Firestore.',
    },
    services: {
      title: 'Usimamizi wa Huduma',
      subtitle: 'Dhibiti mwonekano wa umma wa huduma nane rasmi za ANZO TECHNOLOGIES.',
      visibilityActive: 'Inaonekana Tovutini',
      visibilityHidden: 'Imefichwa kwa Umma',
      toggleLabel: 'Badili Mwonekano',
      deliverablesCount: 'vipengele vya wigo',
    },
    products: {
      title: 'Bidhaa na Zilizotengenezwa na ANZO',
      subtitle: 'Ongeza bidhaa za ANZO au tovuti/mifumo ya wateja uliyotengeneza, pakia nembo (logo) moja kwa moja kutoka gallery ya simu yako, na uone idadi ya Likes na Dislikes.',
      addButton: 'Ongeza Bidhaa / Mfumo Mpya',
      editTitle: 'Hariri Bidhaa',
      createTitle: 'Ongeza Bidhaa au Tovuti Mpya',
      groupLabel: 'Sehemu',
      groupAnzoProduct: 'Bidhaa ya ANZO',
      groupCreatedByAnzo: 'Imetengenezwa na ANZO',
      nameLabel: 'Jina la Bidhaa / Tovuti',
      namePlaceholder: 'mf. Tovuti ya Golden Vision',
      categoryLabel: 'Kipengele / Aina',
      categoryPlaceholder: 'mf. Tovuti ya Biashara, App ya Simu, Mfumo wa Data',
      descEnLabel: 'Maelezo (Kiingereza)',
      descSwLabel: 'Maelezo (Kiswahili)',
      externalUrlLabel: 'Kiungo cha Tovuti / Mfumo',
      logoLabel: 'Logo / Picha ya Mfumo (Kutoka Gallery)',
      logoUploadButton: 'Chagua Logo kutoka Gallery',
      logoUploadingLabel: 'Inaandaa picha...',
      logoRemoveButton: 'Ondoa Logo',
      logoHint: 'PNG, JPG, WebP, au SVG. Inapunguzwa ukubwa moja kwa moja ili ifunguke haraka kwenye simu.',
      publishedLabel: 'Onyesha kwa umma kwenye tovuti',
      saveButton: 'Hifadhi Bidhaa',
      cancelButton: 'Ghairi',
      editButton: 'Hariri',
      deleteButton: 'Futa',
      confirmDeletePrompt: 'Je, una uhakika unataka kufuta kipengele hiki?',
      confirmDeleteButton: 'Ndiyo, Futa',
      savedNotice: 'Imehifadhiwa kwenye Cloud Firestore.',
      deletedNotice: 'Imefutwa.',
    },
    content: {
      title: 'Usimamizi wa Maudhui ya Tovuti',
      subtitle: 'Hariri kauli za kampuni na nafasi za ukurasa wa Kuhusu Sisi katika Cloud Firestore.',
      selectSlotLabel: 'Sehemu ya Maudhui',
      valueLabel: 'Maandishi ya Kiingereza (EN)',
      valueSwLabel: 'Maandishi ya Kiswahili (SW)',
      savePreviewButton: 'Chapisha Mabadiliko',
      savedNotice: 'Imehifadhiwa kwenye Cloud Firestore.',
      slots: [
        {
          id: 'brand-statement',
          label: 'Kauli ya Kampuni',
          defaultValue: 'Technology that transforms ideas into solutions.',
          defaultValueSw: 'Teknolojia inayobadilisha mawazo kuwa suluhisho.',
        },
        {
          id: 'about-milestones',
          label: 'Kuhusu — Nafasi ya Historia na Hatua Muhimu',
          defaultValue: 'Reserved editable section for verified founding dates, key organizational milestones, and leadership notes to be published once confirmed.',
          defaultValueSw: 'Sehemu hii imehifadhiwa kwa tarehe rasmi za kuanzishwa, hatua muhimu za kampuni, na maelezo ya uongozi yatakayothibitishwa baadaye.',
        },
        {
          id: 'about-partnerships',
          label: 'Kuhusu — Nafasi ya Ushirikiano na Ithibati',
          defaultValue: 'Editable placeholder for official institutional partners, certifications, or registrations.',
          defaultValueSw: 'Sehemu inayoweza kuhaririwa kwa washirika wa kitaasisi, vyeti, au usajili rasmi.',
        },
      ],
    },
    profile: {
      title: 'Wasifu wa Msimamizi',
      subtitle: 'Kikao cha msimamizi kilichothibitishwa kupitia Firebase Authentication.',
      authNotice: 'Imelindwa na Firebase Authentication (Google Sign-In) pamoja na sheria za usalama za Cloud Firestore.',
      nameLabel: 'Jina Linaloonekana',
      roleLabel: 'Wajibu',
      emailLabel: 'Barua Pepe Iliyoingia',
      locationLabel: 'Mahali pa Kazi',
      sampleName: 'Msimamizi wa ANZO',
      sampleRole: 'Msimamizi Aliyeidhinishwa',
    },
  },
  footer: {
    statement: 'Teknolojia inayobadilisha mawazo kuwa suluhisho.',
    navigationTitle: 'Kampuni',
    servicesTitle: 'Maeneo Makuu',
    contactTitle: 'Mawasiliano',
    adminLinkLabel: 'Dashibodi ya Usimamizi',
    copyright: '© 2026 ANZO TECHNOLOGIES. Dodoma, Tanzania.',
  },
};
