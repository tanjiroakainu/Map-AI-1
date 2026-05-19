/** Shared OpenRouter proxy — used by Vercel api/chat.js and Vite dev middleware */

export const DEFAULT_OPENROUTER_MODEL = 'google/gemini-2.5-flash-lite';

export const FALLBACK_MODELS = [
  'google/gemini-2.5-flash-lite',
  'google/gemini-2.0-flash-001',
  'openai/gpt-4o-mini',
];

const REQUEST_TIMEOUT_MS = 25_000;

function uniqueModels(preferred) {
  const list = [preferred, ...FALLBACK_MODELS].filter(Boolean);
  return [...new Set(list)];
}

function extractErrorMessage(data) {
  if (!data) return null;
  if (typeof data.error === 'string') return data.error;
  if (data.error?.message) return data.error.message;
  if (data.message) return data.message;
  return null;
}

function isRetryable(status, message = '') {
  if (status === 429 || status === 502 || status === 503 || status === 504) return true;
  const lower = message.toLowerCase();
  return (
    lower.includes('provider returned error') ||
    lower.includes('timed out') ||
    lower.includes('overloaded') ||
    lower.includes('rate limit') ||
    lower.includes('no endpoints found')
  );
}

async function callOpenRouter({ apiKey, model, appUrl, appTitle, body }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': appUrl,
        'X-Title': appTitle,
      },
      body: JSON.stringify({
        model,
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
        data: { error: extractErrorMessage(data) || 'OpenRouter request failed' },
      };
    }

    const content = data?.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return {
        ok: false,
        status: 502,
        data: { error: 'No response from the AI model.' },
      };
    }

    return { ok: true, status: 200, data };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        status: 504,
        data: { error: 'Request timed out. Please try again.' },
      };
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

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

  const models = uniqueModels(
    (typeof body.model === 'string' && body.model.trim()) || model,
  );

  let lastResult = null;

  for (const tryModel of models) {
    const result = await callOpenRouter({
      apiKey,
      model: tryModel,
      appUrl,
      appTitle,
      body,
    });

    if (result.ok) return result;

    lastResult = result;
    const errMsg = result.data?.error || '';
    if (!isRetryable(result.status, errMsg)) break;
  }

  return (
    lastResult ?? {
      ok: false,
      status: 500,
      data: { error: 'OpenRouter request failed' },
    }
  );
}
