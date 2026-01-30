"use client"

import Image from "next/image"
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react"
import { useAppContext } from "@/contexts/AppContext"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function CartSheet() {
  const { cart, language, currency, formatCurrency, getCartTotal, updateCartQuantity, removeFromCart } = useAppContext()

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)
  const cartTotal = getCartTotal()

  const handleOrder = () => {
    const phoneNumber = "4446930456" // Placeholder phone number
    const intro = {
      en: 'Hello MARISCOS CULICHI, I would like to place the following order:',
      es: 'Hola MARISCOS CULICHI, me gustaría hacer el siguiente pedido:',
      pt: 'Olá MARISCOS CULICHI, gostaria de fazer o seguinte pedido:',
      fr: 'Bonjour MARISCOS CULICHI, je voudrais passer la commande suivante:',
      zh: '你好 MARISCOS CULICHI，我想下以下订单：',
      ru: 'Здравствуйте, MARISCOS CULICHI, я хотел бы сделать следующий заказ:',
      ko: '안녕하세요 MARISCOS CULICHI, 다음 주문을 하고 싶습니다:',
    }[language]
    
    const orderItems = cart.map(item => `${item.quantity}x ${item.name[language]}`).join("\n")
    
    const totalText = {
        en: "Total",
        es: "Total",
        pt: "Total",
        fr: "Total",
        zh: "总计",
        ru: "Итого",
        ko: "합계"
    }[language]
    const message = `${intro}\n\n${orderItems}\n\n${totalText}: ${formatCurrency(cartTotal, currency)}`

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  const text = {
    en: {
      myOrder: "My Order",
      empty: "Your cart is empty.",
      total: "Total",
      order: "Order on WhatsApp",
      continue: "Continue Shopping"
    },
    es: {
      myOrder: "Mi Pedido",
      empty: "Tu carrito está vacío.",
      total: "Total",
      order: "Ordenar por WhatsApp",
      continue: "Seguir Comprando"
    },
    pt: {
      myOrder: "Meu Pedido",
      empty: "Seu carrinho está vazio.",
      total: "Total",
      order: "Pedir no WhatsApp",
      continue: "Continuar Comprando"
    },
    fr: {
      myOrder: "Ma Commande",
      empty: "Votre panier est vide.",
      total: "Total",
      order: "Commander sur WhatsApp",
      continue: "Continuer vos achats"
    },
    zh: {
      myOrder: "我的订单",
      empty: "您的购物车是空的。",
      total: "总计",
      order: "在 WhatsApp 上订购",
      continue: "继续购物"
    },
    ru: {
      myOrder: "Мой заказ",
      empty: "Ваша корзина пуста.",
      total: "Итого",
      order: "Заказать в WhatsApp",
      continue: "Продолжить покупки"
    },
    ko: {
      myOrder: "내 주문",
      empty: "장바구니가 비어 있습니다.",
      total: "합계",
      order: "WhatsApp으로 주문",
      continue: "쇼핑 계속하기"
    }
  }

  return (
    <>
      {cartCount > 0 && (
         <Sheet>
          <SheetTrigger asChild>
            <Button
              className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-2xl hover:bg-primary/90 focus-visible:ring-accent"
              aria-label={`View cart with ${cartCount} items`}
            >
              <ShoppingBag className="h-7 w-7" />
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                {cartCount}
              </span>
            </Button>
          </SheetTrigger>
          <SheetContent className="flex flex-col w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle className="font-headline text-2xl">{text[language].myOrder}</SheetTitle>
            </SheetHeader>
            {cart.length > 0 ? (
              <>
                <ScrollArea className="flex-grow my-4 pr-6 -mr-6">
                  <div className="flex flex-col gap-4">
                    {cart.map((item) => {
                      const placeholder = PlaceHolderImages.find(p => p.id === item.image)
                      return (
                        <div key={item.id} className="flex items-start gap-4">
                          <Image
                            src={placeholder?.imageUrl || ''}
                            alt={item.name[language]}
                            width={64}
                            height={64}
                            className="rounded-md object-cover aspect-square"
                            data-ai-hint={placeholder?.imageHint}
                          />
                          <div className="flex-grow">
                            <p className="font-semibold">{item.name[language]}</p>
                            <p className="text-sm text-muted-foreground">{formatCurrency(item.price * item.quantity, currency)}</p>
                             <div className="flex items-center gap-2 mt-2">
                                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-4 text-center">{item.quantity}</span>
                                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                             </div>
                          </div>
                          <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => removeFromCart(item.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
                <SheetFooter className="mt-auto">
                  <div className="w-full space-y-4">
                    <Separator />
                    <div className="flex justify-between items-center font-bold text-lg">
                      <span>{text[language].total}</span>
                      <span>{formatCurrency(cartTotal, currency)}</span>
                    </div>
                    <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleOrder}>
                      {text[language].order}
                    </Button>
                  </div>
                </SheetFooter>
              </>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">{text[language].empty}</p>
                <SheetClose asChild>
                  <Button variant="link" className="mt-2">{text[language].continue}</Button>
                </SheetClose>
              </div>
            )}
          </SheetContent>
        </Sheet>
      )}
    </>
  )
}
