// src/data/mockData.js

export const destinations = [
  { id: 1, name: 'Париж', image: '../public/images/paris.png' },
  { id: 2, name: 'Рим', image: '../public/images/rome.png' },
  { id: 3, name: 'Бали', image: '../public/images/bali.png' },
  { id: 4, name: 'Байкал', image: '../public/images/baikal.png' }
]

export const tours = [
  {
    id: 1,
    country: 'France, Paris',
    title: 'DisneyLand - экскурсии, питание, отель.',
    rating: '4.7',
    image: '../public/images/disney.png'
  },
  {
    id: 2,
    country: 'Italy, Roma',
    title: 'Coliseum - экскурсии, питание, отель.',
    rating: '4.2',
    image: '../public/images/colosseum.png'
  },
  {
    id: 3,
    country: 'Indonesia, Bali',
    title: 'Tanah-Lot - экскурсии, питание, отель.',
    rating: '5.0',
    image: '../public/images/tanah-lot.png'
  },
  {
    id: 4,
    country: 'Russia, Irkutsk',
    title: 'Olkhon - экскурсии, питание, отель.',
    rating: '4.0',
    image: '../public/images/olkhon.png'
  },
  {
    id: 5,
    country: 'China',
    title: 'The Great Wall of China - экскурсии, питание, отель.',
    rating: '4.1',
    image: '../public/images/china.png'
  },
  {
    id: 6,
    country: 'UAE, Dubai',
    title: 'Burj Khalifa - экскурсии, питание, отель.',
    rating: '4.8',
    image: '../public/images/dubai.png'
  }
]

export const airports = [
  'Россия (RU)',
  'Москва (Sheremetyevo SVO)',
  'Москва (Vnukovo VKO)',
  'Москва (Domodedovo DME)',
  'Санкт-Петербург (Пулково LED)',
  'Казань (KZN)',
  'Сочи (AER)',
  'Иркутск (IKT)'
]

export const citiesTo = [
  'Париж (CDG)',
  'Рим (FCO)',
  'Бали (DPS)',
  'Иркутск (IKT)',
  'Пекин (PEK)',
  'Дубай (DXB)',
  'Токио (HND)',
  'Бангкок (BKK)'
]

export const travelClasses = [
  'Эконом',
  'Комфорт',
  'Бизнес',
  'Первый класс'
]

export const plannerLinks = {
  'Регион': [
    'Дешевые билеты туда-обратно в Париж',
    'Билеты сюда: Канарские острова',
    'Билеты сюда: Каталония'
  ],
  'Страна': [
    'Рейсы сюда: Токио',
    'Дешевые билеты туда-обратно в Пекин',
    'Билеты сюда: Ереван'
  ],
  'Аэропорт': [
    'Билеты сюда: Бангкок',
    'Иркутск: дешевые билеты туда-обратно',
    'Рейсы сюда: Дубай'
  ],
  'Город': [
    'Дешевые билеты туда-обратно в Париж',
    'Рейсы сюда: Токио',
    'Билеты сюда: Бангкок'
  ]
}