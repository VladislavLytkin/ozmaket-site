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
  },
  email: { text: 'o-zmodeling@mail.ru', href: 'mailto:o-zmodeling@mail.ru' },
  address: {
    text: '109651, Москва, Донецкая ул., 17',
    href: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Москва, Донецкая улица, 17'),
  },
  vk: { text: 'vk.ru/ozmaket', href: 'https://vk.ru/ozmaket' },
};

/**
 * Ссылка на профиль в MAX. Берётся в приложении: Настройки → Пригласить друзей → Скопировать ссылку,
 * начинается с https://max.ru/u/. По номеру телефона ссылку сделать нельзя.
 * Пока строка пустая, кнопки MAX не показываются, а «Заказать» ведёт на страницу контактов.
 */
export const maxLink = 'https://max.ru/u/f9LHodD0cOI7udYUF7Q9g4Vx4M1hJ2-OPqcS5iVE3x8zw6zMtCnQtpC2IMk';

/** Короткий адрес для подвала. */
export const shortAddress = 'Москва, Донецкая ул., 17';

export const nav = [
  { path: '/', title: 'Работы' },
  { path: '/uslugi/', title: 'Услуги' },
  { path: '/nabory/', title: 'Наборы для сборки' },
  { path: '/o-masterskoy/', title: 'О мастерской' },
  { path: '/kontakty/', title: 'Контакты' },
];
