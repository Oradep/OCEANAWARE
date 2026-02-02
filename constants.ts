import { PollutionSpot } from './types';

export const POLLUTION_SPOTS: PollutionSpot[] = [
  {
    id: 'gpgp',
    name: 'Большое тихоокеанское пятно',
    coordinates: { lat: 35.0, lng: -140.0 },
    areaSqKm: 1600000,
    concentration: '100 кг/км²',
    description: 'Крупнейшее скопление антропогенного мусора в северной части Тихого океана. Также известно как "Восточный мусорный континент". Пятно не является сплошным островом, а представляет собой взвесь микропластика.',
    mainPollutants: ['Рыболовные сети', 'Микропластик', 'Бутылки'],
    severity: 'Экстремальный',
    composition: [
      { type: 'Мегапластик (>50см)', percentage: 53 },
      { type: 'Макропластик', percentage: 26 },
      { type: 'Мезопластик', percentage: 13 },
      { type: 'Микропластик', percentage: 8 },
    ]
  },
  {
    id: 'na',
    name: 'Северо-Атлантическое пятно',
    coordinates: { lat: 30.0, lng: -55.0 },
    areaSqKm: 400000,
    concentration: '20-50 кг/км²',
    description: 'Скопление мусора в Саргассовом море. Из-за течений пластик здесь застревает в водорослях, создавая смертельную ловушку для черепах и рыб.',
    mainPollutants: ['Упаковка', 'Промышленные гранулы'],
    severity: 'Высокий',
    composition: [
      { type: 'Полиэтилен', percentage: 60 },
      { type: 'Полипропилен', percentage: 30 },
      { type: 'Прочее', percentage: 10 },
    ]
  },
  {
    id: 'io',
    name: 'Пятно Индийского океана',
    coordinates: { lat: -25.0, lng: 80.0 },
    areaSqKm: 550000,
    concentration: 'Неизвестно',
    description: 'Менее изученное, но критически опасное пятно. В отличие от других, здесь пластик часто выбрасывается на берега Восточной Африки и островов.',
    mainPollutants: ['Бытовой мусор', 'Текстиль'],
    severity: 'Критический',
    composition: [
      { type: 'Волокна', percentage: 40 },
      { type: 'Фрагменты', percentage: 40 },
      { type: 'Пленка', percentage: 20 },
    ]
  },
  {
    id: 'sp',
    name: 'Южно-Тихоокеанское пятно',
    coordinates: { lat: -30.0, lng: -100.0 },
    areaSqKm: 2600000,
    concentration: 'Низкая плотность',
    description: 'Обнаружено недавно. Огромная территория с низкой плотностью визуального мусора, но экстремально высоким содержанием микрочастиц.',
    mainPollutants: ['Микрогранулы'],
    severity: 'Высокий',
    composition: [
      { type: 'Микропластик', percentage: 94 },
      { type: 'Крупный мусор', percentage: 6 },
    ]
  },
  {
    id: 'sa',
    name: 'Южно-Атлантическое пятно',
    coordinates: { lat: -28.0, lng: -10.0 },
    areaSqKm: 300000,
    concentration: 'Быстро растет',
    description: 'Наименьшее из пяти основных мусорных пятен, но быстрорастущее из-за развития промышленности в Южной Америке и Африке.',
    mainPollutants: ['Бутылки', 'Пакеты'],
    severity: 'Высокий',
    composition: [
      { type: 'ПЭТ', percentage: 50 },
      { type: 'ПНД', percentage: 30 },
      { type: 'Прочее', percentage: 20 },
    ]
  }
];