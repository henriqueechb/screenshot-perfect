import { describe, expect, it } from "vitest";
import {
  addCartItem,
  cartTotals,
  updateQuantity,
  isAuthorizedPickup,
} from "@/features/aerofood/cart";
const burger = { id: "burger", restaurantId: "r1", price: 29.9, weight: 350 };
const fries = { id: "fries", restaurantId: "r1", price: 12, weight: 150 };
const pizza = { id: "pizza", restaurantId: "r2", price: 49, weight: 700 };
describe("AeroFood order rules", () => {
  it("allows only one restaurant per order", () => {
    const items = addCartItem([], burger, [burger, pizza]);
    expect(() => addCartItem(items, pizza, [burger, pizza])).toThrow("apenas um restaurante");
    expect(addCartItem(items, fries, [burger, fries])).toHaveLength(2);
  });
  it("calculates subtotal, quantities, total weight in grams and delivery fee", () => {
    const items = [
      { productId: "burger", quantity: 2 },
      { productId: "fries", quantity: 1 },
    ];
    expect(cartTotals(items, [burger, fries])).toEqual({
      subtotal: 71.8,
      weight: 850,
      fee: 4.9,
      total: 76.7,
    });
  });
  it("updates quantity and removes products when quantity is zero", () => {
    const items = [{ productId: "burger", quantity: 1 }];
    expect(updateQuantity(items, "burger", 3)).toEqual([{ productId: "burger", quantity: 3 }]);
    expect(updateQuantity(items, "burger", 0)).toEqual([]);
    expect(cartTotals([], [burger]).total).toBe(0);
  });
  it("accepts authorized pickup points and rejects residential addresses", () => {
    expect(isAuthorizedPickup("marco-zero")).toBe(true);
    expect(isAuthorizedPickup("arsenal")).toBe(true);
    expect(isAuthorizedPickup("cais")).toBe(true);
    expect(isAuthorizedPickup("Rua da Aurora, 100")).toBe(false);
  });
});
