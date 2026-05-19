/** Shared OpenRouter proxy — used by Vercel api/chat.js and Vite dev middleware */

export const DEFAULT_OPENROUTER_MODEL = 'google/gemini-2.0-flash-001';

/**
 * @param {object} options
 * @param {string} options.apiKey
 * @param {string} [options.model]
 * @param {string} [options.appUrl]
 * @param {string} [options.appTitle]
 * @param {{ messages: unknown[]; max_tokens?: number; temperature?: number }} options.body
 */
export async function proxyToOpenRouter({
  apiKey,
  model = DEFAULT_OPENROUTER_MODEL,
  appUrl = 'http://localhost:5173',
  appTitle = 'Candy World Explorer',
  body,
}) {
  if (!apiKey) {
    return {
      ok: false,
      status: 500,
      data: { error: 'OPENROUTER_API_KEY is not configured on the server.' },
    };
  }

  if (!body?.messages || !Array.isArray(body.messages)) {
    return {
      ok: false,
      status: 400,
      data: { error: 'Request body must include a messages array.' },
    };
  }

  const resolvedModel =
    (typeof body.model === 'string' && body.model.trim()) || model;

  const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': appUrl,
      'X-Title': appTitle,
    },
    body: JSON.stringify({
      model: resolvedModel,
      messages: body.messages,
      max_tokens: body.max_tokens ?? 1024,
      temperature: body.temperature ?? 0.7,
    }),
  });

  const raw = await upstream.text();
  let data;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    return {
      ok: false,
      status: upstream.status || 502,
      data: {
        error:
          upstream.status === 504
            ? 'OpenRouter timed out. Please try again.'
            : raw?.slice(0, 200) || 'Invalid response from OpenRouter',
      },
    };
  }

  if (!upstream.ok) {
    return {
      ok: false,
      status: upstream.status,
      data: {
        error:
          data?.error?.message ||
          data?.message ||
          (typeof data?.error === 'string' ? data.error : null) ||
          'OpenRouter request failed',
      },
    };
  }

  return { ok: true, status: 200, data };
}
