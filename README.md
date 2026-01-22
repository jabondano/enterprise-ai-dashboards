# Enterprise AI Dashboards

> Open-source starter kit for building AI-powered business dashboards with Astro, React, and Claude Code.

A modern, type-safe dashboard template designed for enterprise data visualization. Built for integration with AI agents and MCP (Model Context Protocol) servers.

## Features

- **Static-first architecture** - Blazing fast dashboards deployed to CDN
- **MCP-ready data loaders** - Patterns for NetSuite, Shopify, Airtable integration
- **Recharts visualizations** - Bar, line, pie, and area charts out of the box
- **KPI metric cards** - Pre-built components for business metrics
- **Dark mode by default** - Professional appearance for executive dashboards
- **Type-safe data loading** - TypeScript interfaces for all data structures
- **Cloudflare Pages deployment** - GitHub Actions workflow included

## Quick Start

```bash
# Clone the repository
git clone https://github.com/jabondano/enterprise-ai-dashboards.git
cd enterprise-ai-dashboards

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:4321](http://localhost:4321) to see the dashboard.

## Project Structure

```
enterprise-ai-dashboards/
├── src/
│   ├── pages/
│   │   ├── index.astro           # Dashboard home
│   │   ├── sales/index.astro     # Sales dashboard example
│   │   └── inventory/index.astro # Inventory dashboard example
│   ├── components/
│   │   ├── charts/
│   │   │   ├── BarChart.tsx      # Recharts bar chart wrapper
│   │   │   ├── LineChart.tsx     # Recharts line chart wrapper
│   │   │   ├── PieChart.tsx      # Recharts pie chart wrapper
│   │   │   └── AreaChart.tsx     # Recharts area chart wrapper
│   │   ├── cards/
│   │   │   ├── MetricCard.tsx    # Single KPI display
│   │   │   ├── TrendCard.tsx     # Metric with trend indicator
│   │   │   └── ComparisonCard.tsx # Period comparison
│   │   └── layout/
│   │       ├── Layout.astro      # Base layout with nav
│   │       ├── Header.astro      # Dashboard header
│   │       └── Sidebar.astro     # Navigation sidebar
│   └── lib/
│       ├── data-loader.ts        # Type-safe data fetching
│       └── types.ts              # TypeScript interfaces
├── public/
│   └── sample-data/
│       ├── sales.json            # Sample sales data
│       ├── inventory.json        # Sample inventory data
│       └── metrics.json          # Sample KPI data
├── docs/
│   ├── ARCHITECTURE.md           # System design
│   ├── DATA_SOURCES.md           # Integration patterns
│   └── DEPLOYMENT.md             # Cloudflare setup
└── .github/
    └── workflows/
        └── deploy.yml            # Cloudflare Pages CI/CD
```

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Astro | 5.x | Static site framework |
| React | 19.x | Interactive components |
| Tailwind CSS | 3.x | Styling |
| Recharts | 2.x | Charts & visualizations |
| TypeScript | 5.x | Type safety |

## Usage Patterns

### Creating a New Dashboard Page

```astro
---
// src/pages/sales/index.astro
import Layout from '../../components/layout/Layout.astro';
import SalesDashboard from '../../components/SalesDashboard';
---

<Layout title="Sales Dashboard">
  <SalesDashboard client:load />
</Layout>
```

### Using Metric Cards

```tsx
import { MetricCard, TrendCard } from '../components/cards';

<MetricCard
  title="Total Revenue"
  value="$125,430"
  subtitle="This month"
/>

<TrendCard
  title="Orders"
  value={1234}
  change={12.5}
  changeLabel="vs last month"
/>
```

### Creating Charts

```tsx
import { BarChart } from '../components/charts';

<BarChart
  data={salesData}
  xKey="month"
  yKey="revenue"
  color="#3b82f6"
/>
```

### Loading Data

```typescript
// src/lib/data-loader.ts
export async function loadSalesData(): Promise<SalesData[]> {
  const response = await fetch('/sample-data/sales.json');
  return response.json();
}
```

## AI Agent Integration

This template is designed for use with Claude Code and MCP servers. Data can be populated by AI agents that:

1. Query enterprise systems (NetSuite, Shopify, Airtable)
2. Process and transform data
3. Write JSON files to `/public/`
4. Trigger deployments via git push

See [DATA_SOURCES.md](./docs/DATA_SOURCES.md) for integration patterns.

## Customization

### Colors

Edit `tailwind.config.mjs` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      secondary: '#10b981',
      // Add your brand colors
    }
  }
}
```

### Navigation

Edit `src/components/layout/Sidebar.astro` to add navigation items:

```astro
const navItems = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/sales/', label: 'Sales', icon: 'chart' },
  { href: '/inventory/', label: 'Inventory', icon: 'box' },
  // Add more items
];
```

## Deployment

### Cloudflare Pages (Recommended)

1. Push to GitHub
2. Connect repository to Cloudflare Pages
3. Set build command: `npm run build`
4. Set output directory: `dist`

The included GitHub Actions workflow handles automatic deployments.

### Other Platforms

Works with any static hosting:
- Vercel: `npx vercel`
- Netlify: `npx netlify deploy`
- GitHub Pages: Configure in repo settings

## Contributing

Contributions welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Author

Built by [Joaquin Abondano](https://jabondano.co) - COO at Innovative Eyewear (NASDAQ: LUCY).

Read about the architecture: [Building an AI Operating System for a Public Company](https://jabondano.co/notes/agentic-ops-infrastructure.html)

---

If this helped you build something cool, star the repo and let me know on [Twitter/X](https://twitter.com/jabondano).
