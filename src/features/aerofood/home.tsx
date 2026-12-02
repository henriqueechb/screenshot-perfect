import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Drone,
  MapPin,
  ShieldCheck,
  Leaf,
  ShoppingBag,
  CircleCheck,
  Clock3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, images, products, restaurants } from "./data";
import { ProductCard, RestaurantCard, SectionHeading } from "./components";
export function HomePage() {
  return (
    <main className="container-aero home-main">
      <section className="hero-banner">
        <img src={images.hero} alt="Drone de entrega sobre o Marco Zero, no Recife" />
        <div className="hero-copy">
          <span className="eyebrow">
            <Drone /> O futuro do delivery chegou ao Recife
          </span>
          <h1>
            Sua fome
            <br />
            ganhou <span>asas.</span>
          </h1>
          <p>
            Seus restaurantes favoritos, agora pelo céu.
            <br />
            Peça, acompanhe e retire pertinho de você.
          </p>
          <Button asChild className="hero-cta">
            <Link to="/restaurantes">
              Explorar restaurantes <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="hero-location">
          <MapPin />
          <div>
            <strong>Marco Zero</strong>
            <small>Recife, Pernambuco</small>
          </div>
        </div>
      </section>
      <div className="benefits">
        <div className="benefit">
          <Drone />
          <div>
            <strong>Delivery nas alturas</strong>
            <small>Uma nova forma de receber seu pedido</small>
          </div>
        </div>
        <div className="benefit">
          <MapPin />
          <div>
            <strong>Retirada perto de você</strong>
            <small>Pontos autorizados no Recife Antigo</small>
          </div>
        </div>
        <div className="benefit">
          <ShieldCheck />
          <div>
            <strong>Mais cuidado, do início ao fim</strong>
            <small>Seu pedido acompanhado em cada etapa</small>
          </div>
        </div>
        <div className="benefit">
          <Leaf />
          <div>
            <strong>Um futuro mais leve</strong>
            <small>Tecnologia que conecta e transforma</small>
          </div>
        </div>
      </div>
      <section className="section">
        <SectionHeading title="O que vai ser hoje?" />
        <div className="category-row">
          {categories.map((c) => (
            <Link
              key={c.name}
              to="/restaurantes"
              search={{ categoria: c.name }}
              className="category"
            >
              <div className={`category-image ${c.emoji ? "beverage" : ""}`}>
                {c.image ? <img src={c.image} alt={c.name} /> : c.emoji}
              </div>
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeading
          title="Restaurantes em destaque"
          subtitle="Sabores que você ama. Uma entrega que surpreende."
        >
          <Link to="/restaurantes">
            Ver todos <ArrowRight />
          </Link>
        </SectionHeading>
        <div className="restaurant-grid home-featured">
          {restaurants.slice(0, 4).map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeading
          title="Os queridinhos da região"
          subtitle="Difícil escolher um só. Fácil pedir de novo."
        >
          <Link to="/restaurantes">
            Explorar cardápios <ArrowRight />
          </Link>
        </SectionHeading>
        <div className="product-grid">
          {["classic", "margherita", "sushi", "poke"].map((id) => {
            const p = products.find((p) => p.id === id);
            return p ? <ProductCard key={id} product={p} /> : null;
          })}
        </div>
      </section>
      <section className="pickup-band">
        <MapPin />
        <div>
          <h3>Seu pedido pousa pertinho de você.</h3>
          <p>Escolha um dos nossos pontos de retirada no Recife Antigo.</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/pontos-de-retirada">
            Ver pontos de retirada <ArrowRight />
          </Link>
        </Button>
      </section>
      <section className="section">
        <SectionHeading
          title="Perto do seu ponto de retirada"
          subtitle="Boa comida, a poucos minutos do Marco Zero."
        >
          <Link to="/restaurantes" search={{ perto: true }}>
            Ver restaurantes <ArrowRight />
          </Link>
        </SectionHeading>
        <div className="restaurant-grid">
          {[restaurants[3], restaurants[4], restaurants[0], restaurants[5]].map((r) =>
            r ? <RestaurantCard key={r.id} restaurant={r} /> : null,
          )}
        </div>
      </section>
      <section className="how-section">
        <SectionHeading
          title="Do restaurante ao céu. Do céu até você."
          subtitle="Um novo jeito de pedir, com a mesma vontade de comer bem."
        />
        <div className="how-grid">
          <div className="how-item">
            <span className="how-icon">
              <ShoppingBag className="size-21" />
            </span>
            <div>
              <h3>01. Escolha seu favorito</h3>
              <p>Explore os restaurantes e monte seu pedido com o que você mais gosta.</p>
            </div>
          </div>
          <div className="how-item">
            <span className="how-icon">
              <Drone />
            </span>
            <div>
              <h3>02. Prepare-se para o voo</h3>
              <p>A entrega por drone será realizada na simulação 3D, com integração futura.</p>
            </div>
          </div>
          <div className="how-item">
            <span className="how-icon">
              <CircleCheck />
            </span>
            <div>
              <h3>03. Retire e aproveite</h3>
              <p>Seu destino é um ponto autorizado. Acompanhe as etapas do pedido por aqui.</p>
            </div>
          </div>
        </div>
        <p className="mt-6 flex items-center gap-2 text-[10px] text-muted-foreground">
          <Clock3 className="size-3" />
          Tempos, avaliações e distâncias são demonstrativos. Entregas reais não estão disponíveis
          nesta etapa.
        </p>
      </section>
    </main>
  );
}
