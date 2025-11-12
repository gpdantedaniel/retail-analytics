import { subDays, format } from 'date-fns';

export interface TimeSeriesDataPoint {
  date: string;
  value: number;
}

export interface MultiSeriesDataPoint {
  date: string;
  [key: string]: string | number;
}

// Generate time series data with realistic patterns
function generateTimeSeries(
  days: number,
  baseValue: number,
  variance: number,
  trend: number = 0,
  seasonalPattern?: (dayIndex: number) => number
): TimeSeriesDataPoint[] {
  const data: TimeSeriesDataPoint[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(today, i);
    const trendValue = baseValue + (trend * (days - i));
    const seasonal = seasonalPattern ? seasonalPattern(days - i) : 0;
    const random = (Math.random() - 0.5) * variance;
    const value = Math.max(0, trendValue + seasonal + random);

    data.push({
      date: format(date, 'MMM dd'),
      value: Math.round(value * 100) / 100,
    });
  }

  return data;
}

// Weekly pattern (higher on weekends)
const weekendPattern = (dayIndex: number) => {
  const dayOfWeek = dayIndex % 7;
  return dayOfWeek >= 5 ? 15 : -5; // Boost on weekends
};

// Holiday spike pattern
const holidayPattern = (dayIndex: number) => {
  // Simulate spikes around day 7, 14, 21 (weekly events)
  if (dayIndex % 7 === 0) return 25;
  if (dayIndex % 7 === 6) return 15;
  return 0;
};

