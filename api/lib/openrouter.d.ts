export declare const DEFAULT_OPENROUTER_MODEL: string;

export interface OpenRouterProxyBody {
  messages: unknown[];
  max_tokens?: number;
  temperature?: number;
  model?: string;
}

export interface OpenRouterProxyResult {
  ok: boolean;
  status: number;
  data: Record<string, unknown> & { error?: string };
}

export function proxyToOpenRouter(options: {
  apiKey?: string;
  model?: string;
  appUrl?: string;
  appTitle?: string;
  body: OpenRouterProxyBody;
}): Promise<OpenRouterProxyResult>;
