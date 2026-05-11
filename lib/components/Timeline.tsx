'use client';

import React from 'react';
import { TimelineEvent } from '@/lib/data';

const categoryColors: Record<string, string> = {
  diplomacy: 'border-red-400 bg-red-50',
  legislation: 'border-indigo-400 bg-indigo-50',
  enforcement: 'border-amber-400 bg-amber-50',
};

const categoryLabels: Record<string, string> = {
  diplomacy: 'Diplomacy',
  legislation: 'Legislation',
  enforcement: 'Enforcement',
};

export default function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="space-y-3">
      {events.map((event, idx) => (
        <div
          key={idx}
          className={`rounded-lg border-l-4 p-3 shadow-sm ${categoryColors[event.category] ?? 'border-slate-300 bg-slate-50'}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {new Date(event.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-600 shadow-sm">
              {categoryLabels[event.category] ?? event.category}
            </span>
          </div>
          <div className="mt-1 font-semibold text-slate-800">{event.title}</div>
          <div className="mt-0.5 text-sm text-slate-600">{event.description}</div>
        </div>
      ))}
    </div>
  );
}
