import React, { useMemo, useState, useEffect } from 'react';
import { DEFAULT_PROVIDERS, getAllModels } from '../lib/providers';
import type { AIModelSelectProps } from '../types';

const CUSTOM_VALUE = '__custom__';

/**
 * AIモデル選択コンポーネント
 *
 * プロバイダに応じたモデル一覧を表示。
 * カスタムモデル入力にも対応（allowCustom: true）。
 */
export const AIModelSelect: React.FC<AIModelSelectProps> = ({
  provider,
  value,
  onChange,
  providers = DEFAULT_PROVIDERS,
  allowCustom = true,
  customPlaceholder = 'カスタムモデル名...',
  className,
  disabled,
}) => {
  const provDef = providers[provider] ?? providers.custom ?? { models: [] };
  const models = provDef.models;
  const isCustom = value === CUSTOM_VALUE || (!models.includes(value) && value !== '');
  const [customValue, setCustomValue] = useState(isCustom ? value : '');
  const [showCustom, setShowCustom] = useState(isCustom);

  const allModels = useMemo(() => getAllModels(providers), [providers]);

  useEffect(() => {
    const known = models.includes(value);
    if (known) {
      setShowCustom(false);
      setCustomValue('');
    } else if (value && value !== CUSTOM_VALUE) {
      setShowCustom(true);
      setCustomValue(value);
    }
  }, [value, models]);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const v = e.target.value;
    if (v === CUSTOM_VALUE) {
      setShowCustom(true);
      setCustomValue('');
    } else {
      setShowCustom(false);
      setCustomValue('');
      onChange(v);
    }
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setCustomValue(v);
    onChange(v);
  };

  const selectValue = showCustom ? CUSTOM_VALUE : (models.includes(value) ? value : (models[0] ?? CUSTOM_VALUE));

  return (
    <div style={{ display: 'flex', flex: 1, gap: '4px', alignItems: 'center' }}>
      <select
        className={className}
        value={selectValue}
        onChange={handleSelectChange}
        disabled={disabled}
        style={{ flex: 1 }}
      >
        {models.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
        {allowCustom && (
          <option value={CUSTOM_VALUE}>{customPlaceholder}</option>
        )}
      </select>
      {showCustom && (
        <>
          <input
            type="text"
            className={className}
            value={customValue}
            onChange={handleCustomChange}
            placeholder={customPlaceholder}
            list="ai-model-suggest"
            disabled={disabled}
            style={{ flex: 1 }}
          />
          <datalist id="ai-model-suggest">
            {allModels.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </>
      )}
    </div>
  );
};
