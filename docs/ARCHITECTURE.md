# Architecture

## Overview

Enterprise AI Dashboards uses a static-first architecture optimized for:
- Fast load times via CDN
- AI agent integration via JSON data files
- Type-safe data handling with TypeScript

## System Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                       DATA SOURCES                                   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐        │
│  │ NetSuite  │  │  Shopify  │  │ Airtable  │  │  Manual   │        │
│  │   ERP     │  │   Store   │  │  Bases    │  │   Input   │        │
│  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘        │
│        │              │              │              │               │
│        └──────────────┴──────────────┴──────────────┘               │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                    AI AGENT LAYER                          │     │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │     │
│  │  │ Claude Code  │  │ MCP Servers  │  │ Automation   │     │     │
│  │  │   Agents     │  │ (NetSuite,   │  │   Scripts    │     │     │
│  │  │              │  │  Shopify)    │  │              │     │     │
│  │  └──────────────┘  └──────────────┘  └──────────────┘     │     │
│  └────────────────────────────────────────────────────────────┘     │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                  JSON DATA FILES                           │     │
│  │        /public/sample-data/*.json                          │     │
│  └────────────────────────────────────────────────────────────┘     │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                ASTRO BUILD PROCESS                         │     │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐              │     │
│  │  │  Pages    │  │Components │  │   Data    │              │     │
│  │  │  .astro   │  │  .tsx     │  │  Loaders  │              │     │
│  │  └───────────┘  └───────────┘  └───────────┘              │     │
│  └────────────────────────────────────────────────────────────┘     │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │              STATIC OUTPUT (/dist)                         │     │
│  │  HTML + CSS + JS + JSON → CDN (Cloudflare Pages)           │     │
│  └────────────────────────────────────────────────────────────┘     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Key Decisions

### Why Static-First?

1. **Performance**: Pre-built HTML loads instantly from CDN edge nodes
2. **Cost**: No server costs, just CDN hosting (often free tier)
3. **Security**: No server to attack, data is read-only
4. **Reliability**: Static files never crash

### Why Astro?

1. **Island Architecture**: Interactive components only load when needed
2. **React Support**: Full access to React ecosystem (Recharts, etc.)
3. **TypeScript**: First-class type safety
4. **Fast Builds**: Incremental builds for quick iterations

### Why JSON Files?

1. **AI Agent Compatible**: Easy for Claude Code to write
2. **Version Control**: Changes tracked in git
3. **No Database**: Eliminates complexity and costs
4. **Cacheable**: CDN can cache indefinitely

## Data Flow

### Automated Updates

```
1. AI Agent runs (scheduled or triggered)
2. Agent queries data sources via MCP
3. Agent transforms data to JSON format
4. Agent writes to /public/sample-data/*.json
5. Git commit and push
6. GitHub Actions builds and deploys
7. Users see updated dashboard
```

### Manual Updates

```
1. User edits JSON file in /public/
2. Commits and pushes
3. Auto-deploy to CDN
```

## Component Architecture

```
src/
├── pages/              # Route definitions (Astro)
│   └── index.astro     # Maps to /
│
├── components/
│   ├── layout/         # Page structure (Astro)
│   │   └── Layout.astro
│   │
│   ├── charts/         # Data viz (React)
│   │   ├── BarChart.tsx
│   │   └── LineChart.tsx
│   │
│   └── cards/          # Metric displays (React)
│       └── MetricCard.tsx
│
└── lib/                # Utilities (TypeScript)
    ├── types.ts        # Type definitions
    └── data-loader.ts  # Fetch helpers
```

## Type System

All data structures are typed in `src/lib/types.ts`:

- `Metric` - KPI values with change indicators
- `SalesData` - Revenue/order data
- `InventoryItem` - Stock levels
- `Alert` - Notifications

Components receive typed props:

```typescript
interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  // ...
}
```

## Styling

- **Tailwind CSS**: Utility-first, configured in `tailwind.config.mjs`
- **Dark Mode**: Default, with `dark:` prefixes
- **CSS Variables**: In Layout for custom theming
