// Просмотр фото на весь экран: свайп, кнопки, стрелки на клавиатуре.
const box = document.querySelector<HTMLDialogElement>('.lightbox')!;
const strip = box.querySelector<HTMLElement>('.strip')!;
const counter = box.querySelector('span')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const current = () => Math.round(strip.scrollLeft / strip.clientWidth);
const count = () => {
  counter.textContent = `${current() + 1} из ${strip.children.length}`;
};
const go = (i: number, behavior: ScrollBehavior = reduced.matches ? 'instant' : 'smooth') =>
  strip.scrollTo({ left: i * strip.clientWidth, behavior });

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery] [data-full]')];
buttons.forEach((button, i) =>
  button.addEventListener('click', () => {
    if (!strip.children.length) {
      strip.append(
        ...buttons.map((b) => {
          const img = new Image();
          img.src = b.dataset.full!;
          img.alt = b.querySelector('img')!.alt;
          return img;
        }),
      );
    }
    box.showModal();
    go(i, 'instant');
    count();
  }),
);

box.querySelector('.close')!.addEventListener('click', () => box.close());
box.querySelectorAll<HTMLElement>('[data-step]').forEach((b) =>
  b.addEventListener('click', () => go(current() + Number(b.dataset.step))),
);
strip.addEventListener('scroll', count);
box.addEventListener('keydown', (e) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step) {
    e.preventDefault();
    go(current() + step);
  }
});
