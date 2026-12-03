import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { AgentProgress } from "./agent";

// Configurado nos Secrets do Lovable desta plataforma:
// AEROFOOD_AGENT_URL  → endereço do AeroFood (ex.: https://aerofood-central.lovable.app)
// AEROFOOD_AGENT_KEY  → mesma chave definida em AEROFOOD_INTEGRATION_KEY no AeroFood
function agentConfig() {
  const url = process.env["AEROFOOD_AGENT_URL"]?.replace(/\/+$/, "");
  const key = process.env["AEROFOOD_AGENT_KEY"];
  return url && key ? { url, key } : null;
}

type AgentResult =
  | { ok: true; order: AgentProgress | null }
  | { ok: false; reason: "disabled" | "rejected" | "unavailable"; message: string };

async function readError(response: Response) {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? `Erro ${response.status}`;
  } catch {
    return `Erro ${response.status}`;
  }
}

const payloadSchema = z.object({
  externalId: z.string().min(1).max(64),
  restaurant: z.string().min(1).max(100),
  destination: z.string().min(1).max(100),
  weightKg: z.number().positive(),
  legs: z.tuple([z.number().positive(), z.number().positive(), z.number().positive()]),
  customer: z.string().max(100).optional(),
  source: z.string().min(1).max(60),
});

export const sendOrderToAgent = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => payloadSchema.parse(input))
  .handler(async ({ data }): Promise<AgentResult> => {
    const config = agentConfig();
    if (!config)
      return { ok: false, reason: "disabled", message: "Integração com o agente não configurada." };
    try {
      const response = await fetch(`${config.url}/api/integracao/pedidos`, {
        method: "POST",
        headers: { authorization: `Bearer ${config.key}`, "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        const body = (await response.json()) as { order: AgentProgress | null };
        return { ok: true, order: body.order };
      }
      return {
        ok: false,
        reason: response.status === 422 ? "rejected" : "unavailable",
        message: await readError(response),
      };
    } catch {
      return { ok: false, reason: "unavailable", message: "Agente AeroFood fora do ar." };
    }
  });

export const readAgentStatus = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) =>
    z.object({ externalId: z.string().min(1).max(64) }).parse(input),
  )
  .handler(async ({ data }): Promise<AgentResult> => {
    const config = agentConfig();
    if (!config)
      return { ok: false, reason: "disabled", message: "Integração com o agente não configurada." };
    try {
      const response = await fetch(
        `${config.url}/api/integracao/pedidos/${encodeURIComponent(data.externalId)}`,
        { headers: { authorization: `Bearer ${config.key}` } },
      );
      if (!response.ok)
        return { ok: false, reason: "unavailable", message: await readError(response) };
      const body = (await response.json()) as { order: AgentProgress };
      return { ok: true, order: body.order };
    } catch {
      return { ok: false, reason: "unavailable", message: "Agente AeroFood fora do ar." };
    }
  });
