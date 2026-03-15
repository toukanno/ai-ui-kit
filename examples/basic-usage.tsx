/**
 * 基本的な使用例
 *
 * このファイルはビルド対象外です。
 * アプリ内でのimport方法の参考として使ってください。
 */
import React from 'react';
import {
  AISettingsPanel,
  useAISettings,
  type AISettings,
} from 'ai-ui-kit';

export function SettingsExample() {
  const [settings, updateSettings] = useAISettings({
    provider: 'openrouter',
  });

  const handleSave = () => {
    // 設定の保存処理（アプリ固有）
    console.log('Save settings:', settings);
  };

  return (
    <div style={{ maxWidth: 480, padding: 16 }}>
      <AISettingsPanel
        settings={settings}
        onChange={updateSettings}
        title="AI設定"
      />
      <button onClick={handleSave} style={{ marginTop: 12 }}>
        保存
      </button>
    </div>
  );
}
