// Название, контакты и меню. Меняются только здесь.
// note — красная рамка «не подтверждено». Когда данные проверены, удалите строку note.
interface Contact {
  text: string;
  href: string;
  note?: string;
}

export const site = {
  name: 'OZMaket',
  title: 'Макетная мастерская OZMaket',
  description:
    'Портфолио макетной мастерской OZMaket: архитектурные макеты, макеты автомобилей, модели кораблей, декор и прототипы.',
};

export const contacts: Record<'phone' | 'email' | 'address' | 'vk', Contact> = {
  phone: {
    text: '+7 (977) 881-89-65',
    href: 'tel:+79778818965',
    note: 'Номер не подтверждён: в мобильной кнопке старого сайта указан +7 (977) 261-96-57',
  },
  email: { text: 'o-zmodeling@mail.ru', href: 'mailto:o-zmodeling@mail.ru' },
  address: {
    text: '109651, Москва, Донецкая ул., 17',
    href: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Москва, Донецкая улица, 17'),
    note: 'Адрес не подтверждён: в данных компании в Wix указан Лефортовский Вал, 14',
  },
  vk: { text: 'vk.com/3dmodelist', href: 'https://vk.com/3dmodelist' },
};

/** Короткий адрес для подвала. */
export const shortAddress = 'Москва, Донецкая ул., 17';

export const nav = [
  { path: '/', title: 'Работы' },
  { path: '/uslugi/', title: 'Услуги' },
  { path: '/o-masterskoy/', title: 'О мастерской' },
  { path: '/kontakty/', title: 'Контакты' },
];
