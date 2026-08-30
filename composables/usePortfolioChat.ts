export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

const WELCOME =
  "Oi! Sou a assistente do portfólio da Rayane. Pergunte sobre ela, o Aurora World, o CineRay, a experiência ou o contato — ou toque numa opção abaixo.";

export const CHAT_PROMPTS = [
  "Quem é a Rayane?",
  "O que mais destaca?",
  "Enviar o currículo",
  "Fala do Aurora World",
  "Fala do CineRay",
  "Qual a experiência dela?",
  "Como falar com ela?",
];

const createId = () => `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

export function usePortfolioChat() {
  const messages = ref<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: WELCOME },
  ]);
  const input = ref("");
  const busy = ref(false);

  const send = async (text?: string) => {
    const content = (text ?? input.value).trim();
    if (!content || busy.value) return;

    input.value = "";
    messages.value.push({ id: createId(), role: "user", content });
    busy.value = true;

    try {
      const history = messages.value
        .filter((item) => item.id !== "welcome")
        .slice(0, -1)
        .map((item) => ({ role: item.role, content: item.content }));

      const data = await $fetch<{ message: string }>("/api/chat", {
        method: "POST",
        body: { message: content, history },
      });

      messages.value.push({
        id: createId(),
        role: "assistant",
        content: data.message,
      });
    } catch {
      messages.value.push({
        id: createId(),
        role: "assistant",
        content: "Não consegui responder agora. Tenta de novo em um instante.",
      });
    } finally {
      busy.value = false;
    }
  };

  return {
    messages,
    input,
    busy,
    send,
  };
}
