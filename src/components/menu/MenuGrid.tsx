"use client";

import type { MenuItem as MenuItemType } from "@/lib/menu-data";
import MenuItemCard from "./MenuItemCard";

interface MenuGridProps {
  menuItems: MenuItemType[];
}

export default function MenuGrid({ menuItems }: MenuGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {menuItems.map((item, index) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
