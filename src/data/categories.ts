// Группы работ на главной, в порядке показа.
export const categories = [
  { id: 'arhitektura', title: 'Архитектура' },
  { id: 'tehnika', title: 'Транспорт и техника' },
  { id: 'korabli', title: 'Корабли и яхты' },
  { id: 'dekor', title: 'Декор и прототипы' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];
export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];
