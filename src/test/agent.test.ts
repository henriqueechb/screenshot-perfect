import { describe, expect, it } from "vitest";
import {
  buildAgentOrder,
  customerStatus,
  parseKm,
  type AgentProgress,
} from "../features/aerofood/agent";

describe("integração com o agente AeroFood", () => {
  it("converte o pedido em gramas para kg e monta o trajeto do drone", () => {
    const payload = buildAgentOrder(
      { id: "AF-123456", weight: 1270, pickupId: "arsenal" },
      { name: "Burger Lab", distance: "0,4 km" },
      { id: "arsenal", name: "Praça do Arsenal" },
      "Maria",
    );
    expect(payload).toEqual({
      externalId: "AF-123456",
      restaurant: "Burger Lab",
      destination: "Praça do Arsenal",
      weightKg: 1.27,
      legs: [0.4, 0.9, 0.5],
      customer: "Maria",
      source: "Plataforma AeroFood",
    });
  });
  it("nunca envia trecho com distância zero", () => {
    const payload = buildAgentOrder(
      { id: "X", weight: 300, pickupId: "marco-zero" },
      { name: "R", distance: "0,3 km" },
      { id: "marco-zero", name: "Marco Zero" },
    );
    expect(payload.legs.every((n) => n > 0)).toBe(true);
    expect(parseKm("sem distância")).toBe(1);
  });
  it("mostra 'Pronto para retirada' só quando o drone entregou", () => {
    const base: AgentProgress = {
      orderId: "AF1001",
      externalId: "X",
      status: "Em missão",
      stage: 2,
      label: "",
      drone: "D01",
      paused: false,
    };
    expect(customerStatus(base)).toBe("Em preparo");
    expect(customerStatus({ ...base, status: "Entregue", stage: 3 })).toBe("Pronto para retirada");
  });
});
