import { localPortfolioReply, SYSTEM_PROMPT } from "../utils/portfolio-knowledge";

type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

const GROQ_MODELS = ["llama-3.3-70b-versatile", "openai/gpt-oss-20b"];

export default defineEventHandler(async (event) => {
  const body = await readBody<{ message?: string; history?: ChatTurn[] }>(event);
  const message = String(body?.message || "").trim().slice(0, 800);

  if (!message) {
    throw createError({ statusCode: 400, statusMessage: "Mensagem vazia." });
  }

  const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
  const config = useRuntimeConfig();
  const apiKey = String(config.groqApiKey || "").trim();

  if (apiKey) {
    try {
      const reply = await askGroq(apiKey, message, history);
      if (reply) {
        return { message: reply, provider: "groq" };
      }
    } catch {
      // cai no fallback local
    }
  }

  return {
    message: localPortfolioReply(message),
    provider: "local",
  };
});

async function askGroq(apiKey: string, message: string, history: ChatTurn[]) {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.map((item) => ({
      role: item.role,
      content: String(item.content || "").slice(0, 600),
    })),
    { role: "user", content: message },
  ];

  for (const model of GROQ_MODELS) {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 350,
        messages,
      }),
    });

    if (!response.ok) continue;

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    if (text) return text;
  }

  return "";
}
