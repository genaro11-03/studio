"use client";

import { useAppContext, Language, Currency } from "@/contexts/AppContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Languages, Landmark, Fish } from "lucide-react";

export default function Header() {
  const { language, setLanguage, currency, setCurrency } = useAppContext();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex-1 flex items-center">
           <a href="/" className="flex items-center space-x-2">
            <Fish className="h-6 w-6 text-primary" />
            <span className="font-headline text-2xl font-bold">MARISCOS EL CULICHI</span>
          </a>
        </div>

        <div className="flex flex-none items-center justify-end space-x-2 md:space-x-4">
          <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
            <SelectTrigger className="w-auto gap-2 text-sm md:text-base">
              <Languages className="h-4 w-4" />
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="es">Español</SelectItem>
              <SelectItem value="pt">Português</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="zh">中文</SelectItem>
              <SelectItem value="ru">Русский</SelectItem>
              <SelectItem value="ko">한국어</SelectItem>
            </SelectContent>
          </Select>

          <Select value={currency} onValueChange={(value) => setCurrency(value as Currency)}>
            <SelectTrigger className="w-auto gap-2 text-sm md:text-base">
              <Landmark className="h-4 w-4"/>
              <SelectValue placeholder="Currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MXN">MXN</SelectItem>
              <SelectItem value="USD">USD</SelectItem>
              <SelectItem value="EUR">EUR</SelectItem>
              <SelectItem value="BRL">BRL</SelectItem>
              <SelectItem value="CNY">CNY</SelectItem>
              <SelectItem value="RUB">RUB</SelectItem>
              <SelectItem value="KRW">KRW</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  );
}
