export type Allergen = 'gluten' | 'dairy' | 'nuts' | 'shellfish' | 'soy';

export type Category = 'appetizers' | 'main-courses' | 'drinks' | 'desserts';

export interface MenuItem {
  id: string;
  name: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  price: number; // base price in MXN
  category: Category;
  image: string; // id from placeholder-images.json
  allergens: Allergen[];
}

export const menuData: MenuItem[] = [
  {
    id: 'tacos-al-pastor',
    name: { es: 'Tacos al Pastor', en: 'Al Pastor Tacos' },
    description: {
      es: 'Finas láminas de cerdo marinado en achiote, asadas en trompo vertical, servidas con piña, cebolla y cilantro.',
      en: 'Thinly sliced pork marinated in achiote, spit-grilled, served with pineapple, onion, and cilantro.'
    },
    price: 180,
    category: 'main-courses',
    image: 'tacos-al-pastor',
    allergens: ['gluten'],
  },
  {
    id: 'ceviche-acapulco',
    name: { es: 'Ceviche Acapulco', en: 'Acapulco-Style Ceviche' },
    description: {
      es: 'Pescado fresco marinado en jugo de lima, con jitomate, cebolla, cilantro y un toque de aguacate.',
      en: 'Fresh fish cured in lime juice, with tomato, onion, cilantro, and a touch of avocado.'
    },
    price: 220,
    category: 'appetizers',
    image: 'ceviche-acapulco',
    allergens: ['shellfish'],
  },
  {
    id: 'mole-poblano',
    name: { es: 'Mole Poblano de Guajolote', en: 'Turkey in Mole Poblano' },
    description: {
      es: 'Pechuga de pavo bañada en nuestro mole de la casa con más de 30 ingredientes, servido con arroz y ajonjolí tostado.',
      en: 'Turkey breast bathed in our house-made mole with over 30 ingredients, served with rice and toasted sesame seeds.'
    },
    price: 350,
    category: 'main-courses',
    image: 'mole-poblano',
    allergens: ['nuts', 'gluten'],
  },
  {
    id: 'sopa-de-tortilla',
    name: { es: 'Sopa de Tortilla', en: 'Tortilla Soup' },
    description: {
      es: 'Caldo de jitomate y chiles secos con tiras de tortilla frita, aguacate, queso fresco y crema.',
      en: 'Tomato and dried chili broth with fried tortilla strips, avocado, fresh cheese, and cream.'
    },
    price: 150,
    category: 'appetizers',
    image: 'sopa-de-tortilla',
    allergens: ['dairy', 'gluten'],
  },
  {
    id: 'churros-con-chocolate',
    name: { es: 'Churros con Chocolate', en: 'Churros with Chocolate' },
    description: {
      es: 'Churros crujientes espolvoreados con azúcar y canela, acompañados de un dip de chocolate mexicano espeso.',
      en: 'Crispy churros dusted with sugar and cinnamon, served with a thick Mexican chocolate dipping sauce.'
    },
    price: 130,
    category: 'desserts',
    image: 'churros-con-chocolate',
    allergens: ['gluten', 'dairy'],
  },
  {
    id: 'margarita-dorada',
    name: { es: 'Margarita Dorada', en: 'Golden Margarita' },
    description: {
      es: 'Nuestra margarita de autor con tequila reposado premium, Cointreau, jugo de lima fresco y un toque de néctar de agave.',
      en: 'Our signature margarita with premium reposado tequila, Cointreau, fresh lime juice, and a touch of agave nectar.'
    },
    price: 190,
    category: 'drinks',
    image: 'margarita-dorada',
    allergens: [],
  },
  {
    id: 'esquites-elegantes',
    name: { es: 'Esquites Elegantes', en: 'Elegant Corn Esquites' },
    description: {
      es: 'Granos de elote salteados con epazote y chile de árbol, servidos con mayonesa de chipotle, queso cotija y polvo de chiles.',
      en: 'Sautéed corn kernels with epazote and chile de árbol, served with chipotle mayonnaise, cotija cheese, and chili powder.'
    },
    price: 160,
    category: 'appetizers',
    image: 'esquites-elegantes',
    allergens: ['dairy'],
  },
  {
    id: 'pescado-zarandeado',
    name: { es: 'Pescado Zarandeado', en: 'Zarandeado-Style Fish' },
    description: {
      es: 'Huachinango entero marinado en una salsa de chiles y especias, asado a las brasas y servido con tortillas calientes.',
      en: 'Whole red snapper marinated in a chili and spice sauce, grilled over charcoal, and served with warm tortillas.'
    },
    price: 450,
    category: 'main-courses',
    image: 'pescado-zarandeado',
    allergens: ['gluten'],
  },
  {
    id: 'pastel-de-tres-leches',
    name: { es: 'Pastel de Tres Leches', en: 'Tres Leches Cake' },
    description: {
      es: 'Bizcocho esponjoso bañado en una mezcla de tres leches, cubierto con merengue italiano y canela.',
      en: 'Spongy cake soaked in a three-milk mixture, topped with Italian meringue and cinnamon.'
    },
    price: 140,
    category: 'desserts',
    image: 'pastel-de-tres-leches',
    allergens: ['gluten', 'dairy'],
  },
  {
    id: 'agua-de-horchata',
    name: { es: 'Agua de Horchata con Coco', en: 'Coconut Horchata' },
    description: {
      es: 'Bebida refrescante de arroz y canela con un toque de coco tostado y vainilla de Papantla.',
      en: 'Refreshing rice and cinnamon drink with a hint of toasted coconut and Papantla vanilla.'
    },
    price: 90,
    category: 'drinks',
    image: 'agua-de-horchata',
    allergens: [],
  }
];
