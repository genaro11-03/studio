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
