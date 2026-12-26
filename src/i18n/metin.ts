export type Dil = 'tr' | 'en';
export type Sayfa = 'anasayfa' | 'aydinlatma' | 'iletisim';

export const yollar: Record<Sayfa, Record<Dil, string>> = {
  anasayfa: { tr: '/', en: '/en/' },
  aydinlatma: { tr: '/aydinlatma/', en: '/en/lighting/' },
  iletisim: { tr: '/iletisim/', en: '/en/contact/' },
};

const tr = {
  atla: 'İçeriğe geç',
  menu: { ad: 'Ana menü', ac: 'Menüyü aç', kapat: 'Menüyü kapat', anasayfa: 'Ana Sayfa', aydinlatma: 'Aydınlatma', iletisim: 'İletişim' },
  dil: { ad: 'Dil', tr: 'Türkçe', en: 'English' },
  kesifKisa: 'Keşif iste',
  kesif: 'Ücretsiz keşif iste',
  footer: { slogan: 'Evin ışığı, ayın evreleri.', sayfalar: 'Sayfalar', iletisim: 'İletişim', saat: 'Pzt–Cum, 09.00–18.00', not: 'Luna Home, bir öğrenci projesidir.' },
  cagri: { baslik: 'Evin için nereden başlayalım?', metin: 'Kısa bir form doldur, planı birlikte çıkaralım.' },
  ana: {
    title: 'Luna Home | Günün ışığına uyan akıllı ev',
    description: 'Luna Home; aydınlatma, güvenlik, iklim ve enerjiyi tek yerden yöneten akıllı ev sistemi. Ücretsiz keşif iste, planı birlikte çıkaralım.',
    baslik: ['Evin, günün', 'ışığına uysun.'],
    metin: 'Luna Home; ışığı, güvenliği ve sıcaklığı tek yerden yönetir. Sen sadece evde ol.',
    gor: 'Çözümleri gör',
    kadran: 'Salonun ışığını seç',
    sahneler: [
      { ad: 'Akşam', alt: 'Akşam ışığında, lambası yanan bir salon' },
      { ad: 'Gece', alt: 'Gece, ışığı kısılmış bir salon ve pencerede ay' },
      { ad: 'Sabah', alt: 'Sabah güneşiyle aydınlanan bir salon' },
    ],
    cozumler: {
      baslik: 'Evin dört işi, tek düzen',
      aydinlatma: { ad: 'Aydınlatma', alt: 'Masanın üstünde yanan üç sarkıt lamba', metin: 'Işık, saate ve odaya göre kendini ayarlar.' },
      liste: [
        { ikon: 'kilit', ad: 'Güvenlik', metin: 'Kapı açık kaldıysa telefonuna haber gelir.' },
        { ikon: 'termometre', ad: 'İklim', metin: 'Sen gelmeden ev istediğin sıcaklığa ulaşır.' },
        { ikon: 'yaprak', ad: 'Enerji', metin: 'Hangi cihazın ne kadar harcadığını görürsün.' },
      ],
    },
    gun: {
      baslik: 'Luna Home ile bir gün',
      anlar: [
        { saat: '06.45', alt: 'Perdeleri aralanmış pencerede doğan güneş', metin: 'Perdeler aralanır, ışık yavaşça yükselir.' },
        { saat: '18.30', alt: 'Sıcak ışıklı salona açılan kapı', metin: 'Kapıyı açarsın, salon seni sıcak ışıkla karşılar.' },
        { saat: '23.00', alt: 'Ay ışığında karanlık yatak odası', metin: 'Tek dokunuşla ışıklar söner, kapılar kilitlenir.' },
      ],
    },
    kurulum: {
      baslik: 'Üç adımda kurulum',
      adimlar: [
        { ad: 'Evini dinleriz', metin: 'Hangi odada neye ihtiyacın olduğunu konuşuruz.' },
        { ad: 'Planı birlikte seçeriz', metin: 'Bütçene ve evine uyan çözümleri işaretleriz.' },
        { ad: 'Kurar ve öğretiriz', metin: 'Kurulumu yaparız, kullanımını birlikte deneriz.' },
      ],
    },
  },
};

const en: typeof tr = {
  atla: 'Skip to content',
  menu: { ad: 'Main menu', ac: 'Open menu', kapat: 'Close menu', anasayfa: 'Home', aydinlatma: 'Lighting', iletisim: 'Contact' },
  dil: { ad: 'Language', tr: 'Türkçe', en: 'English' },
  kesifKisa: 'Book a visit',
  kesif: 'Book a free visit',
  footer: { slogan: 'Home light, in moon phases.', sayfalar: 'Pages', iletisim: 'Contact', saat: 'Mon–Fri, 09:00–18:00', not: 'Luna Home is a student project.' },
  cagri: { baslik: 'Where should we start?', metin: 'Fill in a short form and we will plan it together.' },
  ana: {
    title: 'Luna Home | The smart home that follows daylight',
    description: 'Luna Home is a smart home system that runs lighting, security, climate and energy from one place. Book a free visit and plan it with us.',
    baslik: ['Let your home', 'follow the light.'],
    metin: 'Luna Home runs light, security and heating from one place. You just enjoy being home.',
    gor: 'See solutions',
    kadran: 'Choose the living room light',
    sahneler: [
      { ad: 'Evening', alt: 'A living room in evening light with the lamp on' },
      { ad: 'Night', alt: 'A dimmed living room at night with the moon in the window' },
      { ad: 'Morning', alt: 'A living room lit by the morning sun' },
    ],
    cozumler: {
      baslik: 'Four jobs, one system',
      aydinlatma: { ad: 'Lighting', alt: 'Three pendant lamps glowing above a table', metin: 'Light adjusts itself to the hour and the room.' },
      liste: [
        { ikon: 'kilit', ad: 'Security', metin: 'Your phone tells you if a door was left open.' },
        { ikon: 'termometre', ad: 'Climate', metin: 'Home is at your temperature before you arrive.' },
        { ikon: 'yaprak', ad: 'Energy', metin: 'See how much each device is using.' },
      ],
    },
    gun: {
      baslik: 'A day with Luna Home',
      anlar: [
        { saat: '06:45', alt: 'Sunrise in a window with parted curtains', metin: 'Curtains part and the light slowly rises.' },
        { saat: '18:30', alt: 'A door opening to a warmly lit room', metin: 'You open the door to a warmly lit living room.' },
        { saat: '23:00', alt: 'A dark bedroom in moonlight', metin: 'One tap turns off the lights and locks the doors.' },
      ],
    },
    kurulum: {
      baslik: 'Set up in three steps',
      adimlar: [
        { ad: 'We listen', metin: 'We talk through what each room needs.' },
        { ad: 'We choose together', metin: 'We mark the solutions that fit your budget and home.' },
        { ad: 'We install and show you', metin: 'We set it up, then try it out together.' },
      ],
    },
  },
};

export const metinler: Record<Dil, typeof tr> = { tr, en };
