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
  form: {
    title: 'İletişim | Luna Home',
    description: 'Evini anlat, akıllı ev planını birlikte çıkaralım. Ücretsiz keşif için formu doldur ya da bizi ara.',
    baslik: 'Evini anlat, planı birlikte çıkaralım.',
    metin: 'Formu doldur, evine uygun çözümleri konuşmak için seni arayalım.',
    ad: 'Ad soyad', adOrnek: 'Adını yaz',
    eposta: 'E-posta', epostaOrnek: 'ornek@eposta.com',
    telefon: 'Telefon (isteğe bağlı)', telefonOrnek: '05xx xxx xx xx',
    cozum: 'İlgilendiğin çözüm', cozumler: ['Aydınlatma', 'Güvenlik', 'İklim', 'Enerji', 'Hepsi'],
    mesaj: 'Mesajın', mesajOrnek: 'Evinden ve ihtiyacından kısaca bahset',
    onay: 'Bana dönüş yapılmasını kabul ediyorum',
    gonder: 'Gönder', gonderiliyor: 'Gönderiliyor',
    hatalar: {
      ad: 'Adını ve soyadını yaz.',
      eposta: 'Geçerli bir e-posta yaz, örneğin ornek@eposta.com.',
      telefon: 'Numarayı 05xx xxx xx xx biçiminde yaz ya da boş bırak.',
      mesaj: 'En az 10 karakterlik bir mesaj yaz.',
      onay: 'Sana dönebilmemiz için bu kutuyu işaretle.',
    },
    basarili: 'Mesajın gönderildi. En kısa sürede sana döneceğiz.',
    basarisiz: 'Mesaj gönderilemedi. Bağlantını kontrol edip yeniden dene, yazdıkların duruyor.',
    deneme: 'Bilgilerin doğru görünüyor. Form henüz bir posta kutusuna bağlı olmadığı için mesaj gönderilmedi.',
    bilgi: { baslik: 'Bize ulaş', telefon: 'Telefon', eposta: 'E-posta', adres: 'Adres', adresDeger: ['Örnek Mah. Ay Sok. No: 5', 'İstanbul'], saat: 'Çalışma saatleri' },
  },
  yok: {
    title: 'Sayfa bulunamadı | Luna Home',
    description: 'Aradığın sayfa bulunamadı.',
    baslik: 'Bu odada ışık yok.',
    metin: 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.',
    ac: 'Işığı aç', anasayfa: 'Ana sayfaya dön', alt: 'Karanlık bir salon', altAcik: 'Işığı yanan bir salon',
  },
  isik: {
    title: 'Aydınlatma | Luna Home',
    description: 'Evinin ışığını ay evreleriyle ayarla: yeni aydan dolunaya beş seviye, tek dokunuş. Salon, yatak odası ve mutfak için ışık önerileri.',
    baslik: ['Her saatin', 'kendi ışığı var.'],
    metin: 'Işığı ay evreleriyle ayarla: yeni aydan dolunaya beş seviye, tek dokunuş.',
    alt: 'Akşam vakti pencereleri ışıl ışıl bir ev',
    kadran: 'Beş seviye, tek dokunuş',
    sec: 'Işık seviyesini seç',
    seviyeler: [
      { ad: 'Yeni ay', oran: 'Kapalı', not: 'iyi geceler.', alt: 'Işığı kapalı, karanlık salon' },
      { ad: 'Hilal', oran: '%25', not: 'film gecesi için.', alt: 'Lambası yüzde 25 yanan salon' },
      { ad: 'Yarım ay', oran: '%50', not: 'dinlenirken.', alt: 'Lambası yüzde 50 yanan salon' },
      { ad: 'Şişkin ay', oran: '%75', not: 'akşam sohbeti için.', alt: 'Lambası yüzde 75 yanan salon' },
      { ad: 'Dolunay', oran: '%100', not: 'misafir gelince.', alt: 'Lambası tam parlaklıkta yanan salon' },
    ],
    odalar: {
      baslik: 'Hangi odaya hangi ışık?',
      liste: [
        { ad: 'Salon', metin: 'Film için hilal, misafir için dolunay.', alt: 'Loş ışıkta film açık bir salon' },
        { ad: 'Yatak odası', metin: 'Uyumadan önce kendiliğinden kısılır.', alt: 'Başucu lambası yanan yatak odası' },
        { ad: 'Mutfak', metin: 'Tezgâhta çalışırken tam parlaklık.', alt: 'Tezgâhın üstünde iki lamba yanan mutfak' },
      ],
    },
    sorular: {
      baslik: 'Sorular',
      liste: [
        { soru: 'İnternet kesilirse ışıklar çalışır mı?', cevap: 'Evet. Duvardaki anahtar ve ay kadranı ev içi ağ üzerinden çalışmayı sürdürür. Yalnızca evin dışından kontrol için internet gerekir.' },
        { soru: 'Mevcut lambalarımı kullanabilir miyim?', cevap: 'Çoğunu kullanabilirsin. Kısılabilir lambalar beş seviyeyle uyumludur, kısılmayanlar yalnızca açılıp kapanır. Keşifte hepsini birlikte kontrol ederiz.' },
        { soru: 'Kiracıyım, taşınırken sökebilir miyim?', cevap: 'Evet. Kablosuz parçalar duvara zarar vermeden sökülür ve yeni evinde yeniden kurulur.' },
      ],
    },
  },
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
  form: {
    title: 'Contact | Luna Home',
    description: 'Tell us about your home and we will plan it together. Fill in the form for a free visit or give us a call.',
    baslik: 'Tell us about your home.',
    metin: 'Fill in the form and we will call you to talk through what fits.',
    ad: 'Full name', adOrnek: 'Your name',
    eposta: 'Email', epostaOrnek: 'name@email.com',
    telefon: 'Phone (optional)', telefonOrnek: '05xx xxx xx xx',
    cozum: 'Solution you need', cozumler: ['Lighting', 'Security', 'Climate', 'Energy', 'All of them'],
    mesaj: 'Your message', mesajOrnek: 'Tell us briefly about your home and needs',
    onay: 'I agree to be contacted',
    gonder: 'Send', gonderiliyor: 'Sending',
    hatalar: {
      ad: 'Enter your full name.',
      eposta: 'Enter a valid email, for example name@email.com.',
      telefon: 'Write the number as 05xx xxx xx xx or leave it empty.',
      mesaj: 'Write a message of at least 10 characters.',
      onay: 'Tick this box so we can contact you.',
    },
    basarili: 'Your message was sent. We will get back to you soon.',
    basarisiz: 'The message was not sent. Check your connection and try again, your text is still here.',
    deneme: 'Your details look right. The form is not connected to a mailbox yet, so the message was not sent.',
    bilgi: { baslik: 'Get in touch', telefon: 'Phone', eposta: 'Email', adres: 'Address', adresDeger: ['Örnek Mah. Ay Sok. No: 5', 'Istanbul'], saat: 'Working hours' },
  },
  yok: {
    title: 'Page not found | Luna Home',
    description: 'The page you are looking for was not found.',
    baslik: 'The light is off in here.',
    metin: 'The page may have moved, or it may never have existed.',
    ac: 'Turn on the light', anasayfa: 'Back to home', alt: 'A dark living room', altAcik: 'A living room with the light on',
  },
  isik: {
    title: 'Lighting | Luna Home',
    description: 'Set your home light by moon phase: five levels from new moon to full moon, one tap. Light ideas for the living room, bedroom and kitchen.',
    baslik: ['Every hour has', 'its own light.'],
    metin: 'Set the light by moon phase: five levels from new moon to full moon, one tap.',
    alt: 'A house at dusk with glowing windows',
    kadran: 'Five levels, one tap',
    sec: 'Choose the light level',
    seviyeler: [
      { ad: 'New moon', oran: 'Off', not: 'good night.', alt: 'A dark living room with the light off' },
      { ad: 'Crescent', oran: '25%', not: 'for film night.', alt: 'A living room with the lamp at 25 percent' },
      { ad: 'Half moon', oran: '50%', not: 'for winding down.', alt: 'A living room with the lamp at 50 percent' },
      { ad: 'Gibbous', oran: '75%', not: 'for an evening chat.', alt: 'A living room with the lamp at 75 percent' },
      { ad: 'Full moon', oran: '100%', not: 'when guests arrive.', alt: 'A living room with the lamp at full brightness' },
    ],
    odalar: {
      baslik: 'Which light for which room?',
      liste: [
        { ad: 'Living room', metin: 'Crescent for films, full moon for guests.', alt: 'A dim living room with a film playing' },
        { ad: 'Bedroom', metin: 'Dims by itself before you sleep.', alt: 'A bedroom with the bedside lamp on' },
        { ad: 'Kitchen', metin: 'Full brightness while you cook.', alt: 'A kitchen with two lamps above the counter' },
      ],
    },
    sorular: {
      baslik: 'Questions',
      liste: [
        { soru: 'Do the lights work without internet?', cevap: 'Yes. The wall switch and the moon dial keep working over your home network. You only need internet to control the lights from outside.' },
        { soru: 'Can I keep my current lamps?', cevap: 'Most of them. Dimmable lamps work with all five levels, others only turn on and off. We check them together during the visit.' },
        { soru: 'I rent. Can I take it with me?', cevap: 'Yes. The wireless parts come off without damaging the wall and can be set up again in your new home.' },
      ],
    },
  },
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
