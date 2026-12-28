// Первый экран главной: после общего фото по очереди показываются фото этих работ.
// work — папка работы в src/content/works.
// photo — номер фото в списке photos этой работы (1 — обложка). Берите горизонтальные кадры,
//   где главное справа или по центру: слева внизу фото закрывает жёлтая плашка.
// focus — какая часть фото остаётся в кадре по высоте: 0% — верх, 50% — середина, 100% — низ.
export const heroSlides = [
  { work: 'kirov', photo: 1, focus: '50%' },
  { work: 'reka-park', photo: 2, focus: '50%' },
  { work: 'bmw', photo: 3, focus: '45%' },
  { work: 'koryavin', photo: 2, focus: '70%' },
  { work: 'davydovo', photo: 4, focus: '50%' },
  { work: 'poezd', photo: 2, focus: '50%' },
];

/** Сколько секунд показывается одно фото. */
export const heroSeconds = 6;