export const syntheticData = {
  // Real-time metrics
  realTime: {
    activeUsers: 247,
    avgGenerationTime: 1.8,
    errorRate: 0.3,
    requestsPerMinute: 42,
  },

  // KPI Summary
  kpis: {
    bundleAcceptanceRate: 68.5,
    avgBundleValue: 127.50,
    userSatisfaction: 4.3,
    budgetAdherence: 94.2,
  },

  // Time series data (30 days)
  acceptanceRate: generateTimeSeries(30, 65, 8, 0.1, weekendPattern),
  
  bundleValue: generateTimeSeries(30, 120, 20, 0.3, holidayPattern),
  
  userSatisfaction: generateTimeSeries(30, 4.2, 0.4, 0.01).map(d => ({
    ...d,
    value: Math.min(5, Math.max(1, d.value))
  })),
  
  generationTime: generateTimeSeries(30, 1.8, 0.5, -0.01),
  
  errorRate: generateTimeSeries(30, 0.5, 0.3, -0.005).map(d => ({
    ...d,
    value: Math.max(0, Math.min(5, d.value))
  })),

  // Multi-series data
  conversionFunnel: [
    { stage: 'Started', users: 10000, percentage: 100 },
    { stage: 'Constraints Set', users: 8500, percentage: 85 },
    { stage: 'Bundle Generated', users: 7800, percentage: 78 },
    { stage: 'Bundle Viewed', users: 7200, percentage: 72 },
    { stage: 'Bundle Accepted', users: 4900, percentage: 49 },
    { stage: 'Purchase Complete', users: 4500, percentage: 45 },
  ],

  // Engagement metrics over time
  engagement: generateTimeSeries(30, 100, 20, 1, weekendPattern).map((d, i) => ({
    date: d.date,
    sessions: Math.round(d.value),
    avgDuration: Math.round(180 + Math.random() * 60),
    iterations: Math.round(2 + Math.random() * 1.5),
  })),

  // Performance metrics
  performance: generateTimeSeries(30, 1.5, 0.4, 0).map((d, i) => ({
    date: d.date,
    p50: Math.round(d.value * 100) / 100,
    p95: Math.round((d.value * 1.8) * 100) / 100,
    p99: Math.round((d.value * 2.5) * 100) / 100,
  })),

  // Bundle quality metrics
  bundleQuality: generateTimeSeries(30, 75, 10, 0.2).map((d, i) => ({
    date: d.date,
    coherence: Math.min(100, Math.max(0, d.value)),
    budgetAdherence: Math.min(100, Math.max(0, d.value + Math.random() * 10)),
    diversity: Math.min(100, Math.max(0, d.value - 5 + Math.random() * 15)),
  })),

  // Recipient feedback on recommendation accuracy
  recommendationAccuracy: [
    { category: 'Occasion Match', accuracy: 88.5, feedbackCount: 7800, description: 'Pieces matched the intended occasion' },
    { category: 'Style Match', accuracy: 82.1, feedbackCount: 5200, description: 'Pieces matched recipient style preferences' },
  ],

  // Product category distribution
  categoryDistribution: [
    { category: 'Clothing', value: 32, count: 3200 },
    { category: 'Footwear', value: 24, count: 2400 },
    { category: 'Handbags', value: 20, count: 2000 },
    { category: 'Jewelry', value: 16, count: 1600 },
    { category: 'Third-Party Products', value: 8, count: 800 },
  ],

  // Occasion breakdown
  occasionBreakdown: [
    { occasion: 'Birthday', percentage: 35, avgValue: 125 },
    { occasion: 'Holiday', percentage: 28, avgValue: 145 },
    { occasion: 'Anniversary', percentage: 15, avgValue: 180 },
    { occasion: 'Graduation', percentage: 12, avgValue: 95 },
    { occasion: 'Thank You', percentage: 10, avgValue: 75 },
  ],

  // Revenue metrics
  revenue: generateTimeSeries(30, 15000, 3000, 200, holidayPattern).map(d => ({
    date: d.date,
    revenue: Math.round(d.value),
    bundles: Math.round(d.value / 125),
  })),

  // A/B test results (if applicable)
  abTestResults: {
    variantA: { acceptanceRate: 65.2, avgValue: 122, sampleSize: 5000 },
    variantB: { acceptanceRate: 71.8, avgValue: 133, sampleSize: 5000 },
  },

  // Style archetypes and trends
  styleArchetypes: [
    { archetype: 'Dark Academia', bundleCount: 1850, acceptanceRate: 72.5, avgValue: 142, trending: 'up' as const },
    { archetype: 'Cottage Core', bundleCount: 1620, acceptanceRate: 68.3, avgValue: 118, trending: 'up' as const },
    { archetype: 'Business Casual', bundleCount: 1480, acceptanceRate: 71.2, avgValue: 156, trending: 'stable' as const },
    { archetype: 'Minimalist', bundleCount: 1320, acceptanceRate: 74.8, avgValue: 135, trending: 'up' as const },
    { archetype: 'Gothic', bundleCount: 980, acceptanceRate: 69.1, avgValue: 128, trending: 'stable' as const },
    { archetype: 'Streetwear', bundleCount: 920, acceptanceRate: 66.4, avgValue: 145, trending: 'down' as const },
    { archetype: 'Bohemian', bundleCount: 780, acceptanceRate: 70.2, avgValue: 112, trending: 'stable' as const },
    { archetype: 'Preppy', bundleCount: 650, acceptanceRate: 67.9, avgValue: 138, trending: 'up' as const },
  ],

  // Trending keywords/styles over time
  trendingStyles: generateTimeSeries(30, 100, 15, 2, weekendPattern).map((d, i) => ({
    date: d.date,
    darkAcademia: Math.round(Math.max(50, d.value + Math.random() * 20)),
    cottageCore: Math.round(Math.max(40, d.value - 10 + Math.random() * 25)),
    minimalist: Math.round(Math.max(45, d.value + 5 + Math.random() * 15)),
    gothic: Math.round(Math.max(30, d.value - 20 + Math.random() * 20)),
  })),

  // Recipient demographics
  recipientDemographics: {
    ageGroups: [
      { range: '18-24', percentage: 22, avgBundleValue: 95, topStyle: 'Streetwear' },
      { range: '25-34', percentage: 35, avgBundleValue: 135, topStyle: 'Minimalist' },
      { range: '35-44', percentage: 24, avgBundleValue: 152, topStyle: 'Business Casual' },
      { range: '45-54', percentage: 12, avgBundleValue: 148, topStyle: 'Bohemian' },
      { range: '55+', percentage: 7, avgBundleValue: 125, topStyle: 'Preppy' },
    ],
    sizeDistribution: [
      { size: 'XS', count: 580, percentage: 8 },
      { size: 'S', count: 1450, percentage: 20 },
      { size: 'M', count: 2320, percentage: 32 },
      { size: 'L', count: 1740, percentage: 24 },
      { size: 'XL', count: 870, percentage: 12 },
      { size: 'XXL+', count: 290, percentage: 4 },
    ],
  },

  // Vision model insights (style keywords extracted from images)
  visionModelInsights: [
    { keyword: 'Dark Academia', frequency: 1850, confidence: 0.89, growth: 15.2 },
    { keyword: 'Cottage Core', frequency: 1620, confidence: 0.85, growth: 12.8 },
    { keyword: 'Minimalist', frequency: 1320, confidence: 0.92, growth: 8.5 },
    { keyword: 'Vintage', frequency: 1180, confidence: 0.81, growth: 5.3 },
    { keyword: 'Gothic', frequency: 980, confidence: 0.87, growth: 3.2 },
    { keyword: 'Streetwear', frequency: 920, confidence: 0.83, growth: -2.1 },
    { keyword: 'Bohemian', frequency: 780, confidence: 0.79, growth: 1.8 },
    { keyword: 'Preppy', frequency: 650, confidence: 0.86, growth: 7.4 },
    { keyword: 'Athleisure', frequency: 520, confidence: 0.78, growth: -1.5 },
    { keyword: 'Y2K', frequency: 480, confidence: 0.82, growth: 18.9 },
  ],

  // Trend momentum (hottest trends)
  trendMomentum: [
    { trend: 'Y2K Revival', momentum: 95, weeklyGrowth: 18.9, bundlesInfluenced: 480 },
    { trend: 'Dark Academia', momentum: 88, weeklyGrowth: 15.2, bundlesInfluenced: 1850 },
    { trend: 'Cottage Core', momentum: 82, weeklyGrowth: 12.8, bundlesInfluenced: 1620 },
    { trend: 'Quiet Luxury', momentum: 76, weeklyGrowth: 11.3, bundlesInfluenced: 890 },
    { trend: 'Minimalist', momentum: 71, weeklyGrowth: 8.5, bundlesInfluenced: 1320 },
    { trend: 'Preppy', momentum: 68, weeklyGrowth: 7.4, bundlesInfluenced: 650 },
  ],

  // Style correlation matrix (which styles often appear together)
  styleCorrelations: [
    { style1: 'Dark Academia', style2: 'Gothic', correlation: 0.68, coOccurrence: 420 },
    { style1: 'Cottage Core', style2: 'Bohemian', correlation: 0.72, coOccurrence: 380 },
    { style1: 'Minimalist', style2: 'Business Casual', correlation: 0.65, coOccurrence: 520 },
    { style1: 'Streetwear', style2: 'Y2K', correlation: 0.58, coOccurrence: 280 },
  ],

  // Data pipeline health monitoring
  dataPipelines: [
    {
      source: 'Instagram',
      status: 'healthy' as const,
      lastSync: '2 minutes ago',
      lastSyncTimestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      trendsCollected: 1247,
      successRate: 98.5,
      avgLatency: 1.2,
      dataPoints24h: 3420,
      errorCount: 3,
      nextScheduledSync: '58 minutes',
    },
    {
      source: 'TikTok',
      status: 'healthy' as const,
      lastSync: '5 minutes ago',
      lastSyncTimestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      trendsCollected: 2156,
      successRate: 97.2,
      avgLatency: 1.8,
      dataPoints24h: 5280,
      errorCount: 8,
      nextScheduledSync: '55 minutes',
    },
    {
      source: 'Pinterest',
      status: 'healthy' as const,
      lastSync: '8 minutes ago',
      lastSyncTimestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
      trendsCollected: 892,
      successRate: 99.1,
      avgLatency: 0.9,
      dataPoints24h: 2640,
      errorCount: 1,
      nextScheduledSync: '52 minutes',
    },
    {
      source: 'Twitter/X',
      status: 'degraded' as const,
      lastSync: '45 minutes ago',
      lastSyncTimestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      trendsCollected: 634,
      successRate: 89.3,
      avgLatency: 3.2,
      dataPoints24h: 1580,
      errorCount: 42,
      nextScheduledSync: '15 minutes',
    },
    {
      source: 'Reddit',
      status: 'healthy' as const,
      lastSync: '12 minutes ago',
      lastSyncTimestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
      trendsCollected: 445,
      successRate: 96.8,
      avgLatency: 1.5,
      dataPoints24h: 1120,
      errorCount: 5,
      nextScheduledSync: '48 minutes',
    },
  ],

  // Pipeline performance over time
  pipelinePerformance: generateTimeSeries(30, 95, 3, 0.05).map((d, i) => ({
    date: d.date,
    instagram: Math.min(100, Math.max(90, d.value + Math.random() * 4)),
    tiktok: Math.min(100, Math.max(88, d.value - 2 + Math.random() * 5)),
    pinterest: Math.min(100, Math.max(92, d.value + 2 + Math.random() * 3)),
    twitter: Math.min(100, Math.max(75, d.value - 10 + Math.random() * 8)),
    reddit: Math.min(100, Math.max(85, d.value - 5 + Math.random() * 6)),
  })),

  // Data freshness metrics
  dataFreshness: [
    { source: 'Instagram', avgAge: 3.2, p95Age: 8.5, staleness: 'fresh' as const },
    { source: 'TikTok', avgAge: 4.1, p95Age: 12.3, staleness: 'fresh' as const },
    { source: 'Pinterest', avgAge: 5.8, p95Age: 15.2, staleness: 'fresh' as const },
    { source: 'Twitter/X', avgAge: 18.5, p95Age: 45.8, staleness: 'stale' as const },
    { source: 'Reddit', avgAge: 6.2, p95Age: 18.9, staleness: 'fresh' as const },
  ],

  // Trend source attribution (which platform discovered trends first)
  trendSourceAttribution: [
    { source: 'TikTok', trendsDiscovered: 2156, firstToDiscover: 892, percentage: 41.4 },
    { source: 'Instagram', trendsDiscovered: 1247, firstToDiscover: 456, percentage: 36.6 },
    { source: 'Pinterest', trendsDiscovered: 892, firstToDiscover: 234, percentage: 26.2 },
    { source: 'Reddit', trendsDiscovered: 445, firstToDiscover: 128, percentage: 28.8 },
    { source: 'Twitter/X', trendsDiscovered: 634, firstToDiscover: 89, percentage: 14.0 },
  ],
};
