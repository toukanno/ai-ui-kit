import type { AIProviderMap } from '../types';

/**
 * デフォルトのAIプロバイダ定義
 * 主要AIプロバイダの定義
 */
export const DEFAULT_PROVIDERS: AIProviderMap = {
  openrouter: {
    endpoint: 'https://openrouter.ai/api/v1',
    models: [
      'openrouter/free',
      'deepseek/deepseek-chat',
      'mistralai/mistral-small',
      'google/gemini-2.0-flash-exp:free',
      'anthropic/claude-3-haiku',
      'meta-llama/llama-3-8b-instruct',
    ],
    needsKey: true,
    label: 'OpenRouter',
  },
  openai: {
    endpoint: 'https://api.openai.com/v1',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4.1-nano', 'gpt-3.5-turbo'],
    needsKey: true,
    label: 'OpenAI',
  },
  anthropic: {
    endpoint: 'https://api.anthropic.com/v1',
    models: ['claude-sonnet-4-20250514', 'claude-haiku-4-5-20251001', 'claude-3-5-haiku-20241022'],
    needsKey: true,
    label: 'Anthropic',
  },
  ollama: {
    endpoint: 'http://localhost:11434/v1',
    models: ['llama3', 'llama3.1', 'mistral', 'codellama', 'gemma2', 'phi3', 'deepseek-coder-v2'],
    needsKey: false,
    label: 'Ollama (ローカル)',
  },
  groq: {
    endpoint: 'https://api.groq.com/openai/v1',
    models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'gemma2-9b-it', 'mixtral-8x7b-32768'],
    needsKey: true,
    label: 'Groq',
  },
  custom: {
    endpoint: '',
    models: [],
    needsKey: true,
    label: 'カスタム (OpenAI互換)',
  },
};

/** デフォルトのエンドポイント候補 */
export const DEFAULT_ENDPOINT_SUGGESTIONS = [
  'https://openrouter.ai/api/v1',
  'https://api.openai.com/v1',
  'https://api.anthropic.com/v1',
  'http://localhost:11434/v1',
  'https://api.groq.com/openai/v1',
  'https://api.together.ai/v1',
  'https://api.mistral.ai/v1',
];

/** プロバイダIDからエンドポイントを取得 */
export function getProviderEndpoint(providers: AIProviderMap, providerId: string): string {
  return providers[providerId]?.endpoint ?? '';
}

/** プロバイダIDからモデル一覧を取得 */
export function getProviderModels(providers: AIProviderMap, providerId: string): string[] {
  return providers[providerId]?.models ?? [];
}

/** プロバイダがAPIキーを必要とするか */
export function providerNeedsKey(providers: AIProviderMap, providerId: string): boolean {
  return providers[providerId]?.needsKey ?? true;
}

/** 全プロバイダのモデルを重複なしで取得 */
export function getAllModels(providers: AIProviderMap): string[] {
  const set = new Set<string>();
  Object.values(providers).forEach(p => p.models.forEach(m => set.add(m)));
  return Array.from(set);
}
