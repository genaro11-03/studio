export type Allergen = 'gluten' | 'dairy' | 'nuts' | 'shellfish' | 'soy';

export type Category = 'ceviches' | 'aguachiles' | 'cocteles' | 'molcajetes' | 'botana' | 'torres' | 'extras' | 'bebidas' | 'especialidades';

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

const desc = {
    cevichePescado: {
      es: 'Fresco pescado marinado en jugo de cítricos.',
      en: 'Fresh fish marinated in citrus juice.',
      pt: 'Peixe fresco marinado em suco de cítricos.',
      fr: 'Poisson frais mariné dans du jus d\'agrumes.',
      zh: '新鲜的鱼浸泡在柑橘汁中。',
      ru: 'Свежая рыба, маринованная в цитрусовом соке.',
      ko: '신선한 생선을 감귤 주스에 절인 것.'
    },
    cevicheCamaronCocido: {
        es: 'Camarones cocidos y marinados.',
        en: 'Cooked and marinated shrimp.',
        pt: 'Camarão cozido e marinado.',
        fr: 'Crevettes cuites et marinées.',
        zh: '煮熟和腌制的虾。',
        ru: 'Вареные и маринованные креветки.',
        ko: '익혀서 절인 새우.'
    },
    cevicheCamaronCrudo: {
        es: 'Camarones crudos frescos en una marinada picante.',
        en: 'Fresh raw shrimp in a zesty marinade.',
        pt: 'Camarão cru fresco em uma marinada picante.',
        fr: 'Crevettes crues fraîches dans une marinade relevée.',
        zh: '新鲜生虾配以辛辣腌料。',
        ru: 'Свежие сырые креветки в пикантном маринаде.',
        ko: '상큼한 마리네이드에 담긴 신선한 생새우.'
    },
    cevicheMixto: {
        es: 'Una mezcla de camarón y pescado.',
        en: 'A mix of shrimp and fish.',
        pt: 'Uma mistura de camarão e peixe.',
        fr: 'Un mélange de crevettes et de poisson.',
        zh: '虾和鱼的混合物。',
        ru: 'Смесь креветок и рыбы.',
        ko: '새우와 생선 믹스.'
    },
    cevichePulpo: {
        es: 'Pulpo tierno en una marinada de cítricos.',
        en: 'Tender octopus in a citrus marinade.',
        pt: 'Polvo macio em marinada de citrinos.',
        fr: 'Poulpe tendre dans une marinade d\'agrumes.',
        zh: '柑橘腌料中的嫩章鱼。',
        ru: 'Нежный осьминог в цитрусовом маринаде.',
        ko: '감귤 마리네이드에 담긴 부드러운 문어.'
    },
    cevicheEspecial: {
        es: 'Pescado, camarón cocido, camarón crudo y pulpo.',
        en: 'Fish, cooked shrimp, raw shrimp, and octopus.',
        pt: 'Peixe, camarão cozido, camarão cru e polvo.',
        fr: 'Poisson, crevettes cuites, crevettes crues et poulpe.',
        zh: '鱼，熟虾，生虾和章鱼。',
        ru: 'Рыба, вареные креветки, сырые креветки и осьминог.',
        ko: '생선, 익힌 새우, 생새우, 문어.'
    },
    cevicheMitotero: {
        es: 'Camarón cocido, crudo, pulpo y callo.',
        en: 'Cooked shrimp, raw shrimp, octopus, and scallops.',
        pt: 'Camarão cozido, cru, polvo e vieiras.',
        fr: 'Crevettes cuites, crues, poulpe et pétoncles.',
        zh: '熟虾、生虾、章鱼和扇贝。',
        ru: 'Вареные креветки, сырые креветки, осьминог и гребешки.',
        ko: '익힌 새우, 생새우, 문어, 가리비.'
    },
    cevicheCallo: {
        es: 'Callo de hacha fresco y delicioso.',
        en: 'Fresh and delicious scallops.',
        pt: 'Vieiras frescas e deliciosas.',
        fr: 'Pétoncles frais et délicieux.',
        zh: '新鲜美味的扇贝。',
        ru: 'Свежие и вкусные гребешки.',
        ko: '신선하고 맛있는 가리비.'
    },
    aguachileVerde: {
        es: 'Camarones en una salsa picante de chile verde y lima.',
        en: 'Shrimp in a spicy green chili and lime sauce.',
        pt: 'Camarão em molho picante de pimenta verde e limão.',
        fr: 'Crevettes dans une sauce épicée au piment vert et au citron vert.',
        zh: '虾仁配辣青辣椒和青柠酱。',
        ru: 'Креветки в остром соусе из зеленого чили и лайма.',
        ko: '매콤한 녹색 칠리와 라임 소스를 곁들인 새우.'
    },
    aguachileRojo: {
        es: 'Camarones en una salsa de chile rojo y lima.',
        en: 'Shrimp in a red chili and lime sauce.',
        pt: 'Camarão em molho de pimenta vermelha e limão.',
        fr: 'Crevettes dans une sauce au piment rouge et au citron vert.',
        zh: '虾仁配红辣椒和青柠酱。',
        ru: 'Креветки в соусе из красного чили и лайма.',
        ko: '붉은 칠리와 라임 소스를 곁들인 새우.'
    },
    aguachileNegro: {
        es: 'Camarones en una salsa oscura y picante a base de chiles y soya.',
        en: 'Shrimp in a dark, spicy sauce made with chilies and soy.',
        pt: 'Camarão em um molho escuro e picante feito com pimentas e soja.',
        fr: 'Crevettes dans une sauce foncée et épicée à base de piments et de soja.',
        zh: '用辣椒和酱油制成的深色辣酱虾。',
        ru: 'Креветки в темном, остром соусе из чили и сои.',
        ko: '고추와 간장으로 만든 어둡고 매콤한 소스를 곁들인 새우.'
    },
    aguachileMango: {
        es: 'Una mezcla tropical de mango dulce y chiles picantes.',
        en: 'A tropical mix of sweet mango and spicy chilies.',
        pt: 'Uma mistura tropical de manga doce e pimentas picantes.',
        fr: 'Un mélange tropical de mangue douce et de piments épicés.',
        zh: '甜芒果和辣辣椒的热带混合物。',
        ru: 'Тропическая смесь сладкого манго и острого чили.',
        ko: '달콤한 망고와 매콤한 칠리의 열대 믹스.'
    },
    aguachileChiltepin: {
        es: 'Con el sabor único y picante del chile chiltepín.',
        en: 'With the unique and spicy flavor of chiltepin chili.',
        pt: 'Com o sabor único e picante da pimenta chiltepin.',
        fr: 'Avec la saveur unique et épicée du piment chiltepin.',
        zh: '具有奇特辣椒的独特辛辣风味。',
        ru: 'С уникальным и пряным вкусом чили чильтепин.',
        ko: '칠테핀 칠리의 독특하고 매콤한 맛.'
    },
    aguachileMixto: {
        es: 'Una variedad de nuestros mejores aguachiles.',
        en: 'A variety of our best aguachiles.',
        pt: 'Uma variedade de nossos melhores aguachiles.',
        fr: 'Une variété de nos meilleurs aguachiles.',
        zh: '我们最好的各种水上辣椒。',
        ru: 'Разнообразие наших лучших агуачилес.',
        ko: '최고의 아과칠리 모음.'
    },
    coctelCamaron: {
        es: 'Clásico cóctel de camarón con salsa de tomate y aguacate.',
        en: 'Classic shrimp cocktail with tomato sauce and avocado.',
        pt: 'Coquetel clássico de camarão com molho de tomate e abacate.',
        fr: 'Cocktail de crevettes classique avec sauce tomate et avocat.',
        zh: '经典的虾鸡尾酒配番茄酱和鳄梨。',
        ru: 'Классический креветочный коктейль с томатным соусом и авокадо.',
        ko: '토마토 소스와 아보카도를 곁들인 클래식 새우 칵테일.'
    },
    coctelCamaronPulpo: {
        es: 'La combinación perfecta de camarón y pulpo.',
        en: 'The perfect combination of shrimp and octopus.',
        pt: 'A combinação perfeita de camarão e polvo.',
        fr: 'La combinaison parfaite de crevettes et de poulpe.',
        zh: '虾和章鱼的完美结合。',
        ru: 'Идеальное сочетание креветок и осьминога.',
        ko: '새우와 문어의 완벽한 조화.'
    },
    campechana: {
        es: 'Camarón cocido, crudo, pulpo y ostión.',
        en: 'Cooked shrimp, raw shrimp, octopus, and oyster.',
        pt: 'Camarão cozido, cru, polvo e ostra.',
        fr: 'Crevettes cuites, crues, poulpe et huître.',
        zh: '熟虾、生虾、章鱼和牡蛎。',
        ru: 'Вареные креветки, сырые креветки, осьминог и устрица.',
        ko: '익힌 새우, 생새우, 문어, 굴.'
    },
    molcajete: {
        es: 'Camarón cocido, crudo, pulpo, callo de hacha y aguacate.',
        en: 'Cooked shrimp, raw shrimp, octopus, scallops, and avocado.',
        pt: 'Camarão cozido, cru, polvo, vieiras e abacate.',
        fr: 'Crevettes cuites, crues, poulpe, pétoncles et avocat.',
        zh: '熟虾、生虾、章鱼、扇贝和鳄梨。',
        ru: 'Вареные креветки, сырые креветки, осьминог, гребешки и авокадо.',
        ko: '익힌 새우, 생새우, 문어, 가리비, 아보카도.'
    },
    botana: {
        es: 'Camarón cocido, crudo, pulpo, callo de hacha y pepino.',
        en: 'Cooked shrimp, raw shrimp, octopus, scallops, and cucumber.',
        pt: 'Camarão cozido, cru, polvo, vieiras e pepino.',
        fr: 'Crevettes cuites, crues, poulpe, pétoncles et concombre.',
        zh: '熟虾、生虾、章鱼、扇贝和黄瓜。',
        ru: 'Вареные креветки, сырые креветки, осьминог, гребешки и огурец.',
        ko: '익힌 새우, 생새우, 문어, 가리비, 오이.'
    },
    torreMariscos: {
        es: 'Capas de ceviche de pescado, camarón, pulpo y callo.',
        en: 'Layers of fish ceviche, shrimp, octopus, and scallops.',
        pt: 'Camadas de ceviche de peixe, camarão, polvo e vieiras.',
        fr: 'Couches de ceviche de poisson, crevettes, poulpe et pétoncles.',
        zh: '一层层的鱼酸橘汁腌鱼，虾，章鱼和扇贝。',
        ru: 'Слои севиче из рыбы, креветок, осьминога и гребешков.',
        ko: '생선 세비체, 새우, 문어, 가리비 층.'
    },
    tostada: {
      es: 'Tostada crujiente con los ingredientes más frescos.',
      en: 'Crispy tostada with the freshest ingredients.',
      pt: 'Tostada crocante com os ingredientes mais frescos.',
      fr: 'Tostada croustillante avec les ingrédients les plus frais.',
      zh: '香脆的玉米饼配上最新鲜的食材。',
      ru: 'Хрустящая тостада со свежайшими ингредиентами.',
      ko: '가장 신선한 재료로 만든 바삭한 토스타다.'
    },
    tostadaCulichi: {
      es: 'Preparada con camarón cocido, crudo, pulpo y callo.',
      en: 'Prepared with cooked shrimp, raw shrimp, octopus and scallops.',
      pt: 'Preparado com camarão cozido, cru, polvo e vieiras.',
      fr: 'Préparé avec des crevettes cuites, des crevettes crues, du poulpe et des pétoncles.',
      zh: '用熟虾、生虾、章鱼和扇贝制成。',
      ru: 'Приготовлено из вареных креветок, сырых креветок, осьминога и гребешков.',
      ko: '익힌 새우, 생 새우, 문어, 가리비로 준비합니다.'
    },
    vasoLoco: {
        es: 'Camarón cocido, crudo, pulpo, callo, pepino, cebolla y salsas negras.',
        en: 'Cooked shrimp, raw shrimp, octopus, scallops, cucumber, onion and black sauces.',
        pt: 'Camarão cozido, cru, polvo, vieiras, pepino, cebola e molhos pretos.',
        fr: 'Crevettes cuites, crues, poulpe, pétoncles, concombre, oignon et sauces noires.',
        zh: '熟虾、生虾、章鱼、扇贝、黄瓜、洋葱和黑酱。',
        ru: 'Вареные креветки, сырые креветки, осьминог, гребешки, огурец, лук и черные соусы.',
        ko: '익힌 새우, 생 새우, 문어, 가리비, 오이, 양파, 검은 소스.'
    },
    charolaCulichi: {
        es: 'Variedad de mariscos preparados para compartir.',
        en: 'Variety of prepared seafood to share.',
        pt: 'Variedade de mariscos preparados para compartilhar.',
        fr: 'Variété de fruits de mer préparés à partager.',
        zh: '各种准备好的海鲜可供分享。',
        ru: 'Разнообразие готовых морепродуктов для совместного использования.',
        ko: '함께 나눌 수 있는 다양한 준비된 해산물.'
    },
    pinaRellena: {
        es: 'Piña fresca rellena con una deliciosa mezcla de mariscos.',
        en: 'Fresh pineapple stuffed with a delicious seafood mix.',
        pt: 'Abacaxi fresco recheado com uma deliciosa mistura de mariscos.',
        fr: 'Ananas frais farci d\'un délicieux mélange de fruits de mer.',
        zh: '新鲜菠萝塞满美味的海鲜混合物。',
        ru: 'Свежий ананас, фаршированный восхитительной смесью морепродуктов.',
        ko: '맛있는 해산물 믹스로 속을 채운 신선한 파인애플.'
    },
    cocoPreparado: {
        es: 'Coco fresco preparado con mariscos y un toque de cítricos.',
        en: 'Fresh coconut prepared with seafood and a touch of citrus.',
        pt: 'Coco fresco preparado com mariscos e um toque de citrinos.',
        fr: 'Noix de coco fraîche préparée avec des fruits de mer et une touche d\'agrumes.',
        zh: '用海鲜和少许柑橘制成的新鲜椰子。',
        ru: 'Свежий кокос, приготовленный с морепродуктами и ноткой цитрусовых.',
        ko: '해산물과 감귤 향을 더한 신선한 코코넛.'
    },
    cerveza: {
      es: 'Cerveza fría para acompañar tus mariscos.',
      en: 'Cold beer to accompany your seafood.',
      pt: 'Cerveja gelada para acompanhar seus frutos do mar.',
      fr: 'Bière fraîche pour accompagner vos fruits de mer.',
      zh: '冰镇啤酒搭配您的海鲜。',
      ru: 'Холодное пиво к вашим морепродуктам.',
      ko: '해산물과 함께 즐길 시원한 맥주.'
    },
    bebidas: {
      es: 'Bebidas refrescantes para todos los gustos.',
      en: 'Refreshing drinks for all tastes.',
      pt: 'Bebidas refrescantes para todos os gostos.',
      fr: 'Boissons rafraîchissantes pour tous les goûts.',
      zh: '适合各种口味的清凉饮品。',
      ru: 'Освежающие напитки на любой вкус.',
      ko: '모든 취향에 맞는 상쾌한 음료.'
    },
    clamato: {
      es: 'Bebida a base de jugo de tomate y almeja.',
      en: 'Drink based on tomato and clam juice.',
      pt: 'Bebida à base de suco de tomate e amêijoa.',
      fr: 'Boisson à base de jus de tomate et de palourde.',
      zh: '以番茄和蛤蜊汁为基础的饮料。',
      ru: 'Напиток на основе томатного и моллюскового сока.',
      ko: '토마토와 조개 주스를 베이스로 한 음료.'
    },
     michelada: {
        es: 'Cerveza preparada con jugo de limón, sal y salsas.',
        en: 'Beer prepared with lime juice, salt, and sauces.',
        pt: 'Cerveja preparada com suco de limão, sal e molhos.',
        fr: 'Bière préparée avec du jus de citron vert, du sel et des sauces.',
        zh: '用酸橙汁、盐和酱汁调制的啤酒。',
        ru: 'Пиво, приготовленное с соком лайма, солью и соусами.',
        ko: '라임 주스, 소금, 소스로 만든 맥주.'
    },
}

