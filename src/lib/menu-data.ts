export type Allergen = 'gluten' | 'dairy' | 'nuts' | 'shellfish' | 'soy';

export type Category = 'appetizers' | 'main-courses' | 'drinks' | 'desserts';

export interface MenuItem {
  id: string;
  name: {
    es: string;
    en: string;
    pt: string;
    fr: string;
    zh: string;
    ru: string;
    ko: string;
  };
  description: {
    es: string;
    en: string;
    pt: string;
    fr: string;
    zh: string;
    ru: string;
    ko: string;
  };
  price: number; // base price in MXN
  category: Category;
  image: string; // id from placeholder-images.json
  allergens: Allergen[];
}

export const menuData: MenuItem[] = [
  {
    id: 'tacos-al-pastor',
    name: { 
      es: 'Tacos al Pastor', 
      en: 'Al Pastor Tacos',
      pt: 'Tacos Al Pastor',
      fr: 'Tacos Al Pastor',
      zh: '牧师玉米饼',
      ru: 'Такос аль Пастор',
      ko: '타코 알 파스토르'
    },
    description: {
      es: 'Finas láminas de cerdo marinado en achiote, asadas en trompo vertical, servidas con piña, cebolla y cilantro.',
      en: 'Thinly sliced pork marinated in achiote, spit-grilled, served with pineapple, onion, and cilantro.',
      pt: 'Fatias finas de porco marinado em achiote, grelhadas no espeto, servidas com abacaxi, cebola e coentro.',
      fr: 'Fines tranches de porc mariné à l\'achiote, grillées à la broche, servies avec ananas, oignon et coriandre.',
      zh: '用胭脂树红腌制的薄猪肉片，垂直烤制，配以菠萝、洋葱和香菜。',
      ru: 'Тонко нарезанная свинина, маринованная в аннато, приготовленная на вертеле, подается с ананасом, луком и кинзой.',
      ko: '아치오테에 재운 얇게 썬 돼지고기를 꼬치에 구워 파인애플, 양파, 고수와 함께 제공합니다.'
    },
    price: 180,
    category: 'main-courses',
    image: 'tacos-al-pastor',
    allergens: ['gluten'],
  },
  {
    id: 'ceviche-acapulco',
    name: { 
      es: 'Ceviche Acapulco', 
      en: 'Acapulco-Style Ceviche',
      pt: 'Ceviche Estilo Acapulco',
      fr: 'Ceviche Façon Acapulco',
      zh: '阿卡普尔科式酸橘汁腌鱼',
      ru: 'Севиче в стиле Акапулько',
      ko: '아카풀코 스타일 세비체'
    },
    description: {
      es: 'Pescado fresco marinado en jugo de lima, con jitomate, cebolla, cilantro y un toque de aguacate.',
      en: 'Fresh fish cured in lime juice, with tomato, onion, cilantro, and a touch of avocado.',
      pt: 'Peixe fresco curado em suco de limão, com tomate, cebola, coentro e um toque de abacate.',
      fr: 'Poisson frais mariné au jus de citron vert, avec tomate, oignon, coriandre et une touche d\'avocat.',
      zh: '新鲜的鱼肉用青柠汁腌制，配以番茄、洋葱、香菜和少许牛油果。',
      ru: 'Свежая рыба, маринованная в соке лайма, с помидорами, луком, кинзой и ноткой авокадо.',
      ko: '신선한 생선을 라임 주스에 절여 토마토, 양파, 고수, 아보카도를 곁들였습니다.'
    },
    price: 220,
    category: 'appetizers',
    image: 'ceviche-acapulco',
    allergens: ['shellfish'],
  },
  {
    id: 'mole-poblano',
    name: { 
      es: 'Mole Poblano de Guajolote', 
      en: 'Turkey in Mole Poblano',
      pt: 'Peru em Mole Poblano',
      fr: 'Dinde au Mole Poblano',
      zh: '波布拉诺火鸡',
      ru: 'Индейка в соусе Моле Поблано',
      ko: '몰레 포블라노 칠면조'
    },
    description: {
      es: 'Pechuga de pavo bañada en nuestro mole de la casa con más de 30 ingredientes, servido con arroz y ajonjolí tostado.',
      en: 'Turkey breast bathed in our house-made mole with over 30 ingredients, served with rice and toasted sesame seeds.',
      pt: 'Peito de peru banhado em nosso mole caseiro com mais de 30 ingredientes, servido com arroz e gergelim torrado.',
      fr: 'Poitrine de dinde nappée de notre mole maison avec plus de 30 ingrédients, servie avec du riz et des graines de sésame grillées.',
      zh: '火鸡胸肉浸在我们自制的酱汁中，该酱汁包含30多种成分，配以米饭和烤芝麻。',
      ru: 'Грудка индейки в нашем домашнем соусе моле из более чем 30 ингредиентов, подается с рисом и поджаренным кунжутом.',
      ko: '30가지 이상의 재료로 만든 하우스 메이드 몰레 소스를 곁들인 칠면조 가슴살, 밥과 구운 참깨와 함께 제공됩니다.'
    },
    price: 350,
    category: 'main-courses',
    image: 'mole-poblano',
    allergens: ['nuts', 'gluten'],
  },
  {
    id: 'sopa-de-tortilla',
    name: { 
      es: 'Sopa de Tortilla', 
      en: 'Tortilla Soup',
      pt: 'Sopa de Tortilha',
      fr: 'Soupe de Tortilla',
      zh: '玉米饼汤',
      ru: 'Суп из тортильи',
      ko: '토르티야 수프'
    },
    description: {
      es: 'Caldo de jitomate y chiles secos con tiras de tortilla frita, aguacate, queso fresco y crema.',
      en: 'Tomato and dried chili broth with fried tortilla strips, avocado, fresh cheese, and cream.',
      pt: 'Caldo de tomate e pimenta seca com tiras de tortilha frita, abacate, queijo fresco e creme.',
      fr: 'Bouillon de tomates et de piments séchés avec des lanières de tortilla frites, de l\'avocat, du fromage frais et de la crème.',
      zh: '番茄和干辣椒汤，配以炸玉米饼条、牛油果、新鲜奶酪和奶油。',
      ru: 'Томатный бульон с сушеными чили, с жареными полосками тортильи, авокадо, свежим сыром и сливками.',
      ko: '토마토와 말린 칠리 국물에 튀긴 토르티야 스트립, 아보카도, 신선한 치즈, 크림을 곁들였습니다.'
    },
    price: 150,
    category: 'appetizers',
    image: 'sopa-de-tortilla',
    allergens: ['dairy', 'gluten'],
  },
  {
    id: 'churros-con-chocolate',
    name: { 
      es: 'Churros con Chocolate', 
      en: 'Churros with Chocolate',
      pt: 'Churros com Chocolate',
      fr: 'Churros au Chocolat',
      zh: '油条配巧克力',
      ru: 'Чуррос с шоколадом',
      ko: '초콜릿을 곁들인 츄러스'
    },
    description: {
      es: 'Churros crujientes espolvoreados con azúcar y canela, acompañados de un dip de chocolate mexicano espeso.',
      en: 'Crispy churros dusted with sugar and cinnamon, served with a thick Mexican chocolate dipping sauce.',
      pt: 'Churros crocantes polvilhados com açúcar e canela, servidos com um espesso molho de chocolate mexicano.',
      fr: 'Churros croustillants saupoudrés de sucre et de cannelle, servis avec une sauce épaisse au chocolat mexicain.',
      zh: '酥脆的油条撒上糖和肉桂，配以浓稠的墨西哥巧克力酱。',
      ru: 'Хрустящие чуррос, посыпанные сахаром и корицей, подаются с густым мексиканским шоколадным соусом.',
      ko: '설탕과 계피를 뿌린 바삭한 츄러스, 진한 멕시코 초콜릿 디핑 소스와 함께 제공됩니다.'
    },
    price: 130,
    category: 'desserts',
    image: 'churros-con-chocolate',
    allergens: ['gluten', 'dairy'],
  },
  {
    id: 'margarita-dorada',
    name: { 
      es: 'Margarita Dorada', 
      en: 'Golden Margarita',
      pt: 'Margarita Dourada',
      fr: 'Margarita Dorée',
      zh: '金色玛格丽特',
      ru: 'Золотая Маргарита',
      ko: '골든 마가리타'
    },
    description: {
      es: 'Nuestra margarita de autor con tequila reposado premium, Cointreau, jugo de lima fresco y un toque de néctar de agave.',
      en: 'Our signature margarita with premium reposado tequila, Cointreau, fresh lime juice, and a touch of agave nectar.',
      pt: 'Nossa margarita exclusiva com tequila reposado premium, Cointreau, suco de limão fresco e um toque de néctar de agave.',
      fr: 'Notre margarita signature avec de la tequila reposado premium, du Cointreau, du jus de citron vert frais et une touche de nectar d\'agave.',
      zh: '我们的招牌玛格丽特，采用优质陈年龙舌兰酒、君度酒、鲜榨青柠汁和少许龙舌兰花蜜调制而成。',
      ru: 'Наш фирменный коктейль "Маргарита" с премиальной текилой репосадо, Куантро, свежевыжатым соком лайма и ноткой нектара агавы.',
      ko: '프리미엄 레포사도 데킬라, 코앵트로, 신선한 라임 주스, 아가베 넥타르를 가미한 시그니처 마가리타.'
    },
    price: 190,
    category: 'drinks',
    image: 'margarita-dorada',
    allergens: [],
  },
  {
    id: 'esquites-elegantes',
    name: { 
      es: 'Esquites Elegantes', 
      en: 'Elegant Corn Esquites',
      pt: 'Esquites Elegantes de Milho',
      fr: 'Esquites de Maïs Élégants',
      zh: '优雅的玉米沙拉',
      ru: 'Элегантные Эскитес из Кукурузы',
      ko: '엘레강트 옥수수 에스키테스'
    },
    description: {
      es: 'Granos de elote salteados con epazote y chile de árbol, servidos con mayonesa de chipotle, queso cotija y polvo de chiles.',
      en: 'Sautéed corn kernels with epazote and chile de árbol, served with chipotle mayonnaise, cotija cheese, and chili powder.',
      pt: 'Grãos de milho salteados com epazote e pimenta de árbol, servidos com maionese de chipotle, queijo cotija e pimenta em pó.',
      fr: 'Grains de maïs sautés à l\'épazote et au piment de árbol, servis avec une mayonnaise au chipotle, du fromage cotija et de la poudre de piment.',
      zh: '用土荆芥和树辣椒炒制的玉米粒，配以墨西哥辣椒蛋黄酱、科蒂哈奶酪和辣椒粉。',
      ru: 'Обжаренные зерна кукурузы с эпазоте и чили де арболь, подаются с майонезом из чипотле, сыром котиха и порошком чили.',
      ko: '에파조테와 칠리 데 아르볼과 함께 볶은 옥수수 알갱이, 치폴레 마요네즈, 코티하 치즈, 칠리 파우더와 함께 제공됩니다.'
    },
    price: 160,
    category: 'appetizers',
    image: 'esquites-elegantes',
    allergens: ['dairy'],
  },
  {
    id: 'pescado-zarandeado',
    name: { 
      es: 'Pescado Zarandeado', 
      en: 'Zarandeado-Style Fish',
      pt: 'Peixe Estilo Zarandeado',
      fr: 'Poisson Façon Zarandeado',
      zh: '萨兰迪亚多式烤鱼',
      ru: 'Рыба в стиле Сарандеадо',
      ko: '사란데아도 스타일 생선'
    },
    description: {
      es: 'Huachinango entero marinado en una salsa de chiles y especias, asado a las brasas y servido con tortillas calientes.',
      en: 'Whole red snapper marinated in a chili and spice sauce, grilled over charcoal, and served with warm tortillas.',
      pt: 'Pargo inteiro marinado em molho de pimenta e especiarias, grelhado no carvão e servido com tortilhas quentes.',
      fr: 'Vivaneau entier mariné dans une sauce aux piments et aux épices, grillé au charbon de bois et servi avec des tortillas chaudes.',
      zh: '整条红鲷鱼用辣椒和香料酱腌制，在炭火上烤熟，配以热玉米饼。',
      ru: 'Целый красный окунь, маринованный в соусе из чили и специй, приготовленный на углях и поданный с теплыми тортильями.',
      ko: '칠리와 향신료 소스에 재운 통붉돔을 숯불에 구워 따뜻한 토르티야와 함께 제공합니다.'
    },
    price: 450,
    category: 'main-courses',
    image: 'pescado-zarandeado',
    allergens: ['gluten'],
  },
  {
    id: 'pastel-de-tres-leches',
    name: { 
      es: 'Pastel de Tres Leches', 
      en: 'Tres Leches Cake',
      pt: 'Bolo Tres Leches',
      fr: 'Gâteau Tres Leches',
      zh: '三奶蛋糕',
      ru: 'Торт "Три молока"',
      ko: '트레스 레체스 케이크'
    },
    description: {
      es: 'Bizcocho esponjoso bañado en una mezcla de tres leches, cubierto con merengue italiano y canela.',
      en: 'Spongy cake soaked in a three-milk mixture, topped with Italian meringue and cinnamon.',
      pt: 'Bolo esponjoso embebido em uma mistura de três leites, coberto com merengue italiano e canela.',
      fr: 'Gâteau éponge imbibé d\'un mélange de trois laits, garni de meringue italienne et de cannelle.',
      zh: '浸泡在三种牛奶混合物中的海绵蛋糕，上面覆盖着意大利蛋白酥和肉桂。',
      ru: 'Бисквит, пропитанный смесью из трех видов молока, покрытый итальянской меренгой и корицей.',
      ko: '세 가지 우유 혼합물에 적신 스폰지 케이크, 이탈리안 머랭과 계피를 얹었습니다.'
    },
    price: 140,
    category: 'desserts',
    image: 'pastel-de-tres-leches',
    allergens: ['gluten', 'dairy'],
  },
  {
    id: 'agua-de-horchata',
    name: { 
      es: 'Agua de Horchata con Coco', 
      en: 'Coconut Horchata',
      pt: 'Horchata de Coco',
      fr: 'Horchata à la Noix de Coco',
      zh: '椰子欧洽塔',
      ru: 'Кокосовая Орчата',
      ko: '코코넛 오르차타'
    },
    description: {
      es: 'Bebida refrescante de arroz y canela con un toque de coco tostado y vainilla de Papantla.',
      en: 'Refreshing rice and cinnamon drink with a hint of toasted coconut and Papantla vanilla.',
      pt: 'Bebida refrescante de arroz e canela com um toque de coco torrado e baunilha de Papantla.',
      fr: 'Boisson rafraîchissante à base de riz et de cannelle avec une touche de noix de coco grillée et de vanille de Papantla.',
      zh: '清爽的米肉桂饮料，带有烤椰子和巴潘特拉香草的味道。',
      ru: 'Освежающий напиток из риса и корицы с ноткой поджаренного кокоса и ванили из Папантлы.',
      ko: '구운 코코넛과 파판틀라 바닐라 향이 가미된 상쾌한 쌀과 계피 음료.'
    },
    price: 90,
    category: 'drinks',
    image: 'agua-de-horchata',
    allergens: [],
  }
];
