"use client";

import { useAppContext } from "@/contexts/AppContext";
import { type Category } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import { Soup, Beef, GlassWater, CakeSlice } from "lucide-react";
import type { Language } from "@/contexts/AppContext";

interface MenuFiltersProps {
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

export default function MenuFilters({ selectedCategory, onSelectCategory }: MenuFiltersProps) {
  const { language } = useAppContext();

  const categories: { id: Category | 'all'; label: Record<Language, string>, icon: React.ReactNode }[] = [
    { id: 'all', label: { en: 'All', es: 'Todos', pt: 'Todos', fr: 'Tout', zh: '全部', ru: 'Все', ko: '전체' }, icon: null },
    { id: 'appetizers', label: { en: 'Appetizers', es: 'Entradas', pt: 'Entradas', fr: 'Entrées', zh: '开胃菜', ru: 'Закуски', ko: '에피타이저' }, icon: <Soup /> },
    { id: 'main-courses', label: { en: 'Main Courses', es: 'Platos Fuertes', pt: 'Pratos Principais', fr: 'Plats Principaux', zh: '主菜', ru: 'Основные блюда', ko: '메인 코스' }, icon: <Beef /> },
    { id: 'drinks', label: { en: 'Drinks', es: 'Bebidas', pt: 'Bebidas', fr: 'Boissons', zh: '饮料', ru: 'Напитки', ko: '음료' }, icon: <GlassWater /> },
    { id: 'desserts', label: { en: 'Desserts', es: 'Postres', pt: 'Sobremesas', fr: 'Desserts', zh: '甜点', ru: 'Десерты', ko: '디저트' }, icon: <CakeSlice /> },
  ];

  return (
    <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-8">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'outline'}
          onClick={() => onSelectCategory(category.id)}
          className="capitalize"
        >
          {category.icon}
          {category.label[language]}
        </Button>
      ))}
    </div>
  );
}
