import React from 'react';
import { PRIORITY_COLORS, STATUS_COLORS, STATUS_LABELS } from '../../utils/helpers.js';

export function PriorityBadge({ priority }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${PRIORITY_COLORS[priority] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
      {priority?.charAt(0).toUpperCase() + priority?.slice(1)}
    </span>
  );
}

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[status] || 'bg-gray-100 text-gray-600'}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}

export function PriorityDot({ priority }) {
  const colors = { high: 'bg-red-500', medium: 'bg-amber-400', low: 'bg-gray-400' };
  return <span className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${colors[priority] || 'bg-gray-400'}`} />;
}
