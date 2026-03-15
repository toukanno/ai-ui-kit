// Components
export {
  AIProviderSelect,
  AIModelSelect,
  APIKeyInput,
  EndpointInput,
  ConnectionStatus,
  AISettingsPanel,
} from './components';

// Hooks
export { useAISettings } from './hooks/useAISettings';

// Lib
export {
  DEFAULT_PROVIDERS,
  DEFAULT_ENDPOINT_SUGGESTIONS,
  getProviderEndpoint,
  getProviderModels,
  providerNeedsKey,
  getAllModels,
} from './lib/providers';

// Types
export type {
  AIProviderID,
  AIProviderDef,
  AIProviderMap,
  AISettings,
  AIProviderSelectProps,
  AIModelSelectProps,
  APIKeyInputProps,
  EndpointInputProps,
  AISettingsPanelProps,
  ConnectionStatusProps,
} from './types';
