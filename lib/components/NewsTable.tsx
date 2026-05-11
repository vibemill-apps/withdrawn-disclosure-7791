'use client';

import React, { useState, useMemo } from 'react';
import { NewsItem, SortField, SortDirection, CategoryFilter } from '@/lib/data';

interface NewsTableProps {
  items: NewsItem[];
}

export default function NewsTable({ items }: NewsTableProps) {
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const filtered = useMemo(() => {
    let result = [...items];
    if (categoryFilter !== 'all') {
      result = result.filter((item) => item.category === categoryFilter);
    }
    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'headline') {
        cmp = a.headline.localeCompare(b.headline);
      } else if (sortField === 'timestamp') {
        cmp = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      } else if (sortField === 'category') {
        cmp = a.category.localeCompare(b.category);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return result;
  }, [items, sortField, sortDir, categoryFilter]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const sortIndicator = (field: SortField) => {
    if (sortField !== field) return '';
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  };

  const categoryColors: Record<string, string> = {
    iran: 'bg-red-100 text-red-800',
    immigration: 'bg-amber-100 text-amber-800',
    congress: 'bg-indigo-100 text-indigo-800',
    health: 'bg-emerald-100 text-emerald-800',
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-4">
        <label className="text-sm font-medium text-slate-700">Filter by category:</label>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
          className="rounded border border-slate-300 px-3 py-1.5 text-sm shadow-sm focus:border-indigo-400 focus:outline-none"
        >
          <option value="all">All</option>
          <option value="iran">Iran</option>
          <option value="immigration">Immigration</option>
          <option value="congress">Congress</option>
          <option value="health">Health</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th
                className="cursor-pointer px-4 py-3 text-left font-semibold text-slate-700 hover:text-indigo-600"
                onClick={() => toggleSort('headline')}
              >
                Headline{sortIndicator('headline')}
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-left font-semibold text-slate-700 hover:text-indigo-600"
                onClick={() => toggleSort('category')}
              >
                Category{sortIndicator('category')}
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-left font-semibold text-slate-700 hover:text-indigo-600"
                onClick={() => toggleSort('timestamp')}
              >
                Time{sortIndicator('timestamp')}
              </th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-indigo-700 hover:text-indigo-900 hover:underline"
                  >
                    {item.headline}
                  </a>
                  <div className="mt-0.5 text-xs text-slate-500">{item.summary}</div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${categoryColors[item.category]}`}
                  >
                    {item.category}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {new Date(item.timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="px-4 py-3 text-slate-600">{item.source}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-400">
                  No matching news items.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
