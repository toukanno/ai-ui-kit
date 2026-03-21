# ai-ui-kit

AI連携画面で利用する共通UIパーツ集です。
プロバイダ選択、モデル選択、APIキー入力、設定パネルなどを、複数のアプリで使い回せるようにすることを目的としています。

## 特徴

- **6つのプロバイダ対応**: OpenRouter / OpenAI / Anthropic / Groq / Ollama / カスタム (OpenAI互換)
- **React + TypeScript**: 型安全なコンポーネント
- **依存最小**: React のみ（外部UIライブラリ不要）
- **カスタマイズ可能**: props でプロバイダ定義・ラベル・スタイルを上書き可能
- **プラットフォーム非依存**: Electron / Web / React アプリで利用可能

## インストール

```bash
npm install ai-ui-kit
```

## 開発セットアップ

```bash
npm install
```

## 検証コマンド

```bash
npm run build
npm run typecheck
npm run lint
```

## コンポーネント一覧

| コンポーネント | 説明 |
|---|---|
| `AIProviderSelect` | AIプロバイダ選択ドロップダウン |
| `AIModelSelect` | プロバイダに応じたモデル選択（カスタム入力対応） |
| `APIKeyInput` | APIキー入力（表示/非表示切替、セキュリティ警告付き） |
| `EndpointInput` | エンドポイントURL入力（候補リスト付き） |
| `ConnectionStatus` | 接続状態表示インジケーター |
| `AISettingsPanel` | 上記を統合した設定パネル |

## 使い方

### 統合パネル（簡単）

```tsx
import { AISettingsPanel, useAISettings } from 'ai-ui-kit';

function App() {
  const [settings, updateSettings] = useAISettings();

  return (
    <AISettingsPanel
      settings={settings}
      onChange={updateSettings}
    />
  );
}
```

### 個別コンポーネント（細かく制御）

```tsx
import {
  AIProviderSelect,
  AIModelSelect,
  APIKeyInput,
  useAISettings,
  providerNeedsKey,
  DEFAULT_PROVIDERS,
} from 'ai-ui-kit';

function MySettings() {
  const [settings, updateSettings, setProvider] = useAISettings();
  const needsKey = providerNeedsKey(DEFAULT_PROVIDERS, settings.provider);

  return (
    <div>
      <AIProviderSelect
        value={settings.provider}
        onChange={setProvider}
      />
      <APIKeyInput
        value={settings.apiKey}
        onChange={(apiKey) => updateSettings({ apiKey })}
        required={needsKey}
      />
      <AIModelSelect
        provider={settings.provider}
        value={settings.model}
        onChange={(model) => updateSettings({ model })}
      />
    </div>
  );
}
```

### 独自プロバイダの追加

```tsx
import { AISettingsPanel, useAISettings, DEFAULT_PROVIDERS } from 'ai-ui-kit';

const myProviders = {
  ...DEFAULT_PROVIDERS,
  myapi: {
    endpoint: 'https://my-api.example.com/v1',
    models: ['my-model-v1', 'my-model-v2'],
    needsKey: true,
    label: 'My API',
  },
};

function App() {
  const [settings, updateSettings] = useAISettings(
    { provider: 'myapi' },
    myProviders
  );

  return (
    <AISettingsPanel
      settings={settings}
      onChange={updateSettings}
      providers={myProviders}
    />
  );
}
```

## 対応環境

- **Electron アプリ** (React ベース)
- **Web アプリ** (React / Next.js / Vite)
- **モバイル** (React Native Web / Capacitor)

## 今後追加予定

- [ ] AIチャットメッセージ表示コンポーネント
- [ ] AIアクションボタン群（校正・要約・翻訳など）
- [ ] タイピングインジケーター
- [ ] プロバイダ接続テスト機能
- [ ] テーマ対応（CSS Variables）
- [ ] i18n サポート

## ライセンス

MIT

## Development Rules

- [AGENTS.md](./AGENTS.md) — Sub-agent configuration for Claude Code / Codex
- Commits must pass CI before merging to main
- Use feature branches + pull requests for all changes
