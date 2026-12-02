export interface CartItem {
  productId: string;
  quantity: number;
}
export interface PricedProduct {
  id: string;
  restaurantId: string;
  price: number;
  weight: number;
}
export const DELIVERY_FEE = 4.9;
export function addCartItem(
  items: CartItem[],
  product: PricedProduct,
  products: PricedProduct[],
): CartItem[] {
  const current = products.find((p) => p.id === items[0]?.productId);
  if (current && current.restaurantId !== product.restaurantId)
    throw new Error("Um pedido pode conter produtos de apenas um restaurante.");
  const existing = items.find((item) => item.productId === product.id);
  return existing
    ? items.map((item) =>
        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    : [...items, { productId: product.id, quantity: 1 }];
}
export function updateQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  return quantity <= 0
    ? items.filter((item) => item.productId !== productId)
    : items.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.floor(quantity) } : item,
      );
}
export function cartTotals(items: CartItem[], products: PricedProduct[]) {
  const subtotal = items.reduce(
    (sum, item) =>
      sum + (products.find((p) => p.id === item.productId)?.price ?? 0) * item.quantity,
    0,
  );
  const weight = items.reduce(
    (sum, item) =>
      sum + (products.find((p) => p.id === item.productId)?.weight ?? 0) * item.quantity,
    0,
  );
  const fee = items.length ? DELIVERY_FEE : 0;
  return { subtotal, weight, fee, total: Math.round((subtotal + fee) * 100) / 100 };
}
export const authorizedPointIds = ["marco-zero", "arsenal", "cais"];
export function isAuthorizedPickup(id: string): boolean {
  return authorizedPointIds.includes(id);
}
