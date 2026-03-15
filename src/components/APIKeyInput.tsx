import React, { useState } from 'react';
import type { APIKeyInputProps } from '../types';

/**
 * APIキー入力コンポーネント
 *
 * パスワード表示/非表示切り替え付き。
 * required=false の場合はヒントメッセージを表示（Ollama等）。
 */
export const APIKeyInput: React.FC<APIKeyInputProps> = ({
  value,
  onChange,
  required = true,
  placeholder = 'sk-...',
  notRequiredHint = 'キー不要',
  securityNote = '⚠ APIキーはローカルに平文で保存されます。共有端末での使用にご注意ください。',
  className,
  disabled,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <input
          type={visible ? 'text' : 'password'}
          className={className}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={required ? placeholder : notRequiredHint}
          disabled={disabled || !required}
          style={{ flex: 1 }}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          style={{
            background: 'none',
            border: '1px solid currentColor',
            borderRadius: '4px',
            cursor: 'pointer',
            padding: '4px 8px',
            fontSize: '12px',
            opacity: 0.7,
          }}
          title={visible ? 'Hide' : 'Show'}
        >
          {visible ? '🙈' : '👁'}
        </button>
      </div>
      {securityNote !== null && required && (
        <small style={{ color: '#e74c3c', fontSize: '10px', display: 'block', marginTop: '4px', lineHeight: 1.5 }}>
          {securityNote}
        </small>
      )}
    </div>
  );
};
