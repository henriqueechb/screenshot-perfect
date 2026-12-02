import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { addCartItem, cartTotals, isAuthorizedPickup, updateQuantity, type CartItem } from "./cart";
import { products, restaurants, pickupPoints, type Product } from "./data";
export interface DemoUser {
  name: string;
  email: string;
  id: string;
}
export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  items: CartItem[];
  weight: number;
  pickupId: string;
  collection: string;
  total: number;
  status: string;
  createdAt: string;
  note: string;
}
interface Store {
  items: CartItem[];
  pickupId: string;
  user: DemoUser | null;
  orders: Order[];
  unavailable: string[];
  add: (p: Product, quantity?: number) => boolean;
  quantity: (id: string, n: number) => void;
  clear: () => void;
  setPickup: (id: string) => void;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  placeOrder: (note: string) => Order | undefined;
  toggleAvailability: (id: string) => void;
  updateStatus: (id: string, status: string) => void;
}
const StoreContext = createContext<Store | null>(null);
export function AeroProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [pickupId, setPickupId] = useState("marco-zero");
  const [user, setUser] = useState<DemoUser | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem("aerofood-demo") ?? "null");
      if (saved && typeof saved === "object") {
        const value = saved as Partial<{
          items: CartItem[];
          pickupId: string;
          user: DemoUser;
          orders: Order[];
          unavailable: string[];
        }>;
        if (Array.isArray(value.items))
          setItems(
            value.items.filter(
              (i) =>
                products.some((p) => p.id === i.productId) &&
                Number.isInteger(i.quantity) &&
                i.quantity > 0,
            ),
          );
        if (value.pickupId && isAuthorizedPickup(value.pickupId)) setPickupId(value.pickupId);
        if (value.user?.name && value.user.email) setUser(value.user);
        if (Array.isArray(value.orders)) setOrders(value.orders);
        if (Array.isArray(value.unavailable)) setUnavailable(value.unavailable);
      }
    } catch {
      sessionStorage.removeItem("aerofood-demo");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      sessionStorage.setItem(
        "aerofood-demo",
        JSON.stringify({ items, pickupId, user, orders, unavailable }),
      );
  }, [ready, items, pickupId, user, orders, unavailable]);
  function add(product: Product, quantity = 1) {
    if (
      !product.available ||
      unavailable.includes(product.id) ||
      unavailable.includes(product.restaurantId)
    ) {
      toast.error("Este item está indisponível no momento.");
      return false;
    }
    try {
      let next = items;
      for (let i = 0; i < quantity; i++) next = addCartItem(next, product, products);
      setItems(next);
      toast.success("Adicionado ao carrinho", { description: product.name });
      return true;
    } catch {
      toast.error("Um restaurante por pedido", {
        description: "Finalize ou esvazie o carrinho antes de escolher outro restaurante.",
      });
      return false;
    }
  }
  function placeOrder(note: string) {
    if (!items.length || !isAuthorizedPickup(pickupId) || !user) return;
    if (
      items.some((i) => {
        const p = products.find((p) => p.id === i.productId);
        return !p || unavailable.includes(p.id) || unavailable.includes(p.restaurantId);
      })
    ) {
      toast.error("Um item ficou indisponível. Atualize seu carrinho.");
      return;
    }
    const restaurant = restaurants.find(
      (r) => r.id === products.find((p) => p.id === items[0]?.productId)?.restaurantId,
    );
    const pickup = pickupPoints.find((p) => p.id === pickupId);
    if (!restaurant || !pickup) return;
    const totals = cartTotals(items, products);
    const order: Order = {
      id: `AF-${Date.now().toString().slice(-6)}`,
      customerId: user.id,
      restaurantId: restaurant.id,
      items: [...items],
      weight: totals.weight,
      pickupId: pickup.id,
      collection: restaurant.location,
      total: totals.total,
      status: "Recebido",
      createdAt: new Date().toISOString(),
      note,
    };
    setOrders((prev) => [order, ...prev]);
    setItems([]);
    return order;
  }
  return (
    <StoreContext.Provider
      value={{
        items,
        pickupId,
        user,
        orders,
        unavailable,
        add,
        quantity: (id, n) => setItems((prev) => updateQuantity(prev, id, n)),
        clear: () => setItems([]),
        setPickup: (id) => {
          if (isAuthorizedPickup(id)) setPickupId(id);
        },
        signIn: (name, email) => setUser({ name, email, id: `demo-${email.toLowerCase()}` }),
        signOut: () => setUser(null),
        placeOrder,
        toggleAvailability: (id) =>
          setUnavailable((prev) =>
            prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
          ),
        updateStatus: (id, status) =>
          setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o))),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
export function useAero() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("AeroProvider required");
  return store;
}
