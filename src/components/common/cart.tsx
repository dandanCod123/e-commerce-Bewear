"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import Image from "next/image";
import { MenuIcon, ShoppingBasketIcon } from "lucide-react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { getCart } from "@/actions/get-cart";
import CartItem from "./cart-item";
import { ScrollArea } from "../ui/scroll-area";
import { formatCentsToBRL } from "@/helpers/money";
import { Separator } from "../ui/separator";

const Cart = () => {
  const router = useRouter();
  const { data: cart, isPending: isCartPending } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => getCart(),
  });

  return (
    <Sheet>
      <SheetTrigger>
        <Button variant="outline" className="w-full">
          <ShoppingBasketIcon />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Carrinho</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-4 space-y-4 px-5">
          <div className="flex h-full flex-col px-2 pb-5">
            <div className="flex h-full max-h-full flex-col overflow-x-hidden">
              <ScrollArea>
                <div className="flex h-full flex-col gap-8">
                  {isCartPending ? (
                    <p>Carregando...</p>
                  ) : (
                    cart?.items.map((item) => (
                      <CartItem
                        key={item.id}
                        id={item.id}
                        productName={
                          item.productVariant?.product?.name ?? "Produto"
                        }
                        productVariantId={item.productVariant?.id ?? ""}
                        productVariantName={
                          item.productVariant?.name ?? "Variação"
                        }
                        productVariantImageUrl={
                          item.productVariant?.imageUrl ?? "/placeholder.png"
                        }
                        productVariantPriceInCents={
                          item.productVariant?.priceInCents ?? 0
                        }
                        quantity={item.quantity}
                      />
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>

          {cart?.items && cart?.items.length > 0 && (
            <div className="flex flex-col gap-4">
              <Separator />

              <div className="flex items-center justify-between text-xs font-medium">
                <p>Subtotal</p>
                <p>{formatCentsToBRL(cart?.totalPriceInCents ?? 0)}</p>
              </div>

              <Separator />

              <div className="flex items-center justify-between text-xs font-medium">
                <p>Entrega</p>
                <p>GRÁTIS</p>
              </div>

              <Separator />

              <div className="flex items-center justify-between text-xs font-medium">
                <p>Total</p>
                <p>{formatCentsToBRL(cart?.totalPriceInCents ?? 0)}</p>
              </div>

              <Button
                className="mt-5 rounded-full"
                onClick={() => router.push("/cart/identification")}
              >
                Finalizar compra
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Cart;
