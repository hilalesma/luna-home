# Luna Home

Işığı ay evreleriyle ayarlanan bir akıllı ev markası için Türkçe ve İngilizce web sitesi. Web Tasarımının Temelleri dersi final projesi. Tasarımı Grafik Animasyon 1 dersi için Photoshop'ta hazırlanan PSD dosyalarına dayanır.

**Canlı adres:** https://luna-home-seven.vercel.app

## Durum

- [x] Stil rehberi, üst menü, footer, butonlar
- [x] Ana sayfa (TR / EN)
- [x] Aydınlatma sayfası (TR / EN)
- [x] İletişim sayfası ve doğrulamalı form (TR / EN)
- [ ] Formun posta kutusuna bağlanması
- [x] 404 sayfası (TR / EN)
- [x] Derinlikli salon, fareyi izleyen ışık ve kaydırma hareketleri
- [x] SEO: sitemap.xml, robots.txt, JSON-LD, llms.txt, paylaşım görselleri
- [x] Yayın (Vercel)

## Teknolojiler

- [Astro](https://astro.build) ve TypeScript
- CSS değişkenleri (`src/styles/degiskenler.css`)
- Gabarito ve Figtree fontları (SIL Open Font License)

## Kurulum

Node.js 22.23.4 veya üstü gerekir.

```sh
npm install
npm run dev
```

Site `http://localhost:4321` adresinde açılır. Yayın sürümü için `npm run build` çalıştırılır; canlı adres `SITE_URL`, formun gönderim adresi `PUBLIC_FORM_URL` ortam değişkeniyle verilir. `PUBLIC_FORM_URL` boşsa form yalnızca doğrulama yapar ve bunu ekranda söyler.

## Yapay zekâ kullanımı

Tasarım, çizimler ve kod Claude (Anthropic) yardımıyla hazırlandı. Siteye hareket eklenirken şu skill'ler kullanıldı:

- `frontend-design`: hareketin tasarım fikrine bağlanması
- `ui-review` (UXKIN): sayfaların tarayıcıda incelenmesi
- `design-review` (design-superpowers): durağan bölümlerin bulunması, sürelerin ve hareket azaltma ayarının denetlenmesi
