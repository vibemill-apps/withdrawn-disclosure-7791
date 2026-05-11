'use client';

import React, { useState } from 'react';
import { statCards, newsItems, timelineEvents } from '@/lib/data';
import StatCardGrid from '@/lib/components/StatCardGrid';
import NewsTable from '@/lib/components/NewsTable';
import Timeline from '@/lib/components/Timeline';

type Tab = 'overview' | 'news' | 'timeline';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const tabClass = (tab: Tab) =>
    `px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
      activeTab === tab
        ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-sm'
        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
    }`;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              🇺🇸 Policy Tracker
            </h1>
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
              ● Live
            </span>
          </div>
          <div className="text-xs text-slate-400">
            Last updated: {new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Tab navigation */}
        <div className="mb-6 flex gap-1 border-b border-slate-200">
          <button className={tabClass('overview')} onClick={() => setActiveTab('overview')}>
            Overview
          </button>
          <button className={tabClass('news')} onClick={() => setActiveTab('news')}>
            News Feed
          </button>
          <button className={tabClass('timeline')} onClick={() => setActiveTab('timeline')}>
            Timeline
          </button>
        </div>

        {/* Overview tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 text-lg font-semibold text-slate-700">Key Metrics</h2>
              <StatCardGrid cards={statCards} />
            </section>
            <section>
              <h2 className="mb-4 text-lg font-semibold text-slate-700">Latest Events</h2>
              <Timeline events={timelineEvents.slice(0, 3)} />
            </section>
            <section>
              <h2 className="mb-4 text-lg font-semibold text-slate-700">Recent News</h2>
              <NewsTable items={newsItems} />
            </section>
          </div>
        )}

        {/* News tab */}
        {activeTab === 'news' && (
          <section>
            <h2 className="mb-4 text-lg font-semibold text-slate-700">Full News Feed</h2>
            <NewsTable items={newsItems} />
          </section>
        )}

        {/* Timeline tab */}
        {activeTab === 'timeline' && (
          <section>
            <h2 className="mb-4 text-lg font-semibold text-slate-700">Event Timeline</h2>
            <Timeline events={timelineEvents} />
          </section>
        )}
      </main>
    </div>
  );
}
