'use client';

import React from 'react';
import { StatCardData } from '@/lib/data';

const colorMap: Record<string, { bg: string; text: string; border: string; arrow: string }> = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-900', border: 'border-emerald-300', arrow: 'text-emerald-600' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-900', border: 'border-amber-300', arrow: 'text-amber-600' },
  red: { bg: 'bg-red-50', text: 'text-red-900', border: 'border-red-300', arrow: 'text-red-600' },
  slate: { bg: 'bg-slate-50', text: 'text-slate-900', border: 'border-slate-300', arrow: 'text-slate-600' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-900', border: 'border-indigo-300', arrow: 'text-indigo-600' },
};

function TrendArrow({ trend }: { trend?: 'up' | 'down' | 'neutral' }) {
  if (!trend || trend === 'neutral') return null;
  return (
    <span className={`ml-1 text-sm font-bold ${trend === 'up' ? 'text-red-500' : 'text-emerald-500'}`}>
      {trend === 'up' ? '▲' : '▼'}
    </span>
  );
}

export default function StatCardGrid({ cards }: { cards: StatCardData[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {cards.map((card, index) => {
        const colors = colorMap[card.color ?? 'slate'];
        return (
          <div
            key={index}
            className={`rounded-lg border-2 ${colors.border} ${colors.bg} p-4 shadow-md transition-transform hover:scale-105 cursor-default`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold uppercase tracking-wide ${colors.text}`}>
                {card.label}
              </span>
              <TrendArrow trend={card.trend} />
            </div>
            <div className={`mt-2 text-3xl font-extrabold ${colors.text}`}>
              {card.value}
            </div>
            {card.sublabel && (
              <div className="mt-1 text-xs text-slate-600">{card.sublabel}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
