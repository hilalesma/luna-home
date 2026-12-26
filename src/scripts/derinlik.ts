// Farenin yerini yumuşatarak --x ve --y değişkenlerine yazar (-1 ile 1 arası). Hareketi CSS yapar.
const uygun = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)');
const sinir = (n: number) => Math.max(-1, Math.min(1, n));

/** alan: farenin izlendiği yer, oge: hareket eden parça, yayilim: 1 ise etki ögenin kenarında en yükseğe çıkar. */
export function derinlik(alan: HTMLElement, oge: HTMLElement = alan, yayilim = 1) {
  const hedef = { x: 0, y: 0 };
  const simdi = { x: 0, y: 0 };
  let kare = 0;
  const ilerle = () => {
    simdi.x += (hedef.x - simdi.x) * 0.1;
    simdi.y += (hedef.y - simdi.y) * 0.1;
    const bitti = Math.abs(hedef.x - simdi.x) + Math.abs(hedef.y - simdi.y) < 0.002;
    if (bitti) Object.assign(simdi, hedef);
    oge.style.setProperty('--x', simdi.x.toFixed(4));
    oge.style.setProperty('--y', simdi.y.toFixed(4));
    kare = bitti ? 0 : requestAnimationFrame(ilerle);
  };
  const git = (x: number, y: number) => { hedef.x = x; hedef.y = y; kare ||= requestAnimationFrame(ilerle); };
  alan.addEventListener('pointermove', (e) => {
    if (!uygun.matches) return;
    const k = oge.getBoundingClientRect();
    git(sinir((e.clientX - k.left - k.width / 2) / (k.width / 2) / yayilim), sinir((e.clientY - k.top - k.height / 2) / (k.height / 2)));
  });
  alan.addEventListener('pointerleave', () => git(0, 0));
  uygun.addEventListener('change', () => git(0, 0));
}

document.querySelectorAll<HTMLElement>('.egim').forEach((oge) => derinlik(oge));
