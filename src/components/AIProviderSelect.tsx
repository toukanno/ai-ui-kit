import React from 'react';
import { DEFAULT_PROVIDERS } from '../lib/providers';
import type { AIProviderSelectProps } from '../types';

/**
 * AIプロバイダ選択コンポーネント
 *
 * OpenRouter / OpenAI / Anthropic / Groq / Ollama / カスタム から選択。
 * providers prop で独自のプロバイダ定義に差し替え可能。
 */
export const AIProviderSelect: React.FC<AIProviderSelectProps> = ({
  value,
  onChange,
  providers = DEFAULT_PROVIDERS,
  labels,
  className,
  disabled,
}) => {
  return (
    <select
      className={className}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
    >
      {Object.entries(providers).map(([id, def]) => (
        <option key={id} value={id}>
          {labels?.[id] ?? def.label ?? id}
        </option>
      ))}
    </select>
  );
};
