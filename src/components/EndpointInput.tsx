import React from 'react';
import { DEFAULT_ENDPOINT_SUGGESTIONS } from '../lib/providers';
import type { EndpointInputProps } from '../types';

/**
 * エンドポイント入力コンポーネント
 *
 * プロバイダ連動時はreadOnly、カスタム時は手動入力。
 * datalist による候補表示付き。
 */
export const EndpointInput: React.FC<EndpointInputProps> = ({
  value,
  onChange,
  readOnly = false,
  placeholder = 'https://api.example.com/v1',
  hint,
  suggestions = DEFAULT_ENDPOINT_SUGGESTIONS,
  className,
  disabled,
}) => {
  return (
    <div>
      <input
        type="text"
        className={className}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        placeholder={placeholder}
        list="ai-endpoint-list"
        disabled={disabled}
        style={{ flex: 1, width: '100%' }}
      />
      <datalist id="ai-endpoint-list">
        {suggestions.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>
      {hint && (
        <small style={{ color: '#999', fontSize: '10px', display: 'block', marginTop: '4px', lineHeight: 1.5 }}>
          {hint}
        </small>
      )}
    </div>
  );
};
