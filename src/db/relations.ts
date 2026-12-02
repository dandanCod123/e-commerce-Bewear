import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  userTable: {
    shippingAddresses: r.many.shippingAddressTable(),
    cart: r.one.cartTable({
      from: r.userTable.id,
      to: r.cartTable.userId,
    }),
    orders: r.many.orderTable(),
  },
  categoryTable: {
    products: r.many.productTable(),
  },
  productTable: {
    category: r.one.categoryTable({
      from: r.productTable.categoryId,
      to: r.categoryTable.id,
    }),
    variants: r.many.productVariantTable(),
  },
  productVariantTable: {
    product: r.one.productTable({
      from: r.productVariantTable.productId,
      to: r.productTable.id,
    }),
    cartItems: r.many.cartItemTable(),
    orderItems: r.many.orderItemTable(),
  },
  shippingAddressTable: {
    user: r.one.userTable({
      from: r.shippingAddressTable.userId,
      to: r.userTable.id,
    }),
    cart: r.one.cartTable({
      from: r.shippingAddressTable.id,
      to: r.cartTable.shippingAddressId,
    }),
    orders: r.many.orderTable(),
  },
  cartTable: {
    user: r.one.userTable({
      from: r.cartTable.userId,
      to: r.userTable.id,
    }),
    shippingAddress: r.one.shippingAddressTable({
      from: r.cartTable.shippingAddressId,
      to: r.shippingAddressTable.id,
    }),
    items: r.many.cartItemTable(),
  },
  cartItemTable: {
    cart: r.one.cartTable({
      from: r.cartItemTable.cartId,
      to: r.cartTable.id,
    }),
    productVariant: r.one.productVariantTable({
      from: r.cartItemTable.productVariantId,
      to: r.productVariantTable.id,
    }),
  },
  orderTable: {
    user: r.one.userTable({
      from: r.orderTable.userId,
      to: r.userTable.id,
    }),
    shippingAddress: r.one.shippingAddressTable({
      from: r.orderTable.shippingAddressId,
      to: r.shippingAddressTable.id,
    }),
    items: r.many.orderItemTable(),
  },
  orderItemTable: {
    order: r.one.orderTable({
      from: r.orderItemTable.orderId,
      to: r.orderTable.id,
    }),
    productVariant: r.one.productVariantTable({
      from: r.orderItemTable.productVariantId,
      to: r.productVariantTable.id,
    }),
  },
}));
