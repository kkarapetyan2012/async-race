import type { CreateCarDto } from '@/types';

const CAR_BRANDS = [
  'Tesla',
  'BMW',
  'Mercedes',
  'Ford',
  'Audi',
  'Toyota',
  'Honda',
  'Nissan',
  'Porsche',
  'Ferrari',
  'Lamborghini',
  'Mazda',
];

const CAR_MODELS = [
  'Model S',
  'Mustang',
  'Civic',
  'Camry',
  '911',
  'Aventador',
  'Corolla',
  'Skyline',
  'Supra',
  'X5',
  'A4',
  'Focus',
];

function getRandomArrayItem(items: string[]) {
  const randomIndex = Math.floor(Math.random() * items.length);

  return items[randomIndex];
}

function getRandomColor() {
  const randomColor = Math.floor(Math.random() * 16777215);

  return `#${randomColor.toString(16).padStart(6, '0')}`;
}

export function generateRandomCar(): CreateCarDto {
  return {
    name: `${getRandomArrayItem(CAR_BRANDS)} ${getRandomArrayItem(CAR_MODELS)}`,
    color: getRandomColor(),
  };
}
