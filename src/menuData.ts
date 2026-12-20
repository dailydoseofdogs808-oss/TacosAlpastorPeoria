export const MEDIA = {
  heroTaco: '/src/assets/images/hero_taco_stack_1797803607632.jpg',
  explodedLayers: '/src/assets/images/exploded_taco_layers_1797803608090.jpg',
  consomePour: '/src/assets/images/quesabirria_consome_pour_1797803608543.jpg',
  lineupPlate: '/src/assets/images/taco_lineup_plate_1797803609230.jpg',
  birriaRamen: '/src/assets/images/birria_ramen_platter_1797803611381.jpg',
  aguasFrescas: '/src/assets/images/aguas_frescas_drinks_1797803612512.jpg',
} as const;

export const RESTAURANT = {
  name: 'Tacos Al Pastor',
  address: '8987 W Olive Ave #134, Peoria, AZ 85345',
  streetLine: '8987 W Olive Ave #134',
  cityLine: 'Peoria, AZ 85345',
  plusCode: 'HP8W+9R Peoria, Arizona',
  phoneDisplay: '(623) 419-6827',
  phoneHref: 'tel:+16234196827',
  hoursShort: 'Open · Closes 10 PM',
  priceRange: '$10–20 per person',
  priceReported: 'Reported by 77 people',
  identity: 'Latino-owned',
  rating: 4.6,
  reviewCount: 129,
  instagramUrl: 'https://www.instagram.com/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=8987+W+Olive+Ave+%23134%2C+Peoria%2C+AZ+85345',
  reviewSummary:
    'Diners praise the authentic Mexican food — especially the birria, al pastor, and carne asada tacos — along with handmade tortillas, fresh salsas, welcoming Calaveras artwork, good music, and friendly, fast service.',
} as const;

export const EXPLODED_LABELS = [
  { text: 'LIME & CILANTRO', fx: 0.585, fy: 0.145, endX: 0.72, mEndX: 0.69 },
  { text: 'HOUSE SALSA', fx: 0.625, fy: 0.325, endX: 0.72, mEndX: 0.69 },
  { text: 'BIRRIA & AL PASTOR', fx: 0.65, fy: 0.635, endX: 0.72, mEndX: 0.69 },
  { text: 'CORN TORTILLA', fx: 0.645, fy: 0.835, endX: 0.72, mEndX: 0.69 },
] as const;

export const LINEUP_TAGS = [
  { text: 'BIRRIA', x: 0.11, y: 0.435 },
  { text: 'AL PASTOR', x: 0.265, y: 0.355 },
  { text: 'CARNE ASADA', x: 0.415, y: 0.39 },
  { text: 'VAMPIRO', x: 0.565, y: 0.435 },
  { text: 'WET BURRITO', x: 0.72, y: 0.365 },
  { text: 'QUESABIRRIA', x: 0.885, y: 0.43 },
] as const;

export type MenuTab =
  | 'All'
  | 'Tacos & Vampiros'
  | 'Birria'
  | 'Burritos & Plates'
  | 'Fries & Nachos'
  | 'Breakfast & Menudo'
  | 'Keto & Sides'
  | 'Combos';

