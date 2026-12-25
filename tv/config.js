/* Boulevard TV — cilësimet. Çmimet NUK shkruhen këtu: merren live nga sistemi (vetëm lexim).
   Këtu zgjedhim VETËM çfarë del në ekran dhe me çfarë emri. */
window.TV_CONFIG = {
  db: {
    url: 'https://ommtgqrxxztvrwldeptz.supabase.co',
    key: 'sb_publishable_XZG4QDCRH9XWXXta1my-yA_m_EiQs3O' // çelës publik (i njëjti që përdor menuja e klientit)
  },
  /* Fotot dhe videot merren nga GitHub (dosja tv/ e projektit). */
  mediaBase: 'https://raw.githubusercontent.com/inventarimenu-star/Prova/main/tv/',
  seconds: 10,          // sa sekonda qëndron çdo ekran
  phone: '067 401 0030',
  timezone: 'Europe/Tirane',

  /* Ekranet, sipas radhës. Një ekran "offer" del VETËM kur oferta është aktive në sistem dhe brenda orarit të saj.
     items: [emri në sistem, emri në TV]. Artikujt që mungojnë ose s'janë në ofertë nuk shfaqen. */
  slides: [
    { type: 'offer', design: true, bg: 'media/bg-mengjesi.jpg', offer: 'Oferta e Mëngjesit', kicker: 'OFERTA E MËNGJESIT', title: 'Fillo ditën me ne', theme: 'gold',
      footer: 'E 10-ta kafe *FALAS* kur porosit nga telefoni', tagline: ['Kafe e mirë,', 'fillim i mbarë!'],
      items: [['KAFE expres', 'Kafe ekspres', 'cup'], ['KAFE MAKIATO', 'Makiato', 'cup'], ['KAPUCHINO ME KAFE', 'Kapuçino', 'cup'],
              ['Briosh', 'Briosh', 'croissant'], ['ÇOKOLLATE', 'Çokollatë', 'choc'], ['CAJ I NXEHTË BIO', 'Çaj bio', 'tea']] },
    { type: 'image', src: 'media/poster-mengjesi.jpg', offer: 'Oferta e Mëngjesit' },   // poster CapCut (del vetëm 07–11)
    { type: 'product', offer: 'Oferta e Mëngjesit', item: 'KAFE expres', label: 'Kafe ekspres', kicker: 'MËNGJESI',
      photo: 'media/espresso.jpg', layout: 'full', theme: 'gold' },
    { type: 'video', design: true, bg: 'media/bg-mengjesi.jpg', src: 'media/reel-mengjesi-oferta.mp4', offer: 'Oferta e Mëngjesit',   // reel 22.12 (del vetëm 07–11)
      kicker: 'MËNGJESI · 07:00–10:00', title: 'Mëngjesi', priceItem: 'KAFE expres', priceText: 'Kafe ekspres {p} lekë',
      footer: 'E 10-ta kafe *FALAS* kur porosit nga telefoni' },

    /* Sanduiç + pije falas (reel 22.12, del vetëm 13–16) */
    { type: 'video', design: true, bg: 'media/bg-sanduic.jpg', src: 'media/reel-sanduic-pije.mp4', offer: 'Sanduiç + pije falas 🥤',
      kicker: 'DREKË · 13:00–16:00', title: 'Sanduiç', priceItem: 'Club Sanduic', priceText: '{p} lekë + pije FALAS',
      footer: 'Sanduiç + *pije FALAS*: kanaçe ose ujë' },

    /* Dizajnet e pronarit (24 tetor): sfondi është fotoja e tij; çmimet vendosen live sipër, në vendin e tyre (koordinata në pikselët e fotos 1672×940). */
    { type: 'priced', bg: 'media/design-dreka.jpg', src: 1672, offer: 'Oferta e Drekës 🍕', color: '#F5BE4B',
      prices: [['Pizza Margarita', [528, 403, 654, 443], [445, 420, 509, 445]], ['Pizza Tono', [533, 530, 659, 571], [447, 548, 510, 573]],
               ['Chicken Wings', [534, 672, 659, 712], [445, 691, 511, 716]], ['Pizza Kapricoza', [1204, 407, 1330, 448], [1120, 423, 1183, 448]],
               ['Pizza 4 Djatherat', [1207, 545, 1334, 586], [1121, 561, 1184, 586]], ['Chiken Finger', [1209, 683, 1335, 723], [1130, 693, 1190, 718]]] },
    { type: 'image', src: 'media/design-antipaste.jpg', from: '12:00', to: '18:00',   // Antipaste, pa çmim, vetëm 12–18
      video: 'media/reel-dreka-antipaste.mp4', videoOffer: 'Oferta e Drekës 🍕', box: [61, 71, 538, 740], radius: 20 },   // video CapCut i pizzës në kornizën majtas (vetëm kur oferta e drekës është aktive; ka çmimet 400/500/600)

    /* FIKUR 22.12: dizajni ka të shkruar 12:00–23:00 dhe Moretti/Blanche; Happy hour tani është 17–19. Hiq // për ta rindezur.
    // { type: 'priced', bg: 'media/design-birra.jpg', src: 1672, offer: '🍺 & 🍷', color: '#F5BE4B',
    //   prices: [['Duvel Beer', [515, 458, 601, 487]], ['HEINEKEN SHISHE 400ml', [515, 564, 601, 592]], ['Birra Moretti 330ml', [515, 675, 602, 703]],
    //            ['Blenche de Namy', [1041, 458, 1127, 487]], ['KRIKO Heineken 400ml', [1045, 565, 1132, 593]], ['GOTE VERE', [1052, 677, 1134, 705]]] },
    */
    /* FIKUR 22.12: videoja ka të shkruar 12:00–23:00. E zëvendëson reel-i Happy hour më poshtë. */
    // { type: 'video', design: true, bg: 'media/bg-heineken.jpg', src: 'media/reel-heineken.mp4', offer: '🍺 & 🍷', kickIcon: 'beer',
    //   kicker: 'HAPPY HOUR · 17:00–19:00', title: 'Heineken', priceItem: 'HEINEKEN SHISHE 400ml', priceText: '{p} lekë · shishe ose kriko',
    //   footer: 'Skano QR-në në faturë: mund të jesh *fitues*!' },
    { type: 'video', design: true, bg: 'media/bg-heineken.jpg', src: 'media/reel-happy-hour.mp4', offer: '🍺 & 🍷', kickIcon: 'beer',   // reel 22.12 (del vetëm 17–19)
      kicker: 'HAPPY HOUR · 17:00–19:00', title: 'Happy hour', priceItem: 'HEINEKEN SHISHE 400ml', priceText: 'Heineken {p} lekë · shishe ose kriko',
      footer: 'Eja para darkës me *shoqërinë*' },

    { type: 'video', design: true, bg: 'media/bg-mengjesi.jpg', src: 'media/reel-kafeja.mp4', kicker: 'ESPRESSO · KAPUÇINO · MAKIATO', title: 'Kafeja jonë', theme: 'gold',
      footer: 'E 10-ta kafe *FALAS* kur porosit nga telefoni', tagline: ['Kafe e mirë,', 'fillim i mbarë!'] },
    { type: 'matches' },
    { type: 'loyalty', active: false },   // fikur: e mbulon posteri i besnikërisë (ndize me true nëse do edhe kartën e lotarisë)
    { type: 'image', src: 'media/poster-besnikeria.jpg', active: true },
    { type: 'video', design: true, bg: 'media/bg-mengjesi.jpg', src: 'media/reel-besnikeria.mp4',   // reel 22.12
      kicker: 'KARTA E BESNIKËRISË', title: 'E 10-ta falas', footer: 'Porosit nga telefoni: skano *QR-në në tavolinë*' },              // poster CapCut i besnikërisë (QR i vërtetë)
    { type: 'image', src: 'media/poster-kerkon-staf.jpg', active: false },            // poster CapCut: kërkon staf (fikur 25.12: stafi u plotësua)
    { type: 'notice', active: false, kicker: 'NJOFTIM', title: 'Kërkojmë kamarier/e', sub: 'Për turnin e parë (mëngjes)',
      pill: 'Aplikoni: 067 401 0030', note: 'Telefononi, shkruani në WhatsApp ose ejani në lokal' }
  ],

  /* Ndeshjet: shfaqen vetëm ditën e shënuar (date = YYYY-MM-DD). */
  matches: {
    date: '2026-10-25',
    offerLine: 'Heineken 200 lekë · shishe ose kriko',
    list: [
      // ['ORA', 'Shtëpia', 'Mysafiri', 'Kampionati']  (stemat merren vetë nga media/logos/)
      ['12:30', 'Inter', 'Fiorentina', 'Serie A'],
      ['15:00', 'Liverpool', 'Brighton', 'Premier League'],
      ['15:00', 'Man United', 'Bournemouth', 'Premier League'],
      ['17:15', 'Marseille', 'Le Havre', 'Ligue 1'],
      ['17:30', 'Freiburg', 'Bayern', 'Bundesliga'],
      ['18:00', 'Lecce', 'Juventus', 'Serie A'],
      ['20:45', 'Udinese', 'Milan', 'Serie A'],
      ['21:00', 'Barcelona', 'Real Madrid', 'La Liga']
    ]
  },

  /* REKLAMA (biznese të tjera ose të tuat). Del çdo "every" ekrane, vetëm nga "from" deri "to".
     image: foto 16:9 (1920×1080) ose video: 'media/...mp4'. Shembull:
     { name: 'Dyqani X', image: 'media/reklama-dyqani-x.jpg', from: '2026-11-01', to: '2026-11-30', every: 4 } */
  ads: []
};
