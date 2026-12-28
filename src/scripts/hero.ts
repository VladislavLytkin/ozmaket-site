// Плавная смена фото на первом экране главной.
// Следующее фото загружается заранее, пока показывается текущее.
const box = document.querySelector<HTMLElement>('.hero-slides');
const slides = box ? [...box.querySelectorAll('img')] : [];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

if (box && slides.length > 1 && !reduced.matches) {
  const pause = Number(box.dataset.seconds || 6) * 1000;
  const fade = 1400; // как в hero.css
  let current = 0;

  const after = (i: number) => (i + 1) % slides.length;
  const preload = (img: HTMLImageElement) => {
    img.loading = 'eager';
    img.hidden = false;
  };
  const show = (next: number) => {
    const from = slides[current]!;
    from.classList.replace('on', 'prev');
    slides[next]!.classList.add('on');
    setTimeout(() => from.classList.remove('prev'), fade + 200);
    current = next;
    preload(slides[after(next)]!);
  };
  const wait = () => setTimeout(step, pause);
  const step = () => {
    // В фоновой вкладке не листаем и не грузим лишнего.
    if (document.hidden) return wait();
    const next = after(current);
    slides[next]!
      .decode()
      .then(() => show(next))
      .catch(() => slides.splice(next, 1)) // фото не загрузилось: пропускаем
      .finally(() => slides.length > 1 && wait());
  };

  preload(slides[1]!);
  requestAnimationFrame(() => box.classList.add('live'));
  wait();
}

export {};
