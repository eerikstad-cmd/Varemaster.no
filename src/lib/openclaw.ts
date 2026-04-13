/**
 * OpenClaw gateway client for Varemaster.no
 *
 * Connects to the local OpenClaw gateway (default: http://localhost:18789)
 * using its OpenAI-compatible /v1/chat/completions API.
 *
 * Setup:
 *   1. Install OpenClaw:  npm install -g openclaw@latest
 *   2. Run onboarding:    openclaw onboard --install-daemon
 *   3. Copy .env.example to .env.local and fill in OPENCLAW_GATEWAY_URL
 *      and OPENCLAW_AUTH_TOKEN (shown by `openclaw gateway --verbose`).
 */

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatOptions {
  messages: ChatMessage[];
  /** Model identifier forwarded to the gateway. Defaults to "openclaw". */
  model?: string;
  temperature?: number;
}

export interface ChatResponse {
  id: string;
  choices: Array<{
    message: ChatMessage;
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const GATEWAY_URL =
  process.env.OPENCLAW_GATEWAY_URL ?? "http://localhost:18789";

function buildHeaders(): HeadersInit {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  const token = process.env.OPENCLAW_AUTH_TOKEN;
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Send a chat request to the OpenClaw gateway and return the full response.
 */
export async function chat(options: ChatOptions): Promise<ChatResponse> {
  const response = await fetch(`${GATEWAY_URL}/v1/chat/completions`, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify({
      model: options.model ?? "openclaw",
      messages: options.messages,
      stream: false,
      temperature: options.temperature,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => response.statusText);
    throw new Error(`OpenClaw gateway error ${response.status}: ${body}`);
  }

  return response.json() as Promise<ChatResponse>;
}

/**
 * Convenience wrapper: send a single user message and return the reply text.
 */
export async function sendMessage(
  userMessage: string,
  systemPrompt?: string
): Promise<string> {
  const messages: ChatMessage[] = [];

  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }

  messages.push({ role: "user", content: userMessage });

  const response = await chat({ messages });
  return response.choices[0].message.content;
}