export const menuData: MenuItem[] = [
  // CEVICHES
  { id: 'ceviche-pescado-chico', name: { es: 'Ceviche de Pescado (Chico)', en: 'Fish Ceviche (Small)', pt: 'Ceviche de Peixe (Pequeno)', fr: 'Ceviche de Poisson (Petit)', zh: '鱼酸橘汁腌鱼 (小)', ru: 'Севиче из рыбы (маленькое)', ko: '생선 세비체 (소)' }, description: desc.cevichePescado, price: 130, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-pescado-mediano', name: { es: 'Ceviche de Pescado (Mediano)', en: 'Fish Ceviche (Medium)', pt: 'Ceviche de Peixe (Médio)', fr: 'Ceviche de Poisson (Moyen)', zh: '鱼酸橘汁腌鱼 (中)', ru: 'Севиче из рыбы (среднее)', ko: '생선 세비체 (중)' }, description: desc.cevichePescado, price: 210, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-pescado-grande', name: { es: 'Ceviche de Pescado (Grande)', en: 'Fish Ceviche (Large)', pt: 'Ceviche de Peixe (Grande)', fr: 'Ceviche de Poisson (Grand)', zh: '鱼酸橘汁腌鱼 (大)', ru: 'Севиче из рыбы (большое)', ko: '생선 세비체 (대)' }, description: desc.cevichePescado, price: 280, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-camaron-cocido-chico', name: { es: 'Ceviche de Camarón Cocido (Chico)', en: 'Cooked Shrimp Ceviche (Small)', pt: 'Ceviche de Camarão Cozido (Pequeno)', fr: 'Ceviche de Crevettes Cuites (Petit)', zh: '熟虾酸橘汁腌鱼 (小)', ru: 'Севиче из вареных креветок (маленькое)', ko: '익힌 새우 세비체 (소)' }, description: desc.cevicheCamaronCocido, price: 140, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-camaron-cocido-mediano', name: { es: 'Ceviche de Camarón Cocido (Mediano)', en: 'Cooked Shrimp Ceviche (Medium)', pt: 'Ceviche de Camarão Cozido (Médio)', fr: 'Ceviche de Crevettes Cuites (Moyen)', zh: '熟虾酸橘汁腌鱼 (中)', ru: 'Севиче из вареных креветок (среднее)', ko: '익힌 새우 세비체 (중)' }, description: desc.cevicheCamaronCocido, price: 220, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-camaron-cocido-grande', name: { es: 'Ceviche de Camarón Cocido (Grande)', en: 'Cooked Shrimp Ceviche (Large)', pt: 'Ceviche de Camarão Cozido (Grande)', fr: 'Ceviche de Crevettes Cuites (Grand)', zh: '熟虾酸橘汁腌鱼 (大)', ru: 'Севиче из вареных креветок (большое)', ko: '익힌 새우 세비체 (대)' }, description: desc.cevicheCamaronCocido, price: 300, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-camaron-crudo-chico', name: { es: 'Ceviche de Camarón Crudo (Chico)', en: 'Raw Shrimp Ceviche (Small)', pt: 'Ceviche de Camarão Cru (Pequeno)', fr: 'Ceviche de Crevettes Crues (Petit)', zh: '生虾酸橘汁腌鱼 (小)', ru: 'Севиче из сырых креветок (маленькое)', ko: '생새우 세비체 (소)' }, description: desc.cevicheCamaronCrudo, price: 140, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-camaron-crudo-mediano', name: { es: 'Ceviche de Camarón Crudo (Mediano)', en: 'Raw Shrimp Ceviche (Medium)', pt: 'Ceviche de Camarão Cru (Médio)', fr: 'Ceviche de Crevettes Crues (Moyen)', zh: '生虾酸橘汁腌鱼 (中)', ru: 'Севиче из сырых креветок (среднее)', ko: '생새우 세비체 (중)' }, description: desc.cevicheCamaronCrudo, price: 220, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-camaron-crudo-grande', name: { es: 'Ceviche de Camarón Crudo (Grande)', en: 'Raw Shrimp Ceviche (Large)', pt: 'Ceviche de Camarão Cru (Grande)', fr: 'Ceviche de Crevettes Crues (Grand)', zh: '生虾酸橘汁腌鱼 (大)', ru: 'Севиче из сырых креветок (большое)', ko: '생새우 세비체 (대)' }, description: desc.cevicheCamaronCrudo, price: 300, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-mixto-chico', name: { es: 'Ceviche Mixto (Chico)', en: 'Mixed Ceviche (Small)', pt: 'Ceviche Misto (Pequeno)', fr: 'Ceviche Mixte (Petit)', zh: '混合酸橘汁腌鱼 (小)', ru: 'Смешанное севиче (маленькое)', ko: '믹스 세비체 (소)' }, description: desc.cevicheMixto, price: 140, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-mixto-mediano', name: { es: 'Ceviche Mixto (Mediano)', en: 'Mixed Ceviche (Medium)', pt: 'Ceviche Misto (Médio)', fr: 'Ceviche Mixte (Moyen)', zh: '混合酸橘汁腌鱼 (中)', ru: 'Смешанное севиче (среднее)', ko: '믹스 세비체 (중)' }, description: desc.cevicheMixto, price: 220, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-mixto-grande', name: { es: 'Ceviche Mixto (Grande)', en: 'Mixed Ceviche (Large)', pt: 'Ceviche Misto (Grande)', fr: 'Ceviche Mixte (Grand)', zh: '混合酸橘汁腌鱼 (大)', ru: 'Смешанное севиче (большое)', ko: '믹스 세비체 (대)' }, description: desc.cevicheMixto, price: 300, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-pulpo-chico', name: { es: 'Ceviche de Pulpo (Chico)', en: 'Octopus Ceviche (Small)', pt: 'Ceviche de Polvo (Pequeno)', fr: 'Ceviche de Poulpe (Petit)', zh: '章鱼酸橘汁腌鱼 (小)', ru: 'Севиче из осьминога (маленькое)', ko: '문어 세비체 (소)' }, description: desc.cevichePulpo, price: 150, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-pulpo-mediano', name: { es: 'Ceviche de Pulpo (Mediano)', en: 'Octopus Ceviche (Medium)', pt: 'Ceviche de Polvo (Médio)', fr: 'Ceviche de Poulpe (Moyen)', zh: '章鱼酸橘汁腌鱼 (中)', ru: 'Севиче из осьминога (среднее)', ko: '문어 세비체 (중)' }, description: desc.cevichePulpo, price: 240, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-pulpo-grande', name: { es: 'Ceviche de Pulpo (Grande)', en: 'Octopus Ceviche (Large)', pt: 'Ceviche de Polvo (Grande)', fr: 'Ceviche de Poulpe (Grand)', zh: '章鱼酸橘汁腌鱼 (大)', ru: 'Севиче из осьминога (большое)', ko: '문어 세비체 (대)' }, description: desc.cevichePulpo, price: 340, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-especial-chico', name: { es: 'Ceviche Especial (Chico)', en: 'Special Ceviche (Small)', pt: 'Ceviche Especial (Pequeno)', fr: 'Ceviche Spécial (Petit)', zh: '特别酸橘汁腌鱼 (小)', ru: 'Особое севиче (маленькое)', ko: '스페셜 세비체 (소)' }, description: desc.cevicheEspecial, price: 160, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-especial-mediano', name: { es: 'Ceviche Especial (Mediano)', en: 'Special Ceviche (Medium)', pt: 'Ceviche Especial (Médio)', fr: 'Ceviche Spécial (Moyen)', zh: '特别酸橘汁腌鱼 (中)', ru: 'Особое севиче (среднее)', ko: '스페셜 세비체 (중)' }, description: desc.cevicheEspecial, price: 260, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-especial-grande', name: { es: 'Ceviche Especial (Grande)', en: 'Special Ceviche (Large)', pt: 'Ceviche Especial (Grande)', fr: 'Ceviche Spécial (Grand)', zh: '特别酸橘汁腌鱼 (大)', ru: 'Особое севиче (большое)', ko: '스페셜 세비체 (대)' }, description: desc.cevicheEspecial, price: 360, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-mitotero-chico', name: { es: 'Ceviche Mitotero (Chico)', en: 'Mitotero Ceviche (Small)', pt: 'Ceviche Mitotero (Pequeno)', fr: 'Ceviche Mitotero (Petit)', zh: '米托特罗酸橘汁腌鱼 (小)', ru: 'Севиче Митотеро (маленькое)', ko: '미토테로 세비체 (소)' }, description: desc.cevicheMitotero, price: 170, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-mitotero-mediano', name: { es: 'Ceviche Mitotero (Mediano)', en: 'Mitotero Ceviche (Medium)', pt: 'Ceviche Mitotero (Médio)', fr: 'Ceviche Mitotero (Moyen)', zh: '米托特罗酸橘汁腌鱼 (中)', ru: 'Севиче Митотеро (среднее)', ko: '미토테로 세비체 (중)' }, description: desc.cevicheMitotero, price: 280, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-mitotero-grande', name: { es: 'Ceviche Mitotero (Grande)', en: 'Mitotero Ceviche (Large)', pt: 'Ceviche Mitotero (Grande)', fr: 'Ceviche Mitotero (Grand)', zh: '米托特罗酸橘汁腌鱼 (大)', ru: 'Севиче Митотеро (большое)', ko: '미토테로 세비체 (대)' }, description: desc.cevicheMitotero, price: 380, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-callo-chico', name: { es: 'Ceviche de Callo (Chico)', en: 'Scallop Ceviche (Small)', pt: 'Ceviche de Vieiras (Pequeno)', fr: 'Ceviche de Pétoncles (Petit)', zh: '扇贝酸橘汁腌鱼 (小)', ru: 'Севиче из гребешков (маленькое)', ko: '가리비 세비체 (소)' }, description: desc.cevicheCallo, price: 190, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-callo-mediano', name: { es: 'Ceviche de Callo (Mediano)', en: 'Scallop Ceviche (Medium)', pt: 'Ceviche de Vieiras (Médio)', fr: 'Ceviche de Pétoncles (Moyen)', zh: '扇贝酸橘汁腌鱼 (中)', ru: 'Севиче из гребешков (среднее)', ko: '가리비 세비체 (중)' }, description: desc.cevicheCallo, price: 320, category: 'ceviches', image: '', allergens: ['shellfish'] },
  { id: 'ceviche-callo-grande', name: { es: 'Ceviche de Callo (Grande)', en: 'Scallop Ceviche (Large)', pt: 'Ceviche de Vieiras (Grande)', fr: 'Ceviche de Pétoncles (Grand)', zh: '扇贝酸橘汁腌鱼 (大)', ru: 'Севиче из гребешков (большое)', ko: '가리비 세비체 (대)' }, description: desc.cevicheCallo, price: 420, category: 'ceviches', image: '', allergens: ['shellfish'] },

  // AGUACHILES
  { id: 'aguachile-verde-chico', name: { es: 'Aguachile Verde (Chico)', en: 'Green Aguachile (Small)', pt: 'Aguachile Verde (Pequeno)', fr: 'Aguachile Vert (Petit)', zh: '绿色阿瓜奇莱 (小)', ru: 'Зеленый агуачиле (маленький)', ko: '그린 아과칠레 (소)' }, description: desc.aguachileVerde, price: 150, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-verde-mediano', name: { es: 'Aguachile Verde (Mediano)', en: 'Green Aguachile (Medium)', pt: 'Aguachile Verde (Médio)', fr: 'Aguachile Vert (Moyen)', zh: '绿色阿瓜奇莱 (中)', ru: 'Зеленый агуачиле (средний)', ko: '그린 아과칠레 (중)' }, description: desc.aguachileVerde, price: 240, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-verde-grande', name: { es: 'Aguachile Verde (Grande)', en: 'Green Aguachile (Large)', pt: 'Aguachile Verde (Grande)', fr: 'Aguachile Vert (Grand)', zh: '绿色阿瓜奇莱 (大)', ru: 'Зеленый агуачиле (большой)', ko: '그린 아과칠레 (대)' }, description: desc.aguachileVerde, price: 330, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-rojo-chico', name: { es: 'Aguachile Rojo (Chico)', en: 'Red Aguachile (Small)', pt: 'Aguachile Vermelho (Pequeno)', fr: 'Aguachile Rouge (Petit)', zh: '红色阿瓜奇莱 (小)', ru: 'Красный агуачиле (маленький)', ko: '레드 아과칠레 (소)' }, description: desc.aguachileRojo, price: 150, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-rojo-mediano', name: { es: 'Aguachile Rojo (Mediano)', en: 'Red Aguachile (Medium)', pt: 'Aguachile Vermelho (Médio)', fr: 'Aguachile Rouge (Moyen)', zh: '红色阿瓜奇莱 (中)', ru: 'Красный агуачиле (средний)', ko: '레드 아과칠레 (중)' }, description: desc.aguachileRojo, price: 240, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-rojo-grande', name: { es: 'Aguachile Rojo (Grande)', en: 'Red Aguachile (Large)', pt: 'Aguachile Vermelho (Grande)', fr: 'Aguachile Rouge (Grand)', zh: '红色阿瓜奇莱 (大)', ru: 'Красный агуачиле (большой)', ko: '레드 아과칠레 (대)' }, description: desc.aguachileRojo, price: 330, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-negro-chico', name: { es: 'Aguachile Negro (Chico)', en: 'Black Aguachile (Small)', pt: 'Aguachile Preto (Pequeno)', fr: 'Aguachile Noir (Petit)', zh: '黑色阿瓜奇莱 (小)', ru: 'Черный агуачиле (маленький)', ko: '블랙 아과칠레 (소)' }, description: desc.aguachileNegro, price: 160, category: 'aguachiles', image: '', allergens: ['shellfish', 'soy'] },
  { id: 'aguachile-negro-mediano', name: { es: 'Aguachile Negro (Mediano)', en: 'Black Aguachile (Medium)', pt: 'Aguachile Preto (Médio)', fr: 'Aguachile Noir (Moyen)', zh: '黑色阿瓜奇莱 (中)', ru: 'Черный агуачиле (средний)', ko: '블랙 아과칠레 (중)' }, description: desc.aguachileNegro, price: 260, category: 'aguachiles', image: '', allergens: ['shellfish', 'soy'] },
  { id: 'aguachile-negro-grande', name: { es: 'Aguachile Negro (Grande)', en: 'Black Aguachile (Large)', pt: 'Aguachile Preto (Grande)', fr: 'Aguachile Noir (Grand)', zh: '黑色阿瓜奇莱 (大)', ru: 'Черный агуачиле (большой)', ko: '블랙 아과칠레 (대)' }, description: desc.aguachileNegro, price: 350, category: 'aguachiles', image: '', allergens: ['shellfish', 'soy'] },
  { id: 'aguachile-mango-chico', name: { es: 'Aguachile de Mango (Chico)', en: 'Mango Aguachile (Small)', pt: 'Aguachile de Manga (Pequeno)', fr: 'Aguachile à la Mangue (Petit)', zh: '芒果阿瓜奇莱 (小)', ru: 'Агуачиле с манго (маленький)', ko: '망고 아과칠레 (소)' }, description: desc.aguachileMango, price: 160, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-mango-mediano', name: { es: 'Aguachile de Mango (Mediano)', en: 'Mango Aguachile (Medium)', pt: 'Aguachile de Manga (Médio)', fr: 'Aguachile à la Mangue (Moyen)', zh: '芒果阿瓜奇莱 (中)', ru: 'Агуачиле с манго (средний)', ko: '망고 아과칠레 (중)' }, description: desc.aguachileMango, price: 260, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-mango-grande', name: { es: 'Aguachile de Mango (Grande)', en: 'Mango Aguachile (Large)', pt: 'Aguachile de Manga (Grande)', fr: 'Aguachile à la Mangue (Grand)', zh: '芒果阿瓜奇莱 (大)', ru: 'Агуачиле с манго (большой)', ko: '망고 아과칠레 (대)' }, description: desc.aguachileMango, price: 350, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-chiltepin-chico', name: { es: 'Aguachile Chiltepín (Chico)', en: 'Chiltepin Aguachile (Small)', pt: 'Aguachile Chiltepin (Pequeno)', fr: 'Aguachile Chiltepin (Petit)', zh: '奇尔特平阿瓜奇莱 (小)', ru: 'Агуачиле с чилтепином (маленький)', ko: '칠테핀 아과칠레 (소)' }, description: desc.aguachileChiltepin, price: 170, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-chiltepin-mediano', name: { es: 'Aguachile Chiltepín (Mediano)', en: 'Chiltepin Aguachile (Medium)', pt: 'Aguachile Chiltepin (Médio)', fr: 'Aguachile Chiltepin (Moyen)', zh: '奇尔特平阿瓜奇莱 (中)', ru: 'Агуачиле с чилтепином (средний)', ko: '칠테핀 아과칠레 (중)' }, description: desc.aguachileChiltepin, price: 280, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-chiltepin-grande', name: { es: 'Aguachile Chiltepín (Grande)', en: 'Chiltepin Aguachile (Large)', pt: 'Aguachile Chiltepin (Grande)', fr: 'Aguachile Chiltepin (Grand)', zh: '奇尔特平阿瓜奇莱 (大)', ru: 'Агуачиле с чилтепином (большой)', ko: '칠테핀 아과칠레 (대)' }, description: desc.aguachileChiltepin, price: 380, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-mixto-chico', name: { es: 'Mixto (Chico)', en: 'Mixed Aguachile (Small)', pt: 'Misto (Pequeno)', fr: 'Mixte (Petit)', zh: '混合阿瓜奇莱 (小)', ru: 'Смешанный агуачиле (маленький)', ko: '믹스 아과칠레 (소)' }, description: desc.aguachileMixto, price: 180, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-mixto-mediano', name: { es: 'Mixto (Mediano)', en: 'Mixed Aguachile (Medium)', pt: 'Misto (Médio)', fr: 'Mixte (Moyen)', zh: '混合阿瓜奇莱 (中)', ru: 'Смешанный агуачиле (средний)', ko: '믹스 아과칠레 (중)' }, description: desc.aguachileMixto, price: 290, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  { id: 'aguachile-mixto-grande', name: { es: 'Mixto (Grande)', en: 'Mixed Aguachile (Large)', pt: 'Misto (Grande)', fr: 'Mixte (Grand)', zh: '混合阿瓜奇莱 (大)', ru: 'Смешанный агуачиле (большой)', ko: '믹스 아과칠레 (대)' }, description: desc.aguachileMixto, price: 400, category: 'aguachiles', image: '', allergens: ['shellfish'] },
  
  // CÓCTELES
  { id: 'coctel-camaron-chico', name: { es: 'Cóctel de Camarón (Chico)', en: 'Shrimp Cocktail (Small)', pt: 'Coquetel de Camarão (Pequeno)', fr: 'Cocktail de Crevettes (Petit)', zh: '虾鸡尾酒 (小)', ru: 'Креветочный коктейль (маленький)', ko: '새우 칵테일 (소)' }, description: desc.coctelCamaron, price: 140, category: 'cocteles', image: '', allergens: ['shellfish'] },
  { id: 'coctel-camaron-grande', name: { es: 'Cóctel de Camarón (Grande)', en: 'Shrimp Cocktail (Large)', pt: 'Coquetel de Camarão (Grande)', fr: 'Cocktail de Crevettes (Grand)', zh: '虾鸡尾酒 (大)', ru: 'Креветочный коктейль (большой)', ko: '새우 칵테일 (대)' }, description: desc.coctelCamaron, price: 190, category: 'cocteles', image: '', allergens: ['shellfish'] },
  { id: 'coctel-camaron-pulpo-chico', name: { es: 'Cóctel de Camarón y Pulpo (Chico)', en: 'Shrimp and Octopus Cocktail (Small)', pt: 'Coquetel de Camarão e Polvo (Pequeno)', fr: 'Cocktail Crevettes et Poulpe (Petit)', zh: '虾和章鱼鸡尾酒 (小)', ru: 'Коктейль из креветок и осьминога (маленький)', ko: '새우와 문어 칵테일 (소)' }, description: desc.coctelCamaronPulpo, price: 150, category: 'cocteles', image: '', allergens: ['shellfish'] },
  { id: 'coctel-camaron-pulpo-grande', name: { es: 'Cóctel de Camarón y Pulpo (Grande)', en: 'Shrimp and Octopus Cocktail (Large)', pt: 'Coquetel de Camarão e Polvo (Grande)', fr: 'Cocktail Crevettes et Poulpe (Grand)', zh: '虾和章鱼鸡尾酒 (大)', ru: 'Коктейль из креветок и осьминога (большой)', ko: '새우와 문어 칵테일 (대)' }, description: desc.coctelCamaronPulpo, price: 210, category: 'cocteles', image: '', allergens: ['shellfish'] },
  { id: 'campechana-chico', name: { es: 'Campechana (Chico)', en: 'Campechana (Small)', pt: 'Campechana (Pequeno)', fr: 'Campechana (Petit)', zh: '坎佩切纳 (小)', ru: 'Кампеchana (маленький)', ko: '캄페차나 (소)' }, description: desc.campechana, price: 160, category: 'cocteles', image: '', allergens: ['shellfish'] },
  { id: 'campechana-grande', name: { es: 'Campechana (Grande)', en: 'Campechana (Large)', pt: 'Campechana (Grande)', fr: 'Campechana (Grand)', zh: '坎佩切纳 (大)', ru: 'Кампеchana (большой)', ko: '캄페차나 (대)' }, description: desc.campechana, price: 230, category: 'cocteles', image: '', allergens: ['shellfish'] },

  // MOLCAJETES
  { id: 'molcajete-chico', name: { es: 'Molcajete (Chico)', en: 'Molcajete (Small)', pt: 'Molcajete (Pequeno)', fr: 'Molcajete (Petit)', zh: '石臼 (小)', ru: 'Молкажете (маленький)', ko: '몰카헤테 (소)' }, description: desc.molcajete, price: 250, category: 'molcajetes', image: '', allergens: ['shellfish'] },
  { id: 'molcajete-grande', name: { es: 'Molcajete (Grande)', en: 'Molcajete (Large)', pt: 'Molcajete (Grande)', fr: 'Molcajete (Grand)', zh: '石臼 (大)', ru: 'Молкажете (большой)', ko: '몰카헤테 (대)' }, description: desc.molcajete, price: 350, category: 'molcajetes', image: '', allergens: ['shellfish'] },
  
  // BOTANA
  { id: 'botana-chica', name: { es: 'Botana (Chica)', en: 'Snack (Small)', pt: 'Aperitivo (Pequeno)', fr: 'Collation (Petit)', zh: '小吃 (小)', ru: 'Закуска (маленькая)', ko: '스낵 (소)' }, description: desc.botana, price: 180, category: 'botana', image: '', allergens: ['shellfish'] },
  { id: 'botana-mediana', name: { es: 'Botana (Mediana)', en: 'Snack (Medium)', pt: 'Aperitivo (Médio)', fr: 'Collation (Moyen)', zh: '小吃 (中)', ru: 'Закуска (средняя)', ko: '스낵 (중)' }, description: desc.botana, price: 290, category: 'botana', image: '', allergens: ['shellfish'] },
  { id: 'botana-grande', name: { es: 'Botana (Grande)', en: 'Snack (Large)', pt: 'Aperitivo (Grande)', fr: 'Collation (Grand)', zh: '小吃 (大)', ru: 'Закуска (большая)', ko: '스낵 (대)' }, description: desc.botana, price: 400, category: 'botana', image: '', allergens: ['shellfish'] },
  
  // TORRES
  { id: 'torre-mariscos-chica', name: { es: 'Torre de Mariscos (Chica)', en: 'Seafood Tower (Small)', pt: 'Torre de Frutos do Mar (Pequena)', fr: 'Tour de Fruits de Mer (Petit)', zh: '海鲜塔 (小)', ru: 'Башня из морепродуктов (маленькая)', ko: '해물 타워 (소)' }, description: desc.torreMariscos, price: 190, category: 'torres', image: '', allergens: ['shellfish'] },
  { id: 'torre-mariscos-mediana', name: { es: 'Torre de Mariscos (Mediana)', en: 'Seafood Tower (Medium)', pt: 'Torre de Frutos do Mar (Média)', fr: 'Tour de Fruits de Mer (Moyen)', zh: '海鲜塔 (中)', ru: 'Башня из морепродуктов (средняя)', ko: '해물 타워 (중)' }, description: desc.torreMariscos, price: 310, category: 'torres', image: '', allergens: ['shellfish'] },
  { id: 'torre-mariscos-grande', name: { es: 'Torre de Mariscos (Grande)', en: 'Seafood Tower (Large)', pt: 'Torre de Frutos do Mar (Grande)', fr: 'Tour de Fruits de Mer (Grand)', zh: '海鲜塔 (大)', ru: 'Башня из морепродуктов (большая)', ko: '해물 타워 (대)' }, description: desc.torreMariscos, price: 420, category: 'torres', image: '', allergens: ['shellfish'] },

  // ESPECIALIDADES
  { id: 'tostada-ceviche-pescado', name: { es: 'Tostada de Ceviche de Pescado', en: 'Fish Ceviche Tostada', pt: 'Tostada de Ceviche de Peixe', fr: 'Tostada de Ceviche de Poisson', zh: '鱼酸橘汁腌鱼玉米饼', ru: 'Тостада с севиче из рыбы', ko: '생선 세비체 토스타다' }, description: desc.tostada, price: 45, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'tostada-ceviche-camaron', name: { es: 'Tostada de Ceviche de Camarón', en: 'Shrimp Ceviche Tostada', pt: 'Tostada de Ceviche de Camarão', fr: 'Tostada de Ceviche de Crevettes', zh: '虾酸橘汁腌鱼玉米饼', ru: 'Тостада с севиче из креветок', ko: '새우 세비체 토스타다' }, description: desc.tostada, price: 55, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'tostada-pulpo', name: { es: 'Tostada de Pulpo', en: 'Octopus Tostada', pt: 'Tostada de Polvo', fr: 'Tostada de Poulpe', zh: '章鱼玉米饼', ru: 'Тостада с осьминогом', ko: '문어 토스타다' }, description: desc.tostada, price: 70, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'tostada-mixta', name: { es: 'Tostada Mixta', en: 'Mixed Tostada', pt: 'Tostada Mista', fr: 'Tostada Mixte', zh: '混合玉米饼', ru: 'Смешанная тостада', ko: '믹스 토스타다' }, description: desc.tostada, price: 65, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'tostada-aguachile', name: { es: 'Tostada de Aguachile', en: 'Aguachile Tostada', pt: 'Tostada de Aguachile', fr: 'Tostada d\'Aguachile', zh: '阿瓜奇莱玉米饼', ru: 'Тостада с агуачиле', ko: '아과칠레 토스타다' }, description: desc.tostada, price: 65, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'tostada-callo', name: { es: 'Tostada de Callo', en: 'Scallop Tostada', pt: 'Tostada de Vieiras', fr: 'Tostada de Pétoncles', zh: '扇贝玉米饼', ru: 'Тостада с гребешками', ko: '가리비 토스타다' }, description: desc.tostada, price: 90, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'tostada-culichi', name: { es: 'Tostada Culichi', en: 'Culichi Tostada', pt: 'Tostada Culichi', fr: 'Tostada Culichi', zh: '库利奇玉米饼', ru: 'Тостада Куличи', ko: '쿨리치 토스타다' }, description: desc.tostadaCulichi, price: 85, category: 'especialidades', image: '', allergens: ['shellfish', 'gluten'] },
  { id: 'vaso-loco', name: { es: 'Vaso Loco', en: 'Crazy Cup', pt: 'Copo Maluco', fr: 'Verre Fou', zh: '疯狂杯', ru: 'Сумасшедший стакан', ko: '미친 컵' }, description: desc.vasoLoco, price: 150, category: 'especialidades', image: '', allergens: ['shellfish'] },
  { id: 'charola-culichi', name: { es: 'Charola Culichi', en: 'Culichi Platter', pt: 'Bandeja Culichi', fr: 'Plateau Culichi', zh: '库利奇拼盘', ru: 'Блюдо Куличи', ko: '쿨리치 플래터' }, description: desc.charolaCulichi, price: 450, category: 'especialidades', image: '', allergens: ['shellfish'] },
  { id: 'pina-rellena', name: { es: 'Piña Rellena de Mariscos', en: 'Pineapple Stuffed with Seafood', pt: 'Abacaxi Recheado com Frutos do Mar', fr: 'Ananas farci aux fruits de mer', zh: '海鲜菠萝', ru: 'Ананас, фаршированный морепродуктами', ko: '해산물로 속을 채운 파인애플' }, description: desc.pinaRellena, price: 280, category: 'especialidades', image: '', allergens: ['shellfish'] },
  { id: 'coco-preparado', name: { es: 'Coco Preparado', en: 'Prepared Coconut', pt: 'Coco Preparado', fr: 'Noix de coco préparée', zh: '准备好的椰子', ru: 'Приготовленный кокос', ko: '준비된 코코넛' }, description: desc.cocoPreparado, price: 180, category: 'especialidades', image: '', allergens: ['shellfish'] },

  // BEBIDAS
  { id: 'cerveza-modelo-especial', name: { es: 'Modelo Especial', en: 'Modelo Especial', pt: 'Modelo Especial', fr: 'Modelo Especial', zh: '莫德洛埃斯佩西亚尔', ru: 'Modelo Especial', ko: '모델로 에스페셜' }, description: desc.cerveza, price: 35, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-negra-modelo', name: { es: 'Negra Modelo', en: 'Negra Modelo', pt: 'Negra Modelo', fr: 'Negra Modelo', zh: '内格拉莫德洛', ru: 'Negra Modelo', ko: '네그라 모델로' }, description: desc.cerveza, price: 35, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-modelo-ambar', name: { es: 'Modelo Ámbar', en: 'Modelo Amber', pt: 'Modelo Âmbar', fr: 'Modelo Ambre', zh: '莫德洛琥珀', ru: 'Modelo Amber', ko: '모델로 앰버' }, description: desc.cerveza, price: 35, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-corona', name: { es: 'Corona', en: 'Corona', pt: 'Corona', fr: 'Corona', zh: '科罗娜', ru: 'Корона', ko: '코로나' }, description: desc.cerveza, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-victoria', name: { es: 'Victoria', en: 'Victoria', pt: 'Victoria', fr: 'Victoria', zh: '维多利亚', ru: 'Виктория', ko: '빅토리아' }, description: desc.cerveza, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-corona-light', name: { es: 'Corona Light', en: 'Corona Light', pt: 'Corona Light', fr: 'Corona Light', zh: '科罗娜淡啤', ru: 'Корона Лайт', ko: '코로나 라이트' }, description: desc.cerveza, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-pacifico', name: { es: 'Pacífico', en: 'Pacífico', pt: 'Pacífico', fr: 'Pacífico', zh: '太平洋', ru: 'Пасифико', ko: '파시피코' }, description: desc.cerveza, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-pacifico-light', name: { es: 'Pacífico Light', en: 'Pacífico Light', pt: 'Pacífico Light', fr: 'Pacífico Light', zh: '太平洋淡啤', ru: 'Пасифико Лайт', ko: '파시피코 라이트' }, description: desc.cerveza, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-michelob-ultra', name: { es: 'Michelob Ultra', en: 'Michelob Ultra', pt: 'Michelob Ultra', fr: 'Michelob Ultra', zh: '米狮龙金牌', ru: 'Michelob Ultra', ko: '미켈롭 울트라' }, description: desc.cerveza, price: 35, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-bud-light', name: { es: 'Bud Light', en: 'Bud Light', pt: 'Bud Light', fr: 'Bud Light', zh: '百威淡啤', ru: 'Бад Лайт', ko: '버드 라이트' }, description: desc.cerveza, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-stella-artois', name: { es: 'Stella Artois', en: 'Stella Artois', pt: 'Stella Artois', fr: 'Stella Artois', zh: '时代', ru: 'Стелла Артуа', ko: '스텔라 아르투아' }, description: desc.cerveza, price: 45, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'cerveza-barrilito', name: { es: 'Barrilito', en: 'Barrilito', pt: 'Barrilito', fr: 'Barrilito', zh: '巴里利托', ru: 'Баррилито', ko: '바릴리토' }, description: desc.cerveza, price: 25, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'refresco', name: { es: 'Refresco', en: 'Soda', pt: 'Refrigerante', fr: 'Soda', zh: '汽水', ru: 'Газировка', ko: '소다' }, description: desc.bebidas, price: 25, category: 'bebidas', image: '', allergens: [] },
  { id: 'agua-natural', name: { es: 'Agua Natural', en: 'Natural Water', pt: 'Água Natural', fr: 'Eau Naturelle', zh: '天然水', ru: 'Натуральная вода', ko: '생수' }, description: desc.bebidas, price: 20, category: 'bebidas', image: '', allergens: [] },
  { id: 'agua-mineral', name: { es: 'Agua Mineral', en: 'Mineral Water', pt: 'Água Mineral', fr: 'Eau Minérale', zh: '矿泉水', ru: 'Минеральная вода', ko: '광천수' }, description: desc.bebidas, price: 25, category: 'bebidas', image: '', allergens: [] },
  { id: 'clamato-preparado', name: { es: 'Clamato Preparado', en: 'Prepared Clamato', pt: 'Clamato Preparado', fr: 'Clamato Préparé', zh: '准备好的克拉马托', ru: 'Приготовленный кламато', ko: '준비된 클라마토' }, description: desc.clamato, price: 55, category: 'bebidas', image: '', allergens: [] },
  { id: 'clamato-con-cerveza', name: { es: 'Clamato Preparado con Cerveza', en: 'Prepared Clamato with Beer', pt: 'Clamato Preparado com Cerveja', fr: 'Clamato Préparé avec de la Bière', zh: '准备好的克拉马托配啤酒', ru: 'Приготовленный кламато с пивом', ko: '맥주를 곁들인 준비된 클라마토' }, description: desc.clamato, price: 85, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'michelada', name: { es: 'Michelada', en: 'Michelada', pt: 'Michelada', fr: 'Michelada', zh: '米切拉达', ru: 'Мичелада', ko: '미첼라다' }, description: desc.michelada, price: 30, category: 'bebidas', image: '', allergens: ['gluten'] },
  { id: 'copa-clamato', name: { es: 'Copa de Clamato', en: 'Glass of Clamato', pt: 'Copo de Clamato', fr: 'Verre de Clamato', zh: '一杯克拉马托', ru: 'Стакан кламато', ko: '클라마토 한 잔' }, description: desc.clamato, price: 25, category: 'bebidas', image: '', allergens: [] },

  // EXTRAS
  { id: 'orden-tostadas', name: { es: 'Orden de Tostadas', en: 'Order of Tostadas', pt: 'Ordem de Tostadas', fr: 'Commande de Tostadas', zh: '托斯塔达斯订单', ru: 'Заказ тостад', ko: '토스타다 주문' }, description: { es: 'Crujientes tostadas de maíz.', en: 'Crispy corn tostadas.', pt: 'Tostadas de milho crocantes.', fr: 'Tostadas de maïs croustillantes.', zh: '香脆的玉米托斯塔达斯。', ru: 'Хрустящие кукурузные тостады.', ko: '바삭한 옥수수 토스타다.' }, price: 30, category: 'extras', image: '', allergens: ['gluten'] },
  { id: 'orden-galletas-saladas', name: { es: 'Orden de Galletas Saladas', en: 'Order of Saltine Crackers', pt: 'Ordem de Bolachas Salgadas', fr: 'Commande de Craquelins Salés', zh: '咸饼干订单', ru: 'Заказ соленых крекеров', ko: '소금 크래커 주문' }, description: { es: 'Galletas saladas para acompañar.', en: 'Saltine crackers to accompany.', pt: 'Bolachas salgadas para acompanhar.', fr: 'Craquelins salés pour accompagner.', zh: '配以咸饼干。', ru: 'Соленые крекеры для сопровождения.', ko: '곁들일 소금 크래커.' }, price: 25, category: 'extras', image: '', allergens: ['gluten'] },
  { id: 'porcion-aguacate', name: { es: 'Porción de Aguacate', en: 'Side of Avocado', pt: 'Porção de Abacate', fr: 'Portion d\'Avocat', zh: '一份鳄梨', ru: 'Порция авокадо', ko: '아보카도 한 조각' }, description: { es: 'Aguacate fresco en rebanadas.', en: 'Fresh sliced avocado.', pt: 'Abacate fresco fatiado.', fr: 'Avocat frais en tranches.', zh: '新鲜的鳄梨片。', ru: 'Свежий нарезанный авокадо.', ko: '신선하게 썬 아보카도.' }, price: 40, category: 'extras', image: '', allergens: [] },
  { id: 'vaso-caldo-camaron', name: { es: 'Vaso de Caldo de Camarón', en: 'Glass of Shrimp Broth', pt: 'Copo de Caldo de Camarão', fr: 'Verre de Bouillon de Crevettes', zh: '一杯虾汤', ru: 'Стакан креветочного бульона', ko: '새우 국물 한 잔' }, description: { es: 'Caldo de camarón caliente y reconfortante.', en: 'Warm and comforting shrimp broth.', pt: 'Caldo de camarão quente e reconfortante.', fr: 'Bouillon de crevettes chaud et réconfortant.', zh: '温暖舒适的虾汤。', ru: 'Теплый и утешительный креветочный бульон.', ko: '따뜻하고 위로가 되는 새우 국물.' }, price: 50, category: 'extras', image: '', allergens: ['shellfish'] },
  { id: 'salsas-casa', name: { es: 'Salsas de la Casa', en: 'House Salsas', pt: 'Molhos da Casa', fr: 'Sauces Maison', zh: '招牌萨尔萨', ru: 'Домашние соусы', ko: '하우스 살사' }, description: { es: 'Habanero y Chiltepín.', en: 'Habanero and Chiltepin.', pt: 'Habanero e Chiltepin.', fr: 'Habanero et Chiltepin.', zh: '哈瓦那辣椒和奇尔特平辣椒。', ru: 'Хабанеро и чилтепин.', ko: '하바네로와 칠테핀.' }, price: 20, category: 'extras', image: '', allergens: [] },
];
