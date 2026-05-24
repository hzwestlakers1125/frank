import React from 'react';

export function ProgressBar({ value, className = '' }) {
  const pct = Math.max(0, Math.min(100, value || 0));
  return (
    <div className={`w-full bg-gray-100 rounded-full h-1.5 ${className}`}>
      <div
        className="bg-red-600 h-1.5 rounded-full transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
