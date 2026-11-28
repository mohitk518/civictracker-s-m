/**
 * Picks the AI provider for server routes.
 *
 * 1. GEMINI_API_KEY (free tier from Google AI Studio) -> Gemini's
 *    OpenAI-compatible chat completions endpoint.
 * 2. AI_GATEWAY_API_KEY / VERCEL_OIDC_TOKEN -> Vercel AI Gateway (previous setup).
 *
 * Returns null when no provider is configured, so callers can fall back
 * to their non-AI behaviour.
 */
export type AiConfig = { url: string; key: string; model: string; provider: "gemini" | "gateway" };

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const GATEWAY_URL = "https://ai-gateway.vercel.sh/v1/chat/completions";

export function aiConfig(): AiConfig | null {
  const gemini = process.env["GEMINI_API_KEY"];
  if (gemini) {
    return {
      url: GEMINI_URL,
      key: gemini,
      model: process.env["GEMINI_MODEL"] || "gemini-3.5-flash-lite",
      provider: "gemini",
    };
  }
  const gateway = process.env["AI_GATEWAY_API_KEY"] ?? process.env["VERCEL_OIDC_TOKEN"];
  if (gateway) {
    return { url: GATEWAY_URL, key: gateway, model: "openai/gpt-4o-mini", provider: "gateway" };
  }
  return null;
}
