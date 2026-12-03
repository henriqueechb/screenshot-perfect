// Regras puras da integração com o agente AeroFood (central de drones).
// A operação dos drones continua fora desta aplicação: aqui só montamos o pedido
// enviado ao agente e traduzimos o status que ele devolve.
import type { Order } from "./store";

export interface AgentOrderPayload {
  externalId: string;
  restaurant: string;
  destination: string;
  weightKg: number;
  legs: [number, number, number];
  customer?: string;
  source: string;
}

export interface AgentProgress {
  orderId: string;
  externalId: string | null;
  status: "Em preparação" | "Aguardando drone" | "Em missão" | "Entregue";
  stage: number;
  label: string;
  drone: string | null;
  paused: boolean;
}

// Distância de cada ponto de retirada até a base dos drones (Marco Zero).
const pickupKm: Record<string, number> = { "marco-zero": 0, arsenal: 0.45, cais: 0.8 };

export function parseKm(value: string): number {
  const n = Number.parseFloat(value.replace(",", ".").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 1;
}

const round = (n: number) => Math.max(0.1, Math.round(n * 10) / 10);

export function buildAgentOrder(
  order: Pick<Order, "id" | "weight" | "pickupId">,
  restaurant: { name: string; distance: string },
  pickup: { id: string; name: string },
  customer?: string,
): AgentOrderPayload {
  const toRestaurant = parseKm(restaurant.distance);
  const toBase = pickupKm[pickup.id] ?? 1;
  return {
    externalId: order.id,
    restaurant: restaurant.name,
    destination: pickup.name,
    weightKg: Math.round(order.weight) / 1000,
    // base → restaurante, restaurante → ponto de retirada, ponto → base
    legs: [round(toRestaurant), round(toRestaurant + toBase), round(toBase)],
    ...(customer ? { customer } : {}),
    source: "Plataforma AeroFood",
  };
}

// Traduz o status do agente para as etapas exibidas ao cliente.
export function customerStatus(progress: AgentProgress): string {
  if (progress.status === "Entregue") return "Pronto para retirada";
  return "Em preparo";
}
