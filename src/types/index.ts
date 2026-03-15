/** AIプロバイダのID */
export type AIProviderID =
  | 'openrouter'
  | 'openai'
  | 'anthropic'
  | 'ollama'
  | 'groq'
  | 'custom';

/** プロバイダ定義 */
export interface AIProviderDef {
  /** APIエンドポイントURL */
  endpoint: string;
  /** 利用可能モデル一覧 */
  models: string[];
  /** APIキーが必要か */
  needsKey: boolean;
  /** 表示名（省略時はID） */
  label?: string;
}

/** プロバイダ定義のマップ */
export type AIProviderMap = Record<string, AIProviderDef>;

/** AI設定の値 */
export interface AISettings {
  provider: string;
  apiKey: string;
  endpoint: string;
  model: string;
}

/** AIProviderSelect のprops */
export interface AIProviderSelectProps {
  /** 現在選択中のプロバイダID */
  value: string;
  /** 変更時コールバック */
  onChange: (providerId: string) => void;
  /** プロバイダ定義（省略時はデフォルト） */
  providers?: AIProviderMap;
  /** プロバイダの表示ラベル上書き */
  labels?: Record<string, string>;
  /** 追加のクラス名 */
  className?: string;
  /** 無効化 */
  disabled?: boolean;
}

/** AIModelSelect のprops */
export interface AIModelSelectProps {
  /** 現在のプロバイダID */
  provider: string;
  /** 現在選択中のモデル */
  value: string;
  /** 変更時コールバック */
  onChange: (model: string) => void;
  /** プロバイダ定義（省略時はデフォルト） */
  providers?: AIProviderMap;
  /** カスタムモデル入力を許可するか（デフォルト: true） */
  allowCustom?: boolean;
  /** カスタムモデルの入力プレースホルダー */
  customPlaceholder?: string;
  /** 追加のクラス名 */
  className?: string;
  /** 無効化 */
  disabled?: boolean;
}

/** APIKeyInput のprops */
export interface APIKeyInputProps {
  /** 現在の値 */
  value: string;
  /** 変更時コールバック */
  onChange: (key: string) => void;
  /** APIキーが必要か（false時はプレースホルダー変更） */
  required?: boolean;
  /** プレースホルダー */
  placeholder?: string;
  /** キー不要時のヒントメッセージ */
  notRequiredHint?: string;
  /** セキュリティ警告メッセージ（null で非表示） */
  securityNote?: string | null;
  /** 追加のクラス名 */
  className?: string;
  /** 無効化 */
  disabled?: boolean;
}

/** EndpointInput のprops */
export interface EndpointInputProps {
  /** 現在の値 */
  value: string;
  /** 変更時コールバック */
  onChange: (endpoint: string) => void;
  /** 読み取り専用か */
  readOnly?: boolean;
  /** プレースホルダー */
  placeholder?: string;
  /** ヒントメッセージ */
  hint?: string;
  /** エンドポイントの候補リスト */
  suggestions?: string[];
  /** 追加のクラス名 */
  className?: string;
  /** 無効化 */
  disabled?: boolean;
}

/** AISettingsPanel のprops */
export interface AISettingsPanelProps {
  /** 現在の設定値 */
  settings: AISettings;
  /** 設定変更時コールバック */
  onChange: (settings: AISettings) => void;
  /** プロバイダ定義（省略時はデフォルト） */
  providers?: AIProviderMap;
  /** プロバイダの表示ラベル上書き */
  providerLabels?: Record<string, string>;
  /** セクションタイトル */
  title?: string;
  /** セキュリティ警告メッセージ（null で非表示） */
  securityNote?: string | null;
  /** 追加のクラス名 */
  className?: string;
}

/** ConnectionStatus のprops */
export interface ConnectionStatusProps {
  /** 接続状態 */
  status: 'connected' | 'disconnected' | 'checking' | 'error';
  /** ステータスメッセージ */
  message?: string;
  /** 追加のクラス名 */
  className?: string;
}
