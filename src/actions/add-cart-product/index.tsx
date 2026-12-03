"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";

import { db } from "@/db";
import { cartItemTable, cartTable } from "@/db/schema";
import { auth } from "@/lib/auth";

import { AddProductToCartSchema, addProductToCartSchema } from "./schema";

export const addProductToCart = async (data: AddProductToCartSchema) => {
  addProductToCartSchema.parse(data);
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const productVariant = await db.query.productVariantTable.findFirst({
    where: { id: data.productVariantId },
  });
  if (!productVariant) {
    throw new Error("Product variant not found");
  }
  // Pegar o carrinho do usuário, se não existir, criar um novo carrinho
  const cart = await db.query.cartTable.findFirst({
    where: { userId: session.user.id },
  });

  // verifica se o carrinho existe, se não existir cria um novo carrinho e adiciona o item
  let cartId = cart?.id;
  if (!cartId) {
    const [newCart] = await db
      .insert(cartTable)
      .values({
        userId: session.user.id,
      })
      .returning();
    cartId = newCart.id;
  }

  // verifica se o item já existe no carrinho, se existir atualiza a quantidade, se não existir adiciona um novo item
  const cartItem = await db.query.cartItemTable.findFirst({
    where: {
      cartId,
      productVariantId: data.productVariantId,
    },
  });
  if (cartItem) {
    await db
      .update(cartItemTable)
      .set({
        quantity: cartItem.quantity + data.quantity,
      })
      .where(eq(cartItemTable.id, cartItem.id));
    return;
  }
  await db.insert(cartItemTable).values({
    cartId,
    productVariantId: data.productVariantId,
    quantity: data.quantity,
  });
};
