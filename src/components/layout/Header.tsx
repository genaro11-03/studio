"use client";

import { useAppContext, Language, Currency } from "@/contexts/AppContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Languages, Landmark } from "lucide-react";

export default function Header() {
  const { language, setLanguage, currency, setCurrency } = useAppContext();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex-1 flex items-center">
           <a href="/" className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M2 21.5a2.5 2.5 0 0 1 0-5.003V15c0-3.314 2.686-6 6-6h8c3.314 0 6 2.686 6 6v1.5a2.5 2.5 0 0 1 0 5.003V18c0 1.657-1.343 3-3 3H5c-1.657 0-3-1.343-3-3v-1.5Z"/><path d="M12 9c0-1.657 1.343-3 3-3s3 1.343 3 3"/><path d="M12 9V6.155a3 3 0 0 0-2.223-2.91l-1.333-.444a3 3 0 0 0-3.33 1.332L4 6"/></svg>
            <span className="font-headline text-2xl font-bold">Mesa Mundial</span>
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
