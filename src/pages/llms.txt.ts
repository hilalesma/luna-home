import type { APIRoute } from 'astro';
import { metinler, yollar, type Dil } from '../i18n/metin';

export const GET: APIRoute = ({ site }) => {
  const bolum = (d: Dil) => {
    const t = metinler[d];
    const satir = (ad: string, yol: string, aciklama: string) => `- [${ad}](${new URL(yol, site)}): ${aciklama}`;
    return [
      satir(t.menu.anasayfa, yollar.anasayfa[d], t.ana.description),
      satir(t.menu.aydinlatma, yollar.aydinlatma[d], t.isik.description),
      satir(t.menu.iletisim, yollar.iletisim[d], t.form.description),
    ].join('\n');
  };
  const sss = metinler.tr.isik.sorular.liste.map((s) => `### ${s.soru}\n\n${s.cevap}`).join('\n\n');
  return new Response(`# Luna Home

> Evin ışığını ay evreleriyle (yeni ay kapalı, dolunay %100) ayarlayan akıllı ev markası için hazırlanmış Türkçe ve İngilizce web sitesi. Kurgusal bir öğrenci projesidir; telefon, e-posta ve adres örnektir.

## Sayfalar

${bolum('tr')}

## Pages in English

${bolum('en')}

## Sık sorulan sorular

${sss}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
