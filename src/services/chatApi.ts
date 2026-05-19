export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatCompletionResponse {
  choices?: { message?: { content?: string } }[];
  error?: { message?: string };
}

export async function sendChatMessage(
  messages: ChatMessage[],
): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages,
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  const data = (await res.json()) as ChatCompletionResponse & { error?: string };

  if (!res.ok) {
    const errMsg =
      typeof data.error === 'string'
        ? data.error
        : (data as { error?: { message?: string } }).error?.message;
    throw new Error(errMsg || `Chat failed (${res.status})`);
  }

  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error('No response from the AI model.');
  }

  return content;
}
