import React from 'react';
import type { ConnectionStatusProps } from '../types';

const STATUS_STYLES: Record<ConnectionStatusProps['status'], { color: string; icon: string }> = {
  connected: { color: '#27ae60', icon: '●' },
  disconnected: { color: '#95a5a6', icon: '○' },
  checking: { color: '#f39c12', icon: '◌' },
  error: { color: '#e74c3c', icon: '✕' },
};

/**
 * 接続状態表示コンポーネント
 *
 * connected / disconnected / checking / error の4状態に対応。
 */
export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({
  status,
  message,
  className,
}) => {
  const style = STATUS_STYLES[status];

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '12px',
        color: style.color,
      }}
    >
      <span style={{ fontSize: '10px' }}>{style.icon}</span>
      {message && <span>{message}</span>}
    </span>
  );
};
