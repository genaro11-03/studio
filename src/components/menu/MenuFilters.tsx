"use client";

import { useAppContext } from "@/contexts/AppContext";
import { type Category } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import { Fish, Flame, Martini, UtensilsCrossed, Utensils, Layers, PlusCircle, Beer, Sparkles } from "lucide-react";
import type { Language } from "@/contexts/AppContext";

interface MenuFiltersProps {
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

export default function MenuFilters({ selectedCategory, onSelectCategory }: MenuFiltersProps) {
  const { language } = useAppContext();

  const categories: { id: Category | 'all'; label: Record<Language, string>, icon: React.ReactNode }[] = [
    { id: 'all', label: { en: 'All', es: 'Todos', pt: 'Todos', fr: 'Tout', zh: '全部', ru: 'Все', ko: '전체' }, icon: null },
    { id: 'ceviches', label: { en: 'Ceviches', es: 'Ceviches', pt: 'Ceviches', fr: 'Ceviches', zh: '酸橘汁腌鱼', ru: 'Севиче', ko: '세비체' }, icon: <Fish /> },
    { id: 'aguachiles', label: { en: 'Aguachiles', es: 'Aguachiles', pt: 'Aguachiles', fr: 'Aguachiles', zh: '辣椒水', ru: 'Агуачиле', ko: '아과칠리' }, icon: <Flame /> },
    { id: 'cocteles', label: { en: 'Cocktails', es: 'Cócteles', pt: 'Coquetéis', fr: 'Cocktails', zh: '鸡尾酒', ru: 'Коктейли', ko: '칵테일' }, icon: <Martini /> },
    { id: 'molcajetes', label: { es: 'Molcajetes', en: 'Molcajetes', pt: 'Molcajetes', fr: 'Molcajetes', zh: '石臼', ru: 'Молкажетес', ko: '몰카헤테스' }, icon: <UtensilsCrossed /> },
    { id: 'botana', label: { en: 'Snacks', es: 'Botana', pt: 'Aperitivos', fr: 'Collations', zh: '小吃', ru: 'Закуски', ko: '스낵' }, icon: <Utensils /> },
    { id: 'torres', label: { en: 'Towers', es: 'Torres', pt: 'Torres', fr: 'Tours', zh: '塔', ru: 'Башни', ko: '타워' }, icon: <Layers /> },
    { id: 'especialidades', label: { en: 'Specials', es: 'Especialidades', pt: 'Especialidades', fr: 'Spécialités', zh: '特色菜', ru: 'Специальные предложения', ko: '스페셜' }, icon: <Sparkles /> },
    { id: 'bebidas', label: { en: 'Drinks', es: 'Bebidas', pt: 'Bebidas', fr: 'Boissons', zh: '饮料', ru: 'Напитки', ko: '음료' }, icon: <Beer /> },
    { id: 'extras', label: { en: 'Extras', es: 'Extras', pt: 'Extras', fr: 'Extras', zh: '额外', ru: 'Дополнительно', ko: '추가' }, icon: <PlusCircle /> },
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
