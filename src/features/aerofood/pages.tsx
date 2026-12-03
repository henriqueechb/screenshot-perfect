import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  MapPin,
  Clock3,
  Drone,
  Star,
  Scale,
  Trash2,
  ShoppingBag,
  ReceiptText,
  UserRound,
  LogOut,
  Settings2,
  ChevronRight,
  PackageCheck,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { restaurants, products, categories, pickupPoints, brl } from "./data";
import { useAero } from "./store";
import { cartTotals } from "./cart";
import { buildAgentOrder, customerStatus, type AgentProgress } from "./agent";
import { readAgentStatus, sendOrderToAgent } from "./agent.functions";
import {
  Back,
  Brand,
  DemoNote,
  Empty,
  ProductCard,
  Quantity,
  RestaurantCard,
  SectionHeading,
} from "./components";
export function RestaurantsPage({
  query = "",
  category = "",
  nearby = false,
}: {
  query?: string;
  category?: string;
  nearby?: boolean;
}) {
  const [search, setSearch] = useState(query);
  const [selected, setSelected] = useState(category);
  const [sort, setSort] = useState(nearby ? "distance" : "featured");
  const normalized = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const filtered = restaurants.filter(
    (r) =>
      (!selected ||
        r.category === selected ||
        (selected === "Bebidas" &&
          products.some((p) => p.restaurantId === r.id && p.id === "soda"))) &&
      normalized(
        `${r.name} ${r.category} ${products
          .filter((p) => p.restaurantId === r.id)
          .map((p) => p.name)
          .join(" ")}`,
      ).includes(normalized(search)),
  );
  const shown =
    sort === "distance"
      ? [...filtered].sort((a, b) => a.distance.localeCompare(b.distance))
      : sort === "rating"
        ? [...filtered].sort((a, b) => b.rating.localeCompare(a.rating))
        : filtered;
  return (
    <main className="container-aero page">
      <h1 className="page-title">Seu próximo sabor favorito</h1>
      <p className="page-subtitle">
        Restaurantes do Recife Antigo, prontos para a sua próxima escolha.
      </p>
      <form className="header-search page-search" onSubmit={(e) => e.preventDefault()}>
        <ShoppingBag />
        <input
          aria-label="Filtrar restaurantes"
          placeholder="Buscar restaurante ou prato"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
      <div className="filter-row">
        <Button
          variant="outline"
          className={!selected ? "selected" : ""}
          onClick={() => setSelected("")}
        >
          Todos
        </Button>
        {categories.map((c) => (
          <Button
            variant="outline"
            key={c.name}
            className={selected === c.name ? "selected" : ""}
            onClick={() => setSelected(c.name)}
          >
            {c.name}
          </Button>
        ))}
      </div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">
          {shown.length} restaurantes encontrados
        </span>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          Ordenar por{" "}
          <select
            aria-label="Ordenar restaurantes"
            className="rounded-md border border-border bg-background p-2 text-foreground"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Destaques</option>
            <option value="distance">Mais próximos</option>
            <option value="rating">Melhor avaliação</option>
          </select>
        </label>
      </div>
      {shown.length ? (
        <div className="restaurant-grid">
          {shown.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Nenhum sabor por aqui ainda</h2>
          <p>Tente outro nome ou escolha uma categoria diferente.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSelected("");
              setSearch("");
            }}
          >
            Limpar filtros
          </Button>
        </div>
      )}
      <DemoNote>
        Avaliações, horários e distâncias são fictícios nesta experiência acadêmica.
      </DemoNote>
    </main>
  );
}
export function MenuPage({ id }: { id: string }) {
  const r = restaurants.find((r) => r.id === id);
  const { unavailable } = useAero();
  if (!r)
    return (
      <main className="container-aero page">
        <Empty
          icon="search"
          title="Restaurante não encontrado"
          description="Explore os restaurantes disponíveis no Recife Antigo."
        />
      </main>
    );
  return (
    <main className="container-aero page">
      <Back />
      <div className="menu-cover">
        <img src={r.image} alt={`Especialidade do ${r.name}`} />
      </div>
      <div className="menu-heading">
        <div className="flex flex-wrap items-center gap-4">
          <h1>{r.name}</h1>
          <span className="status-pill">
            {unavailable.includes(r.id) ? "Fechado" : "Aberto agora"}
          </span>
        </div>
        <p className="page-subtitle mt-3">{r.description}</p>
        <div className="menu-details">
          <span>
            <Star className="text-rating" />
            {r.rating} · demonstrativo
          </span>
          <span>
            <Utensils />
            {r.category}
          </span>
          <span>
            <MapPin />
            {r.location}
          </span>
          <span>
            <Clock3 />
            {r.hours}
          </span>
          <span>
            <Drone />
            Estimativa: {r.time}
          </span>
        </div>
      </div>
      <section className="section">
        <SectionHeading title="Cardápio" subtitle="Feito com cuidado. Escolhido por você." />
        <div className="product-grid">
          {products
            .filter((p) => p.restaurantId === id)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </main>
  );
}
export function ProductPage({ id }: { id: string }) {
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const { add, unavailable } = useAero();
  const navigate = useNavigate();
  if (!product)
    return (
      <main className="container-aero page">
        <Empty
          title="Produto não encontrado"
          description="Escolha outro prato no nosso catálogo."
        />
      </main>
    );
  const r = restaurants.find((r) => r.id === product.restaurantId);
  const disabled = unavailable.includes(product.id) || unavailable.includes(product.restaurantId);
  return (
    <main className="container-aero page">
      <Link
        to="/restaurantes/$restaurantId"
        params={{ restaurantId: product.restaurantId }}
        className="back-link"
      >
        <ChevronRight className="size-4 rotate-180" />
        Voltar ao cardápio
      </Link>
      <div className="detail-layout">
        {product.image ? (
          <img className="detail-image" src={product.image} alt={product.name} />
        ) : (
          <div className="detail-image grid place-items-center text-8xl">🥤</div>
        )}
        <div className="detail-info">
          <Link
            to="/restaurantes/$restaurantId"
            params={{ restaurantId: product.restaurantId }}
            className="text-sm font-medium text-primary"
          >
            {r?.name} <ChevronRight className="inline size-3" />
          </Link>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <span className="price-large">{brl(product.price)}</span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Scale className="size-4 text-primary" />
            Peso por unidade: {product.weight} g
          </div>
          <div className="detail-actions">
            <Quantity value={quantity} onChange={(n) => setQuantity(Math.max(1, n))} />
            <Button
              size="lg"
              disabled={disabled}
              onClick={() => {
                if (add(product, quantity)) void navigate({ to: "/carrinho" });
              }}
            >
              <ShoppingBag />
              {disabled ? "Indisponível" : `Adicionar · ${brl(product.price * quantity)}`}
            </Button>
          </div>
          <DemoNote>
            Seu pedido voa para um ponto de retirada autorizado, nunca para um endereço residencial.
          </DemoNote>
        </div>
      </div>
    </main>
  );
}
function Summary({
  checkout = false,
  children,
}: {
  checkout?: boolean;
  children?: React.ReactNode;
}) {
  const { items } = useAero();
  const totals = cartTotals(items, products);
  return (
    <aside className="summary">
      <h2>Resumo do pedido</h2>
      <div className="summary-line">
        <span>Subtotal</span>
        <span>{brl(totals.subtotal)}</span>
      </div>
      <div className="summary-line">
        <span>Entrega demonstrativa</span>
        <span>{brl(totals.fee)}</span>
      </div>
      <div className="summary-line">
        <small className="flex items-center gap-1.5">
          <Scale className="size-3.5" />
          Peso total
        </small>
        <small>{totals.weight} g</small>
      </div>
      <div className="summary-line summary-total">
        <span>Total</span>
        <span>{brl(totals.total)}</span>
      </div>
      {children ??
        (!checkout && (
          <Button asChild className="full-button">
            <Link to="/checkout">
              Continuar para o checkout <ArrowRight />
            </Link>
          </Button>
        ))}
      <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground">
        Valores simulados. Nenhuma cobrança real.
      </p>
    </aside>
  );
}
export function CartPage() {
  const { items, quantity, clear } = useAero();
  const restaurant = restaurants.find(
    (r) => r.id === products.find((p) => p.id === items[0]?.productId)?.restaurantId,
  );
  return (
    <main className="container-aero page">
      <h1 className="page-title">Seu carrinho</h1>
      <p className="page-subtitle">Quase pronto para ganhar asas.</p>
      {!items.length ? (
        <Empty
          title="Seu carrinho está esperando um sabor"
          description="Escolha um restaurante e adicione seus pratos favoritos."
        />
      ) : (
        <div className="two-column">
          <section>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">{restaurant?.name}</h2>
              <Button variant="ghost" size="sm" onClick={clear}>
                <Trash2 />
                Esvaziar
              </Button>
            </div>
            {items.map((item) => {
              const p = products.find((p) => p.id === item.productId);
              if (!p) return null;
              return (
                <div className="cart-row" key={item.productId}>
                  {p.image && <img src={p.image} alt={p.name} />}
                  <div className="cart-item-info">
                    <Link to="/produto/$productId" params={{ productId: p.id }}>
                      <h3>{p.name}</h3>
                    </Link>
                    <small>{p.weight} g por unidade</small>
                    <strong>{brl(p.price * item.quantity)}</strong>
                  </div>
                  <Quantity value={item.quantity} onChange={(n) => quantity(p.id, n)} />
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Remover ${p.name}`}
                    onClick={() => quantity(p.id, 0)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              );
            })}
            <Link
              to="/restaurantes/$restaurantId"
              params={{ restaurantId: restaurant?.id ?? "burger-lab" }}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Adicionar mais itens <ArrowRight className="size-4" />
            </Link>
            <DemoNote>
              Um restaurante por pedido. Para pedir em outro restaurante, finalize ou esvazie este
              carrinho.
            </DemoNote>
          </section>
          <Summary />
        </div>
      )}
    </main>
  );
}
export function PickupPage() {
  const { pickupId, setPickup, items } = useAero();
  return (
    <main className="container-aero page">
      <h1 className="page-title">Onde seu pedido vai pousar?</h1>
      <p className="page-subtitle">Escolha um ponto de retirada autorizado no Recife Antigo.</p>
      <DemoNote>
        Pontos fictícios para a simulação acadêmica. Endereços residenciais não estão disponíveis.
      </DemoNote>
      <div className="pickup-grid">
        {pickupPoints.map((p) => (
          <article className={`pickup-card ${pickupId === p.id ? "chosen" : ""}`} key={p.id}>
            <MapPin />
            <h2>{p.name}</h2>
            <p>{p.address}</p>
            <p>{p.description}</p>
            <small>{p.distance}</small>
            <Button
              variant={pickupId === p.id ? "default" : "outline"}
              className="pickup-select"
              onClick={() => {
                setPickup(p.id);
                toast.success(`Ponto de retirada: ${p.name}`);
              }}
            >
              {pickupId === p.id ? (
                <>
                  <Check />
                  Selecionado
                </>
              ) : (
                "Selecionar ponto"
              )}
            </Button>
          </article>
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <Button asChild>
          <Link to={items.length ? "/checkout" : "/restaurantes"}>
            {items.length ? "Continuar para o checkout" : "Escolher meu pedido"}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}
export function CheckoutPage() {
  const { items, user, pickupId, placeOrder } = useAero();
  const [note, setNote] = useState("");
  const [accepted, setAccepted] = useState(false);
  const navigate = useNavigate();
  const point = pickupPoints.find((p) => p.id === pickupId);
  if (!items.length)
    return (
      <main className="container-aero page">
        <Empty
          title="Escolha seu pedido primeiro"
          description="Adicione um prato ao carrinho para continuar."
        />
      </main>
    );
  return (
    <main className="container-aero page">
      <Link to="/carrinho" className="back-link">
        <ChevronRight className="size-4 rotate-180" />
        Voltar ao carrinho
      </Link>
      <h1 className="page-title">Vamos finalizar seu pedido?</h1>
      <p className="page-subtitle">Confira os detalhes antes de confirmar.</p>
      <DemoNote />
      <div className="two-column">
        <section>
          <div className="checkout-section">
            <h2>1. Quem vai retirar?</h2>
            {user ? (
              <p>
                <strong>{user.name}</strong>
                <br />
                {user.email}
              </p>
            ) : (
              <>
                <p>Identifique-se para criar seu pedido demonstrativo.</p>
                <Button asChild variant="outline" className="mt-4">
                  <Link to="/login">
                    Entrar no modo demonstrativo <ArrowRight />
                  </Link>
                </Button>
              </>
            )}
          </div>
          <div className="checkout-section">
            <div className="flex items-center justify-between gap-3">
              <h2>2. Ponto de retirada</h2>
              <Button asChild variant="link" size="sm">
                <Link to="/pontos-de-retirada">Alterar</Link>
              </Button>
            </div>
            <p className="flex items-start gap-3">
              <MapPin className="size-5 text-primary" />
              <span>
                <strong>{point?.name}</strong>
                <br />
                {point?.address}
              </span>
            </p>
          </div>
          <div className="checkout-section">
            <h2>3. Pagamento</h2>
            <label className="flex items-center gap-3 text-sm">
              <input type="radio" checked readOnly name="payment" />
              Pagamento simulado · sem cobrança
            </label>
            <div className="form-field">
              <label htmlFor="note">Observações do pedido (opcional)</label>
              <textarea
                id="note"
                rows={3}
                value={note}
                maxLength={300}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Algum cuidado especial com o seu pedido?"
              />
            </div>
          </div>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-0.5"
            />
            Entendo que este é um pedido demonstrativo, sem pagamento ou entrega real.
          </label>
        </section>
        <Summary checkout>
          <div className="space-y-3 border-t border-border pt-4">
            {items.map((i) => {
              const p = products.find((p) => p.id === i.productId);
              return p ? (
                <div key={i.productId} className="flex justify-between gap-2 text-xs">
                  <span>
                    {i.quantity}× {p.name}
                  </span>
                  <span>{brl(p.price * i.quantity)}</span>
                </div>
              ) : null;
            })}
          </div>
          <Button
            className="full-button"
            disabled={!user || !accepted}
            onClick={() => {
              const order = placeOrder(note);
              if (order) {
                toast.success("Pedido demonstrativo criado!");
                const restaurant = restaurants.find((r) => r.id === order.restaurantId);
                const pickup = pickupPoints.find((p) => p.id === order.pickupId);
                if (restaurant && pickup)
                  void sendOrderToAgent({
                    data: buildAgentOrder(order, restaurant, pickup, user?.name),
                  }).then((result) => {
                    if (result.ok) toast.success("Pedido enviado ao agente AeroFood");
                    else if (result.reason !== "disabled")
                      toast.error("O agente AeroFood não recebeu o pedido", {
                        description: result.message,
                      });
                  });
                void navigate({ to: "/pedido/$orderId", params: { orderId: order.id } });
              }
            }}
          >
            Confirmar pedido demonstrativo <ArrowRight />
          </Button>
        </Summary>
      </div>
    </main>
  );
}
export function AuthPage({ signup = false }: { signup?: boolean }) {
  const { signIn, items } = useAero();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  function submit(e: FormEvent) {
    e.preventDefault();
    signIn(name.trim() || email.split("@")[0] || "Visitante", email);
    toast.success("Perfil demonstrativo ativado");
    void navigate({ to: items.length ? "/checkout" : "/perfil" });
  }
  return (
    <main className="container-aero page">
      <div className="auth-layout">
        <Brand />
        <h1>{signup ? "Seu próximo sabor começa aqui" : "Bom te ver por aqui"}</h1>
        <p className="page-subtitle mt-2">
          {signup
            ? "Crie um perfil para explorar a AeroFood."
            : "Entre e continue sua experiência AeroFood."}
        </p>
        <DemoNote>
          Acesso demonstrativo, sem autenticação real. Use dados fictícios. Sua senha não é
          armazenada.
        </DemoNote>
        <form onSubmit={submit}>
          {signup && (
            <div className="form-field">
              <label htmlFor="name">Seu nome</label>
              <input
                id="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como podemos te chamar?"
              />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
            />
          </div>
          <div className="form-field">
            <label htmlFor="password">Senha demonstrativa</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={signup ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo de 6 caracteres fictícios"
            />
          </div>
          <Button type="submit" className="auth-submit">
            {signup ? "Criar perfil demonstrativo" : "Entrar no modo demonstrativo"}
            <ArrowRight />
          </Button>
        </form>
        <p className="auth-switch">
          {signup ? "Já tem um perfil? " : "Ainda não tem um perfil? "}
          <Link to={signup ? "/login" : "/cadastro"}>{signup ? "Entrar" : "Cadastre-se"}</Link>
        </p>
      </div>
    </main>
  );
}
export function ProfilePage() {
  const { user, signOut, signIn } = useAero();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  return (
    <main className="container-aero page">
      <h1 className="page-title">Seu perfil</h1>
      {!user ? (
        <div className="empty-state">
          <UserRound />
          <h2>Uma experiência com a sua cara</h2>
          <p>Entre para acessar seu perfil e seus pedidos demonstrativos.</p>
          <Button asChild>
            <Link to="/login">
              Entrar <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="profile-layout">
          <div className="profile-avatar">{user.name.slice(0, 1).toUpperCase()}</div>
          <h2 className="font-display text-2xl font-semibold">{user.name}</h2>
          <p className="page-subtitle mt-2">{user.email}</p>
          <span className="status-pill mt-3">Perfil demonstrativo</span>
          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                signIn(name, email);
                setEditing(false);
                toast.success("Perfil atualizado");
              }}
            >
              <div className="form-field">
                <label htmlFor="profile-name">Nome</label>
                <input
                  id="profile-name"
                  value={name}
                  required
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="profile-email">E-mail</label>
                <input
                  id="profile-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button type="submit" className="mt-4">
                <Check />
                Salvar alterações
              </Button>
            </form>
          ) : (
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => {
                setName(user.name);
                setEmail(user.email);
                setEditing(true);
              }}
            >
              <Settings2 />
              Editar perfil
            </Button>
          )}
          <div className="profile-menu">
            <Link to="/pedidos">
              <ReceiptText />
              Meus pedidos
              <ChevronRight />
            </Link>
            <Link to="/pontos-de-retirada">
              <MapPin />
              Meu ponto de retirada
              <ChevronRight />
            </Link>
            <Link to="/gestao">
              <Utensils />
              Área de gestão demonstrativa
              <ChevronRight />
            </Link>
          </div>
          <Button variant="ghost" className="mt-5" onClick={signOut}>
            <LogOut />
            Sair do perfil
          </Button>
          <DemoNote>Os dados desta demonstração ficam apenas nesta sessão do navegador.</DemoNote>
        </div>
      )}
    </main>
  );
}
export function OrdersPage() {
  const { orders, user } = useAero();
  const ownOrders = orders.filter((o) => o.customerId === user?.id);
  return (
    <main className="container-aero page">
      <h1 className="page-title">Meus pedidos</h1>
      <p className="page-subtitle">Cada pedido, uma nova história de sabor.</p>
      {!user ? (
        <div className="empty-state">
          <ReceiptText />
          <h2>Seus pedidos ficam aqui</h2>
          <p>Entre no perfil demonstrativo para consultar seu histórico.</p>
          <Button asChild>
            <Link to="/login">
              Entrar <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : !ownOrders.length ? (
        <Empty
          title="Seu primeiro pedido está por vir"
          description="Explore o catálogo e descubra seu próximo favorito."
          icon="orders"
        />
      ) : (
        <>
          <DemoNote />
          {ownOrders.map((o) => {
            const r = restaurants.find((r) => r.id === o.restaurantId);
            return (
              <article className="order-card" key={o.id}>
                <img src={r?.image} alt={r?.name ?? "Restaurante"} />
                <div className="order-card-info">
                  <h3>
                    {r?.name} <span className="status-pill ml-2">{o.status}</span>
                  </h3>
                  <p>
                    {o.id} · {new Date(o.createdAt).toLocaleString("pt-BR")} ·{" "}
                    {o.items.reduce((n, i) => n + i.quantity, 0)} itens
                  </p>
                  <p>
                    {pickupPoints.find((p) => p.id === o.pickupId)?.name} ·{" "}
                    <strong>{brl(o.total)}</strong>
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link to="/pedido/$orderId" params={{ orderId: o.id }}>
                    Ver pedido <ArrowRight />
                  </Link>
                </Button>
              </article>
            );
          })}
        </>
      )}
    </main>
  );
}
function useAgentProgress(orderId: string | undefined) {
  const { updateStatus, orders } = useAero();
  const [progress, setProgress] = useState<AgentProgress | null>(null);
  const current = orders.find((o) => o.id === orderId)?.status;
  useEffect(() => {
    if (!orderId) return;
    let stopped = false;
    const poll = async () => {
      const result = await readAgentStatus({ data: { externalId: orderId } }).catch(() => null);
      if (stopped || !result?.ok || !result.order) return;
      setProgress(result.order);
    };
    void poll();
    const timer = setInterval(() => void poll(), 5000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [orderId]);
  useEffect(() => {
    if (!orderId || !progress || current === "Concluído") return;
    const next = customerStatus(progress);
    if (next !== current) updateStatus(orderId, next);
  }, [orderId, progress, current, updateStatus]);
  return progress;
}
export function TrackingPage({ id }: { id: string }) {
  const { orders, user } = useAero();
  const order = orders.find((o) => o.id === id && o.customerId === user?.id);
  const agent = useAgentProgress(order?.id);
  if (!order)
    return (
      <main className="container-aero page">
        <Empty
          icon="orders"
          title="Pedido não encontrado nesta sessão"
          description="Consulte seus pedidos no perfil demonstrativo que os criou."
        />
      </main>
    );
  const r = restaurants.find((r) => r.id === order.restaurantId);
  const point = pickupPoints.find((p) => p.id === order.pickupId);
  const stage = ["Recebido", "Em preparo", "Pronto para retirada", "Concluído"].indexOf(
    order.status,
  );
  return (
    <main className="container-aero page">
      <div className="tracking-layout">
        <Link to="/pedidos" className="back-link">
          <ChevronRight className="size-4 rotate-180" />
          Meus pedidos
        </Link>
        <div className="tracking-heading">
          <Drone />
          <h1>Seu pedido ganhou asas!</h1>
          <p className="page-subtitle mt-3">
            {order.id} · {r?.name}
          </p>
          <span className="status-pill mt-4">{order.status} · demonstração</span>
        </div>
        <DemoNote>
          Pedido demonstrativo. Nenhum drone está em voo. As etapas podem ser alteradas manualmente
          na área de gestão; a simulação 3D será integrada futuramente.
        </DemoNote>
        {agent && (
          <div className="checkout-section">
            <h2>Agente AeroFood</h2>
            <p>
              <strong>{agent.paused ? "Entrega impactada" : agent.label}</strong>
              <br />
              Pedido {agent.orderId} na central de drones
              {agent.drone ? ` · drone ${agent.drone}` : ""}
            </p>
          </div>
        )}
        <div className="timeline">
          {[
            {
              title: "Pedido recebido",
              text: "Seu pedido demonstrativo foi registrado.",
              icon: ReceiptText,
            },
            {
              title: "Em preparo",
              text: "Etapa demonstrativa de preparação no restaurante.",
              icon: Utensils,
            },
            {
              title: "Pronto para retirada",
              text: `Ponto selecionado: ${point?.name}. Entrega real não disponível.`,
              icon: MapPin,
            },
            { title: "Concluído", text: "Conclusão demonstrativa do pedido.", icon: PackageCheck },
          ].map((step, i) => (
            <div className={`timeline-step ${i <= stage ? "done" : ""}`} key={step.title}>
              <span className="timeline-dot">
                {i <= stage ? <Check className="size-4" /> : <step.icon className="size-4" />}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="checkout-section">
          <h2>Ponto de retirada</h2>
          <p>
            <strong>{point?.name}</strong>
            <br />
            {point?.address}
          </p>
        </div>
        <div className="checkout-section">
          <h2>Detalhes do pedido</h2>
          {order.items.map((i) => {
            const p = products.find((p) => p.id === i.productId);
            return p ? (
              <div className="summary-line" key={i.productId}>
                <span>
                  {i.quantity}× {p.name}
                </span>
                <span>{brl(p.price * i.quantity)}</span>
              </div>
            ) : null;
          })}
          <div className="summary-line">
            <span>Peso total</span>
            <span>{order.weight} g</span>
          </div>
          <div className="summary-line summary-total">
            <span>Total com entrega</span>
            <span>{brl(order.total)}</span>
          </div>
          {order.note && <p className="mt-4 text-muted-foreground">Observações: {order.note}</p>}
          <p className="mt-4 text-xs text-muted-foreground">
            Criado em {new Date(order.createdAt).toLocaleString("pt-BR")}
          </p>
        </div>
        <Button asChild>
          <Link to="/restaurantes">
            Explorar mais sabores <ArrowRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}
export function ManagementPage() {
  const { unavailable, toggleAvailability, orders, updateStatus } = useAero();
  const [restaurantId, setRestaurantId] = useState("burger-lab");
  const [tab, setTab] = useState("menu");
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const restaurantOrders = orders.filter((o) => o.restaurantId === restaurantId);
  return (
    <main className="container-aero page">
      <h1 className="page-title">Área do restaurante</h1>
      <p className="page-subtitle">Cardápio e pedidos, no mesmo lugar.</p>
      <DemoNote>
        Área de gestão demonstrativa, sem controle de acesso real. Alterações valem apenas para esta
        sessão.
      </DemoNote>
      <div className="flex flex-wrap items-center gap-5">
        <label className="form-field mt-0 min-w-56">
          <span className="text-xs font-semibold">Restaurante</span>
          <select value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)}>
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 text-sm">
          <Switch
            checked={!unavailable.includes(restaurantId)}
            onCheckedChange={() => toggleAvailability(restaurantId)}
            aria-label="Restaurante aberto"
          />
          Restaurante {unavailable.includes(restaurantId) ? "fechado" : "aberto"}
        </label>
      </div>
      <div className="filter-row">
        <Button variant={tab === "menu" ? "default" : "outline"} onClick={() => setTab("menu")}>
          <Utensils />
          Cardápio
        </Button>
        <Button variant={tab === "orders" ? "default" : "outline"} onClick={() => setTab("orders")}>
          <ReceiptText />
          Pedidos ({restaurantOrders.length})
        </Button>
      </div>
      {tab === "menu" ? (
        <div className="management-list">
          <h2 className="font-display text-xl font-semibold">Cardápio · {restaurant?.name}</h2>
          {products
            .filter((p) => p.restaurantId === restaurantId)
            .map((p) => (
              <div className="management-row" key={p.id}>
                {p.image && <img src={p.image} alt={p.name} />}
                <div>
                  <h3>{p.name}</h3>
                  <p>
                    {brl(p.price)} · {p.weight} g
                  </p>
                </div>
                <label className="flex items-center gap-3 text-xs">
                  <Switch
                    checked={!unavailable.includes(p.id)}
                    onCheckedChange={() => toggleAvailability(p.id)}
                    aria-label={`Disponibilidade de ${p.name}`}
                  />
                  {unavailable.includes(p.id) ? "Indisponível" : "Disponível"}
                </label>
              </div>
            ))}
        </div>
      ) : !restaurantOrders.length ? (
        <Empty
          icon="orders"
          title="Nenhum pedido por enquanto"
          description="Os pedidos demonstrativos deste restaurante aparecerão aqui."
        />
      ) : (
        restaurantOrders.map((o) => (
          <div key={o.id} className="management-row">
            <ReceiptText className="size-6 text-primary" />
            <div>
              <h3>
                {o.id} · {brl(o.total)}
              </h3>
              <p>
                {o.weight} g · {pickupPoints.find((p) => p.id === o.pickupId)?.name}
              </p>
              <p>
                {o.items
                  .map((i) => `${i.quantity}× ${products.find((p) => p.id === i.productId)?.name}`)
                  .join(", ")}
              </p>
            </div>
            <label className="form-field mt-0">
              <span className="text-xs">Etapa demonstrativa</span>
              <select
                aria-label={`Status do pedido ${o.id}`}
                value={o.status}
                onChange={(e) => {
                  updateStatus(o.id, e.target.value);
                  toast.success("Etapa demonstrativa atualizada");
                }}
              >
                {["Recebido", "Em preparo", "Pronto para retirada", "Concluído"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
        ))
      )}
    </main>
  );
}
