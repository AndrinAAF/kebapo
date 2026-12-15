export const MENU_CATEGORIES = [
  'Alle',
  'Döner & Dürüm',
  'Sparmenüs',
  'Pide & Lahmacun',
  'Pizza',
  'Burger & Snacks',
  'Getränke & Dessert',
];

export const MENU_ITEMS = [
  { category: 'Döner & Dürüm', name: 'Döner im Taschenbrot', price: '11.00' },
  { category: 'Döner & Dürüm', name: 'Dürüm', price: '12.00' },
  { category: 'Döner & Dürüm', name: 'XXL Döner', price: '15.00' },
  { category: 'Döner & Dürüm', name: 'XXL Dürüm', price: '16.00' },
  { category: 'Döner & Dürüm', name: 'Döner Box', price: '12.00' },
  { category: 'Döner & Dürüm', name: 'Döner Teller mit Pommes', price: '19.00' },
  { category: 'Döner & Dürüm', name: 'Falafel im Taschenbrot', price: '10.00' },
  { category: 'Döner & Dürüm', name: 'Falafel Dürüm', price: '11.00' },
  { category: 'Sparmenüs', name: 'Döner Menü', price: '16.00' },
  { category: 'Sparmenüs', name: 'Dürüm Menü', price: '17.00' },
  { category: 'Sparmenüs', name: 'XXL Döner Menü', price: '20.00' },
  { category: 'Pide & Lahmacun', name: 'Pide mit Käse', price: '13.00' },
  { category: 'Pide & Lahmacun', name: 'Pide mit Hackfleisch', price: '15.00' },
  { category: 'Pide & Lahmacun', name: 'Pide mit Sucuk', price: '15.00' },
  { category: 'Pide & Lahmacun', name: 'Pide mit Dönerfleisch', price: '16.00' },
  { category: 'Pide & Lahmacun', name: 'Lahmacun', price: '10.00' },
  { category: 'Pide & Lahmacun', name: 'Lahmacun mit Dönerfleisch', price: '14.00' },
  { category: 'Pizza', name: 'Margherita', price: '12.00' },
  { category: 'Pizza', name: 'Salami', price: '15.00' },
  { category: 'Pizza', name: 'Prosciutto', price: '15.00' },
  { category: 'Pizza', name: 'Funghi', price: '14.00' },
  { category: 'Pizza', name: 'Sucuk', price: '16.00' },
  { category: 'Pizza', name: 'Kebab Pizza', price: '17.00' },
  { category: 'Pizza', name: 'KEBAPO Spezial', price: '19.00' },
  { category: 'Burger & Snacks', name: 'Hamburger', price: '10.00' },
  { category: 'Burger & Snacks', name: 'Cheeseburger', price: '11.00' },
  { category: 'Burger & Snacks', name: 'Double Cheeseburger', price: '15.00' },
  { category: 'Burger & Snacks', name: 'Chicken Burger', price: '11.00' },
  { category: 'Burger & Snacks', name: 'Chicken Nuggets (6 Stk.)', price: '8.00' },
  { category: 'Burger & Snacks', name: 'Pommes klein', price: '5.00' },
  { category: 'Burger & Snacks', name: 'Pommes gross', price: '8.00' },
  { category: 'Getränke & Dessert', name: 'Coca-Cola', price: '3.50' },
  { category: 'Getränke & Dessert', name: 'Fanta', price: '3.50' },
  { category: 'Getränke & Dessert', name: 'Sprite', price: '3.50' },
  { category: 'Getränke & Dessert', name: 'Ice Tea', price: '3.50' },
  { category: 'Getränke & Dessert', name: 'Ayran', price: '3.00' },
  { category: 'Getränke & Dessert', name: 'Mineralwasser', price: '3.00' },
  { category: 'Getränke & Dessert', name: 'Red Bull', price: '4.50' },
  { category: 'Getränke & Dessert', name: 'Baklava', price: '5.00' },
];

export const MENU_POSTERS = [
  {
    id: 0,
    label: 'Döner & Menüs',
    src: '/images/menu-poster-1.jpg',
    alt: 'Menükarte Döner und Sparmenüs',
  },
  {
    id: 1,
    label: 'Pide & Pizza',
    src: '/images/menu-poster-2.jpg',
    alt: 'Menükarte Pide und Pizza',
  },
  {
    id: 2,
    label: 'Eröffnung & weitere Preise',
    src: '/images/menu-poster-3.jpg',
    alt: 'Historisches Eröffnungsplakat mit Burger- und Getränkepreisen',
  },
];

export const TEAM_MEMBERS = Array.from({ length: 9 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    number: num,
    role: 'KEBAPO TEAM',
    src: `/images/team-${num}.webp`,
    alt: `KEBAPO-Team: Porträt ${i + 1}`,
  };
});
