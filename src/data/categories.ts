export type Category = {
  id: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'stationery',
    name: 'Lecture Stationery',
    image: 'https://picsum.photos/seed/campus-stationery/400/300',
  },
  {
    id: 'snacks',
    name: 'Study Snacks',
    image: 'https://picsum.photos/seed/campus-snacks/400/300',
  },
  {
    id: 'bottles',
    name: 'Hydration & Bottles',
    image: 'https://picsum.photos/seed/campus-bottles/400/300',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://picsum.photos/seed/campus-studygear/400/300',
  },
  {
    id: 'room-essentials',
    name: 'Dorm Essentials',
    image: 'https://picsum.photos/seed/campus-dorm/400/300',
  },
  {
    id: 'lab-kits',
    name: 'Lab & Exam Kits',
    image: 'https://picsum.photos/seed/campus-labkit/400/300',
  },
];