export const MENU_TABS: MenuTab[] = [
  'All',
  'Tacos & Vampiros',
  'Birria',
  'Burritos & Plates',
  'Fries & Nachos',
  'Combos',
  'Breakfast & Menudo',
  'Keto & Sides',
];

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  tab: Exclude<MenuTab, 'All'>;
  price: number;
  description?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Tacos
  {
    id: 'taco-maiz',
    name: 'Taco De Maíz',
    category: 'Tacos',
    tab: 'Tacos & Vampiros',
    price: 3.99,
    description: 'Handmade corn tortilla with choice of meat, onion, and cilantro.',
  },
  {
    id: 'taco-harina',
    name: 'Taco De Harína',
    category: 'Tacos',
    tab: 'Tacos & Vampiros',
    price: 4.99,
    description: 'Soft flour tortilla with choice of meat, onion, and cilantro.',
  },
  // Vampiros
  {
    id: 'vampiro',
    name: 'Vampiro',
    category: 'Vampiros',
    tab: 'Tacos & Vampiros',
    price: 5.99,
    description: 'Crispy tortilla with cheese, choice of meat and pico de gallo.',
  },
  // Birria
  {
    id: 'birria-taco',
    name: 'Birria Taco',
    category: 'Birria',
    tab: 'Birria',
    price: 5.0,
    description: 'Cebolla y cilantro.',
  },
  {
    id: 'birria-mulitas',
    name: 'Birria Mulitas',
    category: 'Birria',
    tab: 'Birria',
    price: 6.5,
  },
  {
    id: 'quesabirria',
    name: 'Quesabirria',
    category: 'Birria',
    tab: 'Birria',
    price: 5.99,
  },
  {
    id: 'birria-burrito',
    name: 'Birria Burrito',
    category: 'Birria',
    tab: 'Birria',
    price: 16.99,
  },
  {
    id: 'birria-nachos',
    name: 'Birria Nachos',
    category: 'Birria',
    tab: 'Birria',
    price: 16.99,
  },
  {
    id: 'birria-ramen',
    name: 'Birria Ramen',
    category: 'Birria',
    tab: 'Birria',
    price: 19.99,
  },
  // Burritos
  {
    id: 'burrito',
    name: 'Burrito',
    category: 'Burritos',
    tab: 'Burritos & Plates',
    price: 11.99,
    description: 'Choice of meat, rice and beans & pico de gallo.',
  },
  {
    id: 'super-burrito',
    name: 'Super Burrito',
    category: 'Burritos',
    tab: 'Burritos & Plates',
    price: 15.99,
    description: 'Choice of meat, rice, beans, cheese, avocado, pico de gallo, sour cream.',
  },
  {
    id: 'wet-burrito',
    name: 'Wet Burrito',
    category: 'Burritos',
    tab: 'Burritos & Plates',
    price: 13.99,
  },
  // Tortas
  {
    id: 'torta',
    name: 'Torta',
    category: 'Tortas',
    tab: 'Burritos & Plates',
    price: 11.99,
  },
  {
    id: 'torta-fries',
    name: 'Torta W Fries',
    category: 'Tortas',
    tab: 'Burritos & Plates',
    price: 14.99,
  },
  // Quesadillas
  {
    id: 'quesadilla-meat',
    name: 'Quesadilla W Meat',
    category: 'Quesadillas',
    tab: 'Burritos & Plates',
    price: 13.99,
  },
  {
    id: 'quesadilla-cheese',
    name: 'Quesadilla Cheese Only',
    category: 'Quesadillas',
    tab: 'Burritos & Plates',
    price: 7.0,
  },
  // Surf & Turf
  {
    id: 'surf-burrito',
    name: 'Surf & Turf Burrito',
    category: 'Surf & Turf',
    tab: 'Burritos & Plates',
    price: 18.5,
    description: 'Grilled shrimp & beef, rice, avocado & pico de gallo.',
  },
  {
    id: 'surf-quesadilla',
    name: 'Surf & Turf Quesadilla',
    category: 'Surf & Turf',
    tab: 'Burritos & Plates',
    price: 15.0,
  },
  {
    id: 'surf-mulita',
    name: 'Surf & Turf Mulita',
    category: 'Surf & Turf',
    tab: 'Burritos & Plates',
    price: 7.0,
  },
  // Plate
  {
    id: 'plate',
    name: 'Plate',
    category: 'Plate',
    tab: 'Burritos & Plates',
    price: 17.99,
    description: 'Choice of meat, rice and beans.',
  },
  // Fries
  {
    id: 'regular-fries',
    name: 'Regular Fries',
    category: 'Fries',
    tab: 'Fries & Nachos',
    price: 12.99,
    description: 'Nacho cheese, choice of meat, chipotle sauce & pico de gallo.',
  },
  {
    id: 'super-fries',
    name: 'Super Fries',
    category: 'Fries',
    tab: 'Fries & Nachos',
    price: 17.99,
    description: 'Nacho cheese, choice of meat, sour cream, guacamole, pico de gallo & chipotle sauce.',
  },
  {
    id: 'just-fries',
    name: 'Just Fries',
    category: 'Fries',
    tab: 'Fries & Nachos',
    price: 5.0,
  },
  // Nachos
  {
    id: 'regular-nachos',
    name: 'Regular Nachos',
    category: 'Nachos',
    tab: 'Fries & Nachos',
    price: 11.99,
    description: 'Nacho cheese, choice of meat, chipotle sauce & pico de gallo.',
  },
  {
    id: 'super-nachos',
    name: 'Super Nachos',
    category: 'Nachos',
    tab: 'Fries & Nachos',
    price: 17.99,
    description: 'Nacho cheese, choice of meat, sour cream, guacamole, pico de gallo & chipotle sauce.',
  },
  // Combos
  {
    id: 'combo-al-pastor',
    name: 'Combo 3 Tacos Al Pastor y Agua Fresca Large',
    category: 'Combo',
    tab: 'Combos',
    price: 14.99,
  },
  {
    id: 'combo-quesabirrias',
    name: 'Combo 2 Quesabirrias + Consome + Agua Fresca Large',
    category: 'Combo',
    tab: 'Combos',
    price: 14.99,
  },
  // Breakfast & Menudo
  {
    id: 'breakfast-burrito',
    name: 'Breakfast Burrito',
    category: 'Breakfast',
    tab: 'Breakfast & Menudo',
    price: 11.99,
  },
  {
    id: 'chilaquiles',
    name: 'Chilaquiles',
    category: 'Breakfast',
    tab: 'Breakfast & Menudo',
    price: 11.99,
  },
  {
    id: 'menudo',
    name: 'Menudo',
    category: 'Menudo',
    tab: 'Breakfast & Menudo',
    price: 20.0,
  },
  // Keto
  {
    id: 'keto-taco',
    name: 'Keto Taco',
    category: 'Keto',
    tab: 'Keto & Sides',
    price: 5.0,
  },
  {
    id: 'keto-quesadilla',
    name: 'Keto Quesadilla',
    category: 'Keto',
    tab: 'Keto & Sides',
    price: 15.0,
  },
  {
    id: 'keto-burrito',
    name: 'Keto Burrito',
    category: 'Keto',
    tab: 'Keto & Sides',
    price: 15.0,
  },
  // Sides
  {
    id: 'rice-sm',
    name: 'Rice Small',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 4.0,
  },
  {
    id: 'rice-lg',
    name: 'Rice Large',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 7.0,
  },
  {
    id: 'beans-sm',
    name: 'Beans Small',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 4.0,
  },
  {
    id: 'beans-lg',
    name: 'Beans Large',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 7.0,
  },
  {
    id: 'guac-sm',
    name: 'Guacamole Small',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 4.0,
  },
  {
    id: 'guac-lg',
    name: 'Guacamole Large',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 7.0,
  },
  {
    id: 'chipotle-side',
    name: 'Chipotle',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 0.5,
  },
  {
    id: 'sour-cream-side',
    name: 'Sour Cream',
    category: 'Sides',
    tab: 'Keto & Sides',
    price: 0.5,
  },
];

