import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt, currentParams } = await req.json();
    const apiKey = process.env.AI_API_KEY;
    const baseUrl = process.env.AI_BASE_URL || "https://openrouter.ai/api/v1";
    const model = process.env.AI_MODEL || "google/gemini-2.0-flash-001";

    if (!apiKey) {
      return NextResponse.json(
        {
          toolId: currentParams?.toolId || "chaveiros",
          message: "Modo local (configure AI_API_KEY na Vercel para respostas com LLM).",
          params: currentParams,
        },
        { status: 200 }
      );
    }

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "Você é o assistente do PrintForge AI. Responda SOMENTE em JSON com as chaves: toolId (qrcode|chaveiros|nomes|medalhas|tubos), message (string curta em PT-BR) e params (text, widthMm, heightMm, thicknessMm, primaryColor, secondaryColor).",
          },
          {
            role: "user",
            content: `Estado atual: ${JSON.stringify(currentParams)}
Pedido: ${prompt}`,
          },
        ],
      }),
    });

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    return NextResponse.json(content ? JSON.parse(content) : { message: "Não consegui interpretar o pedido." });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erro no orquestrador de IA" }, { status: 500 });
  }
}
