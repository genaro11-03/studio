"use client";
import { useState } from 'react';
import { AppContextProvider, useAppContext } from '@/contexts/AppContext';
import { menuData, type Category } from '@/lib/menu-data';
import Header from '@/components/layout/Header';
import MenuFilters from '@/components/menu/MenuFilters';
import MenuGrid from '@/components/menu/MenuGrid';
import { CartSheet } from '@/components/cart/CartSheet';

function RestaurantPage() {
  const { language } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const filteredMenu = selectedCategory === 'all'
    ? menuData
    : menuData.filter(item => item.category === selectedCategory);

  const pageText = {
    en: {
      title: "Our Menu",
      subtitle: "Authentic flavors, modern presentation. A culinary journey through Mexico.",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    },
    es: {
      title: "Nuestro Menú",
      subtitle: "Sabores auténticos, presentación moderna. Un viaje culinario por México.",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    },
    pt: {
      title: "Nosso Cardápio",
      subtitle: "Sabores autênticos, apresentação moderna. Uma jornada culinária pelo México.",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    },
    fr: {
      title: "Notre Menu",
      subtitle: "Saveurs authentiques, présentation moderne. Un voyage culinaire à travers le Mexique.",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    },
    zh: {
      title: "我们的菜单",
      subtitle: "正宗风味，现代呈现。一次穿越墨西哥的美食之旅。",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    },
    ru: {
      title: "Наше меню",
      subtitle: "Аутентичные вкусы, современная подача. Кулинарное путешествие по Мексике.",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    },
    ko: {
      title: "우리의 메뉴",
      subtitle: "정통의 맛, 현대적인 표현. 멕시코를 통한 요리 여행.",
      footer: `Mesa Mundial © ${new Date().getFullYear()}`
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="font-headline text-4xl md:text-6xl text-primary mb-2">
            {pageText[language].title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {pageText[language].subtitle}
          </p>
        </div>
        <MenuFilters selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        <MenuGrid menuItems={filteredMenu} />
      </main>
      <CartSheet />
      <footer className="text-center p-6 text-sm text-muted-foreground border-t">
        {pageText[language].footer}
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <AppContextProvider>
      <RestaurantPage />
    </AppContextProvider>
  );
}