export interface DrinkGroup {
  title: string;
  items: { id: string; name: string; price: number }[];
}

export const DRINK_GROUPS: DrinkGroup[] = [
  {
    title: 'Aguas Frescas',
    items: [
      { id: 'agua-sm', name: 'Agua Fresca Small', price: 5.0 },
      { id: 'agua-lg', name: 'Agua Fresca Large', price: 7.0 },
    ],
  },
  {
    title: 'Mexican Soda',
    items: [
      { id: 'mex-coke', name: 'Mexican Coke', price: 4.5 },
      { id: 'sangria-senorial', name: 'Sangria Señorial', price: 4.5 },
      { id: 'sidral-mundet', name: 'Sidral Mundet', price: 4.5 },
      { id: 'mineragua', name: 'Mineragua', price: 4.5 },
    ],
  },
  {
    title: 'Bottle Water',
    items: [
      { id: 'smart-water', name: 'Smart Water', price: 4.0 },
      { id: 'fiji-water', name: 'Fiji', price: 4.0 },
    ],
  },
  {
    title: 'Can Soda',
    items: [
      { id: 'can-sprite', name: 'Sprite', price: 2.5 },
      { id: 'can-coke', name: 'Coca Cola', price: 2.5 },
      { id: 'can-coke-zero', name: 'Coca Cola No Sugar', price: 2.5 },
    ],
  },
  {
    title: 'Energizer',
    items: [
      { id: 'red-bull', name: 'Red Bull', price: 3.5 },
      { id: 'monster', name: 'Monster', price: 4.5 },
    ],
  },
];

export const JARRITOS_FLAVORS = [
  'Strawberry',
  'Grapefruit',
  'Mandarin',
  'Passion Fruit',
  'Lime',
  'Mango',
  'Pineapple',
  'Guava',
  'Watermelon',
] as const;

export const REVIEW_HIGHLIGHTS = [
  { label: 'asada tacos', count: 12 },
  { label: 'birria', count: 9 },
  { label: 'al pastor tacos', count: 3 },
  { label: 'agua fresca', count: 2 },
] as const;

export const RATING_BARS = [
  { stars: 5, pct: 80 },
  { stars: 4, pct: 11 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 2 },
  { stars: 1, pct: 3 },
] as const;

export interface GuestReview {
  name: string;
  badge: string;
  when: string;
  stars: number;
  text: string;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    name: 'Brandon Pickett',
    badge: 'Local Guide · 450 reviews · 1,970 photos',
    when: '3 weeks ago',
    stars: 5,
    text: 'The birria, asada, and pollo tacos were my favorites. All three were flavorful and well seasoned, and the corn tortillas held up pretty well. The shrimp taco was decent.',
  },
  {
    name: 'Mariah Morgan',
    badge: 'Local Guide · 23 reviews · 26 photos',
    when: '4 months ago',
    stars: 5,
    text: 'Wanted to try a new spot for some tacos and was absolutely impressed. Food was sooo good!',
  },
  {
    name: 'M. Voykin',
    badge: 'Local Guide · 91 reviews · 853 photos',
    when: '4 months ago',
    stars: 5,
    text: 'Dinner with Mrs V @ Tacos Al Pastor in Peoria, AZ. I discovered this highly rated Mexican restaurant on Google after my wife mentioned that she was craving some Mexican food. If you blink you will miss this hidden gem.',
  },
];

export const POPULAR_TIMES = [
  { label: '6a', h: 12 },
  { label: '9a', h: 28 },
  { label: '12p', h: 68 },
  { label: '3p', h: 52 },
  { label: '6p', h: 92 },
  { label: '9p', h: 58 },
] as const;

export const formatPrice = (n: number): string => `$${n.toFixed(2)}`;
