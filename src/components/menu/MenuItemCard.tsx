"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { MenuItem } from "@/lib/menu-data";
import { useAppContext } from "@/contexts/AppContext";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle } from "lucide-react";

interface MenuItemCardProps {
  item: MenuItem;
}

const allergenLabels: Record<string, Record<'en' | 'es', string>> = {
  gluten: { en: "Gluten", es: "Gluten" },
  dairy: { en: "Dairy", es: "Lácteos" },
  nuts: { en: "Nuts", es: "Nueces" },
  shellfish: { en: "Shellfish", es: "Mariscos" },
  soy: { en: "Soy", es: "Soja" },
};

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { language, currency, formatCurrency, addToCart } = useAppContext();
  const { toast } = useToast();
  
  const placeholder = PlaceHolderImages.find(p => p.id === item.image);

  const handleAddToCart = () => {
    addToCart(item);
    toast({
      title: language === 'en' ? "Added to order" : "Agregado al pedido",
      description: `${item.name[language]}`,
    });
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/50">
      <CardHeader className="p-0">
        <div className="aspect-video relative">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={item.name[language]}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={placeholder.imageHint}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-2xl mb-2">{item.name[language]}</CardTitle>
        <CardDescription>{item.description[language]}</CardDescription>
        {item.allergens.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.allergens.map((allergen) => (
              <Badge key={allergen} variant="secondary">
                {allergenLabels[allergen][language]}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <p className="text-xl font-bold text-primary">{formatCurrency(item.price, currency)}</p>
        <Button onClick={handleAddToCart} variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
          <PlusCircle className="mr-2 h-5 w-5" />
          {language === 'en' ? 'Add' : 'Añadir'}
        </Button>
      </CardFooter>
    </Card>
  );
}
