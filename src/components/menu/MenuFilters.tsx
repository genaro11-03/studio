"use client";

import { useAppContext } from "@/contexts/AppContext";
import { type Category } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import { Soup, Beef, GlassWater, CakeSlice } from "lucide-react";

interface MenuFiltersProps {
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

export default function MenuFilters({ selectedCategory, onSelectCategory }: MenuFiltersProps) {
  const { language } = useAppContext();

  const categories: { id: Category | 'all'; label: Record<'en' | 'es', string>, icon: React.ReactNode }[] = [
    { id: 'all', label: { en: 'All', es: 'Todos' }, icon: null },
    { id: 'appetizers', label: { en: 'Appetizers', es: 'Entradas' }, icon: <Soup /> },
    { id: 'main-courses', label: { en: 'Main Courses', es: 'Platos Fuertes' }, icon: <Beef /> },
    { id: 'drinks', label: { en: 'Drinks', es: 'Bebidas' }, icon: <GlassWater /> },
    { id: 'desserts', label: { en: 'Desserts', es: 'Postres' }, icon: <CakeSlice /> },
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
