import { getCollection, type CollectionEntry } from 'astro:content';

export type Kit = CollectionEntry<'kits'>;

export const getKits = async () => (await getCollection('kits')).sort((a, b) => a.data.order - b.data.order);

/** 23000 → «23 000 ₽» */
export const formatPrice = (price: number) => String(price).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽';
