import { getCollection, type CollectionEntry } from 'astro:content';
import { categories } from '../data/categories';

export type Work = CollectionEntry<'works'>;

const byOrder = (a: Work, b: Work) => a.data.order - b.data.order;

/** Работы по группам, в порядке показа на главной. */
export async function getWorkGroups() {
  const works = await getCollection('works');
  return categories
    .map((c) => ({ ...c, works: works.filter((w) => w.data.category === c.id).sort(byOrder) }))
    .filter((g) => g.works.length > 0);
}

/** Характеристики для страницы работы. */
export function getSpecs({ data: d }: Work) {
  const many = (list: string[], one: string, few: string) => ({
    label: list.length > 1 ? few : one,
    value: list.join(', '),
    note: undefined,
  });
  return [
    { label: 'Масштаб', value: d.scale, note: d.scaleNote },
    { label: 'Габариты', value: d.size, note: undefined },
    { label: 'Время изготовления', value: d.duration, note: undefined },
    many(d.materials, 'Материал', 'Материалы'),
    { label: 'Техника', value: d.technique, note: undefined },
    many(d.technologies, 'Технология', 'Технологии'),
  ].filter((s) => s.value);
}

/** Жёлтая метка на карточке. Пустая, если у работы нет ни масштаба, ни срока. */
export const getBadge = ({ data: d }: Work): string | undefined =>
  d.scaleNote ? 'масштаб уточняется' : (d.scale ?? d.duration);
