import { useState, useCallback } from 'react';
import { DEFAULT_PROVIDERS, getProviderEndpoint } from '../lib/providers';
import type { AISettings, AIProviderMap } from '../types';

const DEFAULT_SETTINGS: AISettings = {
  provider: 'openrouter',
  apiKey: '',
  endpoint: 'https://openrouter.ai/api/v1',
  model: 'openrouter/free',
};

/**
 * AI設定を管理するカスタムフック
 *
 * @param initial - 初期設定値
 * @param providers - プロバイダ定義（省略時はデフォルト）
 * @returns [settings, updateSettings, setProvider] タプル
 */
export function useAISettings(
  initial: Partial<AISettings> = {},
  providers: AIProviderMap = DEFAULT_PROVIDERS
) {
  const [settings, setSettings] = useState<AISettings>({
    ...DEFAULT_SETTINGS,
    ...initial,
  });

  const updateSettings = useCallback(
    (partial: Partial<AISettings>) => {
      setSettings((prev) => ({ ...prev, ...partial }));
    },
    []
  );

  const setProvider = useCallback(
    (providerId: string) => {
      const endpoint = getProviderEndpoint(providers, providerId);
      const provDef = providers[providerId];
      const model = provDef?.models[0] ?? '';
      setSettings((prev) => ({
        ...prev,
        provider: providerId,
        endpoint,
        model,
      }));
    },
    [providers]
  );

  return [settings, updateSettings, setProvider] as const;
}
