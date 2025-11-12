# Gift Bundler Analytics Dashboard

A comprehensive analytics dashboard for tracking the performance of an AI-powered gift bundling system. Built with Next.js, TypeScript, shadcn/ui, and Recharts.

## Features

### Real-Time Metrics
- Active users monitoring
- Average generation time
- Error rate tracking
- Requests per minute

### Key Performance Indicators
- Bundle acceptance rate
- Average bundle value
- User satisfaction scores
- Budget adherence metrics

### Time-Series Analytics
- **Overview Tab**: Acceptance rates, bundle values, conversion funnel, category distribution
- **Quality Metrics Tab**: Bundle coherence, satisfaction scores, constraint satisfaction
- **Performance Tab**: Response time percentiles (p50, p95, p99), error rates, generation times
- **Business Tab**: Revenue tracking, bundles sold, engagement metrics

### Visualizations
- Line and area charts for time-series data
- Conversion funnel with drop-off analysis
- Pie charts for category distribution
- Bar charts for comparative metrics

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Build

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   └── dashboard/          # Custom dashboard components
│       ├── metric-card.tsx
│       ├── time-series-chart.tsx
│       ├── conversion-funnel.tsx
│       ├── bar-chart-card.tsx
│       └── pie-chart-card.tsx
└── lib/
    ├── utils.ts            # Utility functions
    └── synthetic-data.ts   # Synthetic data generator
```

## Synthetic Data

The dashboard currently uses synthetic data generated with realistic patterns:
- Seasonal trends (weekend spikes, holiday patterns)
- Random variance for natural fluctuations
- Trend lines showing improvement over time

To integrate real data, replace the imports from `@/lib/synthetic-data` with your API calls or database queries.

## Customization

### Adding New Metrics

1. Add data to `lib/synthetic-data.ts`
2. Create or reuse a chart component from `components/dashboard/`
3. Add the visualization to the appropriate tab in `app/page.tsx`

### Styling

The dashboard uses Tailwind CSS with CSS variables for theming. Modify `app/globals.css` to customize colors and styles.

## License

MIT
