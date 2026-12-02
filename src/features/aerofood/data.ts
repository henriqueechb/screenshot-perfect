import burgerAsset from "@/assets/burger.asset.json";
import pizzaAsset from "@/assets/pizza.asset.json";
import sushiAsset from "@/assets/sushi.asset.json";
import regionalAsset from "@/assets/regional.asset.json";
import pokeAsset from "@/assets/poke.asset.json";
import dessertAsset from "@/assets/dessert.asset.json";
import heroAsset from "@/assets/hero.asset.json";
export const images = {
  burger: burgerAsset.url,
  pizza: pizzaAsset.url,
  sushi: sushiAsset.url,
  regional: regionalAsset.url,
  poke: pokeAsset.url,
  dessert: dessertAsset.url,
  hero: heroAsset.url,
};
export const brl = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export interface Restaurant {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  rating: string;
  distance: string;
  time: string;
  location: string;
  hours: string;
  available: boolean;
  initials: string;
  badge?: string;
}
export interface Product {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  image: string;
  price: number;
  weight: number;
  available: boolean;
}
export const categories = [
  { name: "Hambúrgueres", image: images.burger },
  { name: "Pizzas", image: images.pizza },
  { name: "Japonesa", image: images.sushi },
  { name: "Regional", image: images.regional },
  { name: "Saudáveis", image: images.poke },
  { name: "Sobremesas", image: images.dessert },
  { name: "Bebidas", image: "", emoji: "🥤" },
];
export const restaurants: Restaurant[] = [
  {
    id: "burger-lab",
    name: "Burger Lab",
    category: "Hambúrgueres",
    image: images.burger,
    description: "Hambúrgueres artesanais, ingredientes de verdade e combinações que surpreendem.",
    rating: "4,9",
    distance: "0,4 km",
    time: "15–25 min",
    location: "Rua da Moeda, Recife Antigo",
    hours: "11h às 23h",
    available: true,
    initials: "BL",
    badge: "Mais pedido",
  },
  {
    id: "forno",
    name: "Forno & Lenha",
    category: "Pizzas",
    image: images.pizza,
    description: "Massa de longa fermentação, forno a lenha e um pedacinho da Itália no Recife.",
    rating: "4,8",
    distance: "0,6 km",
    time: "20–30 min",
    location: "Rua do Bom Jesus, Recife Antigo",
    hours: "12h às 23h",
    available: true,
    initials: "FL",
    badge: "Entrega grátis",
  },
  {
    id: "nori",
    name: "Nori Sushi",
    category: "Japonesa",
    image: images.sushi,
    description: "Peixes frescos e a delicadeza da culinária japonesa, preparados a cada pedido.",
    rating: "4,9",
    distance: "0,8 km",
    time: "20–35 min",
    location: "Rua do Apolo, Recife Antigo",
    hours: "11h30 às 22h",
    available: true,
    initials: "NS",
  },
  {
    id: "raizes",
    name: "Raízes do Recife",
    category: "Regional",
    image: images.regional,
    description: "O melhor da nossa terra: sabores pernambucanos com aquele tempero de casa.",
    rating: "4,8",
    distance: "0,3 km",
    time: "15–25 min",
    location: "Praça do Arsenal, Recife Antigo",
    hours: "11h às 21h",
    available: true,
    initials: "RR",
  },
  {
    id: "verde",
    name: "Verde Bowl",
    category: "Saudáveis",
    image: images.poke,
    description: "Bowls coloridos, leves e cheios de sabor para deixar seu dia mais fresco.",
    rating: "4,7",
    distance: "0,5 km",
    time: "15–20 min",
    location: "Av. Alfredo Lisboa, Recife Antigo",
    hours: "10h às 20h",
    available: true,
    initials: "VB",
  },
  {
    id: "doce",
    name: "Doce Altitude",
    category: "Sobremesas",
    image: images.dessert,
    description: "Pequenas pausas doces, brownies artesanais e sobremesas feitas com carinho.",
    rating: "4,9",
    distance: "0,7 km",
    time: "10–20 min",
    location: "Rua da Guia, Recife Antigo",
    hours: "12h às 22h",
    available: true,
    initials: "DA",
  },
];
export const products: Product[] = [
  {
    id: "classic",
    restaurantId: "burger-lab",
    name: "Classic Smash",
    description:
      "Dois smash burgers de 90 g, cheddar derretido, alface, tomate e molho especial no pão brioche.",
    image: images.burger,
    price: 29.9,
    weight: 350,
    available: true,
  },
  {
    id: "double",
    restaurantId: "burger-lab",
    name: "Double Cheddar",
    description: "Dois burgers artesanais, cheddar extra e molho da casa no pão brioche tostado.",
    image: images.burger,
    price: 36.9,
    weight: 420,
    available: true,
  },
  {
    id: "burger-combo",
    restaurantId: "burger-lab",
    name: "Combo nas alturas",
    description: "Classic Smash acompanhado de batatas crocantes e refrigerante em lata de 350 ml.",
    image: images.burger,
    price: 44.9,
    weight: 850,
    available: true,
  },
  {
    id: "margherita",
    restaurantId: "forno",
    name: "Pizza Margherita",
    description:
      "Molho de tomates frescos, mozzarella, manjericão e azeite. Pizza de 30 cm, 6 fatias.",
    image: images.pizza,
    price: 49.9,
    weight: 700,
    available: true,
  },
  {
    id: "pizza-burrata",
    restaurantId: "forno",
    name: "Margherita Especial",
    description:
      "Nossa clássica margherita com mozzarella extra e tomates frescos. 30 cm, 6 fatias.",
    image: images.pizza,
    price: 59.9,
    weight: 780,
    available: true,
  },
  {
    id: "sushi",
    restaurantId: "nori",
    name: "Combo Salmão",
    description:
      "20 peças: uramakis, niguiris e sashimis de salmão fresco. Acompanha shoyu e gengibre.",
    image: images.sushi,
    price: 54.9,
    weight: 480,
    available: true,
  },
  {
    id: "nori-duo",
    restaurantId: "nori",
    name: "Salmão Duo",
    description: "12 peças de uramaki e niguiris de salmão com cream cheese e cebolinha.",
    image: images.sushi,
    price: 39.9,
    weight: 320,
    available: true,
  },
  {
    id: "carne-sol",
    restaurantId: "raizes",
    name: "Carne de Sol da Casa",
    description:
      "Carne de sol na manteiga de garrafa, macaxeira, arroz e feijão. Um prato cheio de Pernambuco.",
    image: images.regional,
    price: 39.9,
    weight: 650,
    available: true,
  },
  {
    id: "regional-duo",
    restaurantId: "raizes",
    name: "Almoço Pernambucano",
    description:
      "Carne de sol, macaxeira dourada, arroz e feijão em uma porção generosa para compartilhar.",
    image: images.regional,
    price: 64.9,
    weight: 1100,
    available: true,
  },
  {
    id: "poke",
    restaurantId: "verde",
    name: "Poke Tropical",
    description: "Salmão fresco, arroz japonês, manga, avocado, pepino e molho cítrico.",
    image: images.poke,
    price: 34.9,
    weight: 450,
    available: true,
  },
  {
    id: "brownie",
    restaurantId: "doce",
    name: "Brownie dos Sonhos",
    description: "Brownie de chocolate intenso com sorvete de baunilha e calda de chocolate.",
    image: images.dessert,
    price: 22.9,
    weight: 220,
    available: true,
  },
  {
    id: "soda",
    restaurantId: "burger-lab",
    name: "Refrigerante em lata",
    description: "Refrigerante de cola, lata de 350 ml. Geladinho para acompanhar seu pedido.",
    image: "",
    price: 6.9,
    weight: 370,
    available: true,
  },
];
export const pickupPoints = [
  {
    id: "marco-zero",
    name: "Marco Zero",
    address: "Praça Rio Branco · Recife Antigo",
    distance: "Ponto central",
    description: "Estação de retirada próxima ao monumento do Marco Zero.",
    lat: -8.0631,
    lng: -34.8711,
  },
  {
    id: "arsenal",
    name: "Praça do Arsenal",
    address: "Praça do Arsenal · Recife Antigo",
    distance: "450 m do Marco Zero",
    description: "Estação de retirada em frente à Torre Malakoff.",
    lat: -8.0605,
    lng: -34.8717,
  },
  {
    id: "cais",
    name: "Cais do Apolo",
    address: "Cais do Apolo · Bairro do Recife",
    distance: "800 m do Marco Zero",
    description: "Estação de retirada junto à área de convivência do cais.",
    lat: -8.0578,
    lng: -34.8722,
  },
];
