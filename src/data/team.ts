import type { ImageMetadata } from 'astro';
import grehovodov from '../assets/team/grehovodov.jpg';
import kravchuk from '../assets/team/kravchuk.jpg';
import tsoy from '../assets/team/tsoy.jpg';
import ushakova from '../assets/team/ushakova.jpg';

export const team: { name: string; role: string; photo: ImageMetadata }[] = [
  { name: 'Андрей Кравчук', role: 'Руководитель мастерской, оператор станков с ЧПУ.', photo: kravchuk },
  { name: 'Екатерина Ушакова', role: 'SMM-специалист, дизайнер. Участвует в эстетическом оформлении макетов.', photo: ushakova },
  { name: 'Андрей Греховодов', role: 'Дизайнер, формовщик. Мастер по 3D-моделированию и формовке стеклопластика.', photo: grehovodov },
  { name: 'Артём Цой', role: 'Мастер аэрографии. Участвует в покраске изделий.', photo: tsoy },
];
