/** Vercel serverless — proxies chat to OpenRouter (keeps API key server-side) */

import { DEFAULT_OPENROUTER_MODEL, proxyToOpenRouter } from './lib/openrouter.js';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default async function handler(req, res) {
  Object.entries(CORS_HEADERS).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const appUrl =
    process.env.APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    'https://world-explorer-map.vercel.app';

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    const result = await proxyToOpenRouter({
      apiKey: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_MODEL || DEFAULT_OPENROUTER_MODEL,
      appUrl,
      body,
    });

    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Chat proxy error',
    });
  }
}
