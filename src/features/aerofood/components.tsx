import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  Search,
  UserRound,
  ShoppingBag,
  Home,
  ReceiptText,
  ChevronDown,
  Star,
  Drone,
  Plus,
  Minus,
  Info,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAero } from "./store";
import { brl, pickupPoints, restaurants, type Restaurant, type Product } from "./data";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="AeroFood início">
      <svg className="brand-mark" viewBox="0 0 50 50" aria-hidden="true">
        <path d="M5 44 23 7Q26 2 29 8L47 44H36L25 20 14 44Z" fill="var(--aero-purple)" />
        <path d="M4 43Q23 26 47 23L42 33Q24 31 4 43Z" fill="var(--sky-cyan)" />
      </svg>
      <span>
        Aero<span className="brand-food">Food</span>
      </span>
    </Link>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const { items, pickupId, user } = useAero();
  const point = pickupPoints.find((p) => p.id === pickupId);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  return (
    <>
      <header className="site-header">
        <div className="container-aero header-main">
          <Brand />
          <Button variant="ghost" asChild className="header-location">
            <Link to="/pontos-de-retirada">
              <MapPin className="text-primary" />
              <span>
                <small>RETIRAR EM</small>
                <strong>{point?.name} · Recife</strong>
              </span>
              <ChevronDown className="size-3" />
            </Link>
          </Button>
          <form
            className="header-search"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({ to: "/restaurantes", search: { q: query } });
            }}
          >
            <Search />
            <input
              aria-label="Buscar comida ou restaurante"
              placeholder="O que você quer comer hoje?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <div className="header-actions">
            <Link to={user ? "/perfil" : "/login"} className="profile-link">
              <UserRound className="size-5 text-primary" />
              <span>{user ? user.name.split(" ")[0] : "Entrar"}</span>
            </Link>
            <Button asChild variant="ghost" size="icon" className="cart-link">
              <Link to="/carrinho" aria-label="Carrinho">
                <ShoppingBag className="size-5 text-primary" />
                {items.length > 0 && (
                  <span className="cart-count">
                    {items.reduce((sum, i) => sum + i.quantity, 0)}
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
        <nav className="container-aero nav-row">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "active" }}>
            <Home />
            Início
          </Link>
          <Link to="/restaurantes" activeProps={{ className: "active" }}>
            <Search />
            Restaurantes
          </Link>
          <Link to="/pedidos" activeProps={{ className: "active" }}>
            <ReceiptText />
            Meus pedidos
          </Link>
          <Link to="/pontos-de-retirada" activeProps={{ className: "active" }}>
            <MapPin />
            Pontos de retirada
          </Link>
          <div className="nav-region">
            <span />
            Operação demonstrativa · Recife, PE
          </div>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <div className="container-aero footer-inner">
          <Brand />
          <p>
            © 2026 AeroFood · Sua fome ganhou asas. · Projeto acadêmico, pedidos demonstrativos.
          </p>
          <Link to="/gestao">
            Área do restaurante <ArrowRight className="inline size-3" />
          </Link>
        </div>
      </footer>
      <nav className="mobile-nav" aria-label="Navegação principal">
        <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "active" }}>
          <Home />
          Início
        </Link>
        <Link to="/restaurantes" activeProps={{ className: "active" }}>
          <Search />
          Buscar
        </Link>
        <Link to="/pedidos" activeProps={{ className: "active" }}>
          <ReceiptText />
          Pedidos
        </Link>
        <Link to="/perfil" activeProps={{ className: "active" }}>
          <UserRound />
          Perfil
        </Link>
      </nav>
    </>
  );
}
export function RestaurantCard({ restaurant: r }: { restaurant: Restaurant }) {
  const { unavailable } = useAero();
  return (
    <Link
      to="/restaurantes/$restaurantId"
      params={{ restaurantId: r.id }}
      className="restaurant-card"
    >
      <div className="restaurant-photo">
        <img src={r.image} alt={`Prato do ${r.name}`} loading="lazy" />
        {r.badge && (
          <span className={`photo-badge ${r.badge === "Entrega grátis" ? "free" : ""}`}>
            {r.badge === "Mais pedido" && <Leaf className="size-2.5" />}
            {r.badge === "Entrega grátis" ? "Seleção AeroFood" : r.badge}
          </span>
        )}
      </div>
      <div className="restaurant-content">
        <div className="restaurant-name">
          <h3>{r.name}</h3>
          <span className="rating">
            <Star />
            {r.rating}
          </span>
        </div>
        <p className="restaurant-meta">
          {r.category} <span className="mx-1">·</span> {r.distance}
        </p>
        <div className="restaurant-delivery">
          <Drone />
          <span className="delivery-label">
            {unavailable.includes(r.id) ? "Fechado" : "Entrega por drone"}
          </span>
          <span className="time">{r.time}</span>
        </div>
      </div>
    </Link>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  const { add, unavailable } = useAero();
  const r = restaurants.find((r) => r.id === p.restaurantId);
  return (
    <article className="product-card">
      <Link to="/produto/$productId" params={{ productId: p.id }} className="product-photo">
        {p.image ? (
          <img src={p.image} alt={p.name} loading="lazy" />
        ) : (
          <div className="grid h-full place-items-center text-6xl">🥤</div>
        )}
      </Link>
      <div className="product-info">
        <Link to="/produto/$productId" params={{ productId: p.id }}>
          <h3>{p.name}</h3>
        </Link>
        <p>
          {r?.name} · {p.weight} g
        </p>
        <div className="product-price">
          <strong>{brl(p.price)}</strong>
          <Button
            size="icon"
            variant="secondary"
            className="add-product"
            aria-label={`Adicionar ${p.name}`}
            disabled={unavailable.includes(p.id) || unavailable.includes(p.restaurantId)}
            onClick={() => add(p)}
          >
            <Plus />
          </Button>
        </div>
      </div>
    </article>
  );
}
export function SectionHeading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
export function DemoNote({ children }: { children?: ReactNode }) {
  return (
    <div className="simulation-note">
      <Info />
      <span>
        {children ??
          "Experiência demonstrativa. Nenhum pagamento será cobrado e nenhum drone será acionado."}
      </span>
    </div>
  );
}
export function Back({ label = "Voltar aos restaurantes" }: { label?: string }) {
  return (
    <Link to="/restaurantes" className="back-link">
      <ArrowLeft className="size-3.5" />
      {label}
    </Link>
  );
}
export function Quantity({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="quantity-control">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Diminuir quantidade"
        onClick={() => onChange(value - 1)}
      >
        <Minus />
      </Button>
      <span>{value}</span>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Aumentar quantidade"
        onClick={() => onChange(value + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
export function Empty({
  title,
  description,
  icon = "cart",
}: {
  title: string;
  description: string;
  icon?: "cart" | "orders" | "search";
}) {
  const Icon = icon === "orders" ? ReceiptText : icon === "search" ? Search : ShoppingBag;
  return (
    <div className="empty-state">
      <Icon />
      <h2>{title}</h2>
      <p>{description}</p>
      <Button asChild>
        <Link to="/restaurantes">
          Explorar restaurantes <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
