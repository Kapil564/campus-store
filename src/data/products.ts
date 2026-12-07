export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    categoryId: 'stationery',
    name: 'Spiral Lecture Notebook (A4 Ruled)',
    price: 120,
    quantity: '200 Pages',
    image: 'https://picsum.photos/seed/campus-notebook/400/300',
  },
  {
    id: 'prod-2',
    categoryId: 'stationery',
    name: 'Fine-Tip Gel Pen Pack (Blue & Black)',
    price: 85,
    quantity: 'Pack of 5',
    image: 'https://picsum.photos/seed/campus-gelpens/400/300',
  },
  {
    id: 'prod-3',
    categoryId: 'snacks',
    name: 'Roasted Almonds & Trail Mix',
    price: 110,
    quantity: '150 g Pouch',
    image: 'https://picsum.photos/seed/campus-trailmix/400/300',
  },
  {
    id: 'prod-4',
    categoryId: 'snacks',
    name: 'Dark Chocolate Oat Energy Bars',
    price: 140,
    quantity: 'Box of 4',
    image: 'https://picsum.photos/seed/campus-oatbars/400/300',
  },
  {
    id: 'prod-5',
    categoryId: 'bottles',
    name: 'Insulated Stainless Steel Flask',
    price: 499,
    quantity: '750 ml',
    image: 'https://picsum.photos/seed/campus-flask/400/300',
  },
  {
    id: 'prod-6',
    categoryId: 'bottles',
    name: 'Tritan Sipper Water Bottle',
    price: 275,
    quantity: '1 Litre',
    image: 'https://picsum.photos/seed/campus-sipper/400/300',
  },
  {
    id: 'prod-7',
    categoryId: 'study-gear',
    name: 'Foldable Aluminium Laptop Stand',
    price: 649,
    quantity: '1 Unit',
    image: 'https://picsum.photos/seed/campus-laptopstand/400/300',
  },
  {
    id: 'prod-8',
    categoryId: 'study-gear',
    name: 'Rechargeable Clip-On Desk Lamp',
    price: 420,
    quantity: '1 Unit',
    image: 'https://picsum.photos/seed/campus-desklamp/400/300',
  },
  {
    id: 'prod-9',
    categoryId: 'room-essentials',
    name: 'Under-Bed Fabric Storage Organizer',
    price: 349,
    quantity: '45 Litre',
    image: 'https://picsum.photos/seed/campus-organizer/400/300',
  },
  {
    id: 'prod-10',
    categoryId: 'room-essentials',
    name: 'Microfiber Quick-Dry Bath Towel',
    price: 299,
    quantity: '70 x 140 cm',
    image: 'https://picsum.photos/seed/campus-towel/400/300',
  },
  {
    id: 'prod-11',
    categoryId: 'lab-kits',
    name: 'Scientific Calculator (Non-Programmable)',
    price: 799,
    quantity: '1 Unit',
    image: 'https://picsum.photos/seed/campus-calculator/400/300',
  },
  {
    id: 'prod-12',
    categoryId: 'lab-kits',
    name: 'Cotton Lab Coat (Unisex Medium)',
    price: 450,
    quantity: '1 Coat',
    image: 'https://picsum.photos/seed/campus-labcoat/400/300',
  },
];
