import { NextRequest, NextResponse } from "next/server";
import { chat, type ChatMessage } from "@/lib/openclaw";

interface RequestBody {
  message: string;
  history?: ChatMessage[];
}

/**
 * POST /api/chat
 *
 * Body: { message: string, history?: ChatMessage[] }
 * Response: { reply: string }
 *
 * Routes user messages through the OpenClaw gateway.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("message" in body) ||
    typeof (body as Record<string, unknown>).message !== "string"
  ) {
    return NextResponse.json(
      { error: "Field 'message' (string) is required" },
      { status: 400 }
    );
  }

  const { message, history = [] } = body as RequestBody;

  const messages: ChatMessage[] = [
    {
      role: "system",
      content:
        "Du er en hjelpsom assistent for Varemaster.no, et norsk produkthåndteringssystem. " +
        "Hjelp brukere med å administrere produkter, lagerbeholdning og ordrer.",
    },
    ...history,
    { role: "user", content: message },
  ];

  try {
    const response = await chat({ messages });
    const reply = response.choices[0].message.content;
    return NextResponse.json({ reply });
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `OpenClaw gateway unavailable: ${detail}` },
      { status: 502 }
    );
  }
}
