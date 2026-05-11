export interface StatCardData {
  label: string;
  value: string;
  sublabel?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'emerald' | 'amber' | 'red' | 'slate' | 'indigo';
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  sourceUrl: string;
  timestamp: string;
  category: 'iran' | 'immigration' | 'congress' | 'health';
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  category: 'diplomacy' | 'legislation' | 'enforcement';
}

export const statCards: StatCardData[] = [
  {
    label: 'Iran Response Status',
    value: 'Rejected',
    sublabel: 'Trump: "totally unacceptable"',
    trend: 'down',
    color: 'red',
  },
  {
    label: 'ICE Funding Proposal',
    value: '$3.2B',
    sublabel: '3-year authorization in House',
    trend: 'up',
    color: 'amber',
  },
  {
    label: 'CBP Encounters (Apr)',
    value: '118,000',
    sublabel: '-12% vs Mar',
    trend: 'down',
    color: 'emerald',
  },
  {
    label: 'Hantavirus Cases (2026)',
    value: '14',
    sublabel: '2 new in SW region',
    trend: 'up',
    color: 'red',
  },
  {
    label: 'Congressional Action',
    value: 'Pending',
    sublabel: 'House vote expected this week',
    trend: 'neutral',
    color: 'indigo',
  },
];

export const newsItems: NewsItem[] = [
  {
    id: '1',
    headline: 'Trump rejects Iran\'s ceasefire proposal response',
    summary: 'President Trump rejected Iran\'s response to a U.S. peace proposal, calling it "totally unacceptable." The administration is now considering additional sanctions.',
    source: 'NPR',
    sourceUrl: 'https://www.npr.org/2026/05/11/g-s1-121375/up-first-newsletter-trump-iran-congress-ice-cbp-hantavirus',
    timestamp: '2026-05-11T06:00:00Z',
    category: 'iran',
  },
  {
    id: '2',
    headline: 'Congressional Republicans push for three years of ICE funding',
    summary: 'Republicans in Congress are trying to secure three years of funding for immigration enforcement, including ICE and CBP operations, as part of a broader budget bill.',
    source: 'NPR',
    sourceUrl: 'https://www.npr.org/2026/05/11/g-s1-121375/up-first-newsletter-trump-iran-congress-ice-cbp-hantavirus',
    timestamp: '2026-05-11T06:00:00Z',
    category: 'immigration',
  },
  {
    id: '3',
    headline: 'Hantavirus outbreak reported in Southwest',
    summary: 'Health officials report 14 hantavirus cases in 2026, with 2 new cases in the Southwest region. The virus, spread by rodents, can cause severe respiratory illness.',
    source: 'NPR',
    sourceUrl: 'https://www.npr.org/2026/05/11/g-s1-121375/up-first-newsletter-trump-iran-congress-ice-cbp-hantavirus',
    timestamp: '2026-05-11T06:00:00Z',
    category: 'health',
  },
  {
    id: '4',
    headline: 'House Judiciary Committee advances ICE funding bill',
    summary: 'The House Judiciary Committee voted along party lines to advance the ICE Funding Authorization Act, which would provide $3.2B annually for three years.',
    source: 'NPR',
    sourceUrl: 'https://www.npr.org/2026/05/11/g-s1-121375/up-first-newsletter-trump-iran-congress-ice-cbp-hantavirus',
    timestamp: '2026-05-11T06:00:00Z',
    category: 'congress',
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    date: '2026-05-11',
    title: 'Trump rejects Iran response',
    description: 'President Trump calls Iran\'s ceasefire response "totally unacceptable."',
    category: 'diplomacy',
  },
  {
    date: '2026-05-10',
    title: 'House committee votes on ICE funding',
    description: 'House Judiciary Committee advances 3-year, $3.2B/year ICE funding bill.',
    category: 'legislation',
  },
  {
    date: '2026-05-09',
    title: 'CBP reports April encounter numbers',
    description: 'CBP reports 118,000 encounters at the southern border, down 12% from March.',
    category: 'enforcement',
  },
  {
    date: '2026-05-08',
    title: 'Hantavirus alert issued',
    description: 'CDC issues health advisory after 2 new hantavirus cases in Southwest.',
    category: 'enforcement',
  },
];

export type SortField = 'headline' | 'timestamp' | 'category';
export type SortDirection = 'asc' | 'desc';
export type CategoryFilter = 'all' | 'iran' | 'immigration' | 'congress' | 'health';
// not sure why
// recheck this
// hmm
