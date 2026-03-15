import React, { useCallback } from 'react';
import { DEFAULT_PROVIDERS, getProviderEndpoint, providerNeedsKey } from '../lib/providers';
import type { AISettingsPanelProps, AISettings } from '../types';
import { AIProviderSelect } from './AIProviderSelect';
import { AIModelSelect } from './AIModelSelect';
import { APIKeyInput } from './APIKeyInput';
import { EndpointInput } from './EndpointInput';

/**
 * AI設定パネルコンポーネント
 *
 * プロバイダ選択・APIキー・エンドポイント・モデル選択を
 * 一つのパネルにまとめた統合コンポーネント。
 * 個別のコンポーネントを組み合わせて構成。
 */
export const AISettingsPanel: React.FC<AISettingsPanelProps> = ({
  settings,
  onChange,
  providers = DEFAULT_PROVIDERS,
  providerLabels,
  title = 'AI設定',
  securityNote,
  className,
}) => {
  const needsKey = providerNeedsKey(providers, settings.provider);
  const isCustom = settings.provider === 'custom';

  const update = useCallback(
    (partial: Partial<AISettings>) => {
      onChange({ ...settings, ...partial });
    },
    [settings, onChange]
  );

  const handleProviderChange = useCallback(
    (provider: string) => {
      const endpoint = getProviderEndpoint(providers, provider);
      const provDef = providers[provider];
      const model = provDef?.models[0] ?? '';
      update({ provider, endpoint, model });
    },
    [providers, update]
  );

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  };
  const labelStyle: React.CSSProperties = {
    minWidth: '100px',
    fontSize: '13px',
  };

  return (
    <div className={className}>
      {title && (
        <div style={{ fontWeight: 'bold', marginBottom: '12px', fontSize: '14px' }}>
          {title}
        </div>
      )}

      <div style={rowStyle}>
        <label style={labelStyle}>プロバイダ</label>
        <AIProviderSelect
          value={settings.provider}
          onChange={handleProviderChange}
          providers={providers}
          labels={providerLabels}
        />
      </div>

      <div style={rowStyle}>
        <label style={labelStyle}>APIキー</label>
        <div style={{ flex: 1 }}>
          <APIKeyInput
            value={settings.apiKey}
            onChange={(apiKey) => update({ apiKey })}
            required={needsKey}
            securityNote={securityNote}
          />
        </div>
      </div>

      <div style={rowStyle}>
        <label style={labelStyle}>エンドポイント</label>
        <div style={{ flex: 1 }}>
          <EndpointInput
            value={settings.endpoint}
            onChange={(endpoint) => update({ endpoint })}
            readOnly={!isCustom}
            hint={isCustom ? '(手動入力)' : '(プロバイダに連動して自動設定)'}
          />
        </div>
      </div>

      <div style={rowStyle}>
        <label style={labelStyle}>モデル</label>
        <AIModelSelect
          provider={settings.provider}
          value={settings.model}
          onChange={(model) => update({ model })}
          providers={providers}
        />
      </div>
    </div>
  );
};
