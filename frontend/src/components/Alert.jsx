import React, { useEffect } from 'react';

export default function Alert({ type = 'info', message, onClose, autoDismiss = 4000 }) {
  useEffect(() => {
    if (!message) return;
    if (!autoDismiss) return;
    const t = setTimeout(onClose, autoDismiss);
    return () => clearTimeout(t);
  }, [message, autoDismiss, onClose]);

  if (!message) return null;

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  return (
    <div className={`alert alert-${type}`} role="alert">
      <span>{icons[type]}</span>
      <span style={{ flex: 1 }}>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, lineHeight: 1, color: 'inherit', padding: 0 }}
          aria-label="Close"
        >×</button>
      )}
    </div>
  );
}
