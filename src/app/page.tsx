"use client";
import { useState } from 'react';
import { AppContextProvider, useAppContext } from '@/contexts/AppContext';
import { menuData, type Category } from '@/lib/menu-data';
import Header from '@/components/layout/Header';
import MenuFilters from '@/components/menu/MenuFilters';
import MenuGrid from '@/components/menu/MenuGrid';
import { CartSheet } from '@/components/cart/CartSheet';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function RestaurantPage() {
  const { language } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-seafood');

  const filteredMenu = selectedCategory === 'all'
    ? menuData
    : menuData.filter(item => item.category === selectedCategory);
  
  const pageText = {
    en: {
      title: "MENU",
      subtitle: "The best Culiacán-style seafood.",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    },
    es: {
      title: "MENÚ",
      subtitle: "Los mejores mariscos estilo Culiacán.",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    },
    pt: {
      title: "CARDÁPIO",
      subtitle: "Os melhores frutos do mar ao estilo Culiacán.",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    },
    fr: {
      title: "MENU",
      subtitle: "Les meilleurs fruits de mer style Culiacán.",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    },
    zh: {
      title: "菜单",
      subtitle: "最棒的库利亚坎风味海鲜。",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    },
    ru: {
      title: "МЕНЮ",
      subtitle: "Лучшие морепродукты в стиле Кулиакан.",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    },
    ko: {
      title: "메뉴",
      subtitle: "최고의 쿨리아칸 스타일 해산물.",
      footer: `MARISCOS EL CULICHI © ${new Date().getFullYear()}`
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

      {heroImage && (
        <div className="relative w-full h-64 md:h-80">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className={`text-center mb-8 md:mb-12 ${heroImage ? 'mt-[-6rem] md:mt-[-8rem] relative z-10' : ''}`}>
          <div className={`${heroImage ? 'bg-background/80 backdrop-blur-sm rounded-lg p-4 md:p-6 inline-block' : ''}`}>
            <h1 className="font-headline text-4xl md:text-6xl text-primary mb-2">
              {pageText[language].title}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {pageText[language].subtitle}
            </p>
          </div>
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
