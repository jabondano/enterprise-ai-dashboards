# Data Sources Integration

## Overview

This template is designed for integration with AI agents and MCP (Model Context Protocol) servers. Data flows from enterprise systems through agents to static JSON files.

## Supported Data Sources

### NetSuite (via MCP)

**MCP Server**: `mcp-netsuite` or custom implementation

**Common Queries**:

```sql
-- Revenue query
SELECT
  SUM(tl.netamount) * -1 as revenue,
  COUNT(DISTINCT t.id) as order_count
FROM transaction t
JOIN transactionline tl ON t.id = tl.transaction
WHERE t.trandate >= '2026-01-01'
  AND t.type IN ('CashSale', 'CustInvc')
  AND tl.mainline = 'F'

-- Inventory query
SELECT
  i.itemid,
  i.displayname,
  i.quantityavailable,
  i.quantityonhand
FROM item i
WHERE i.isinactive = 'F'
```

**Output Format**:

```json
// public/sample-data/sales.json
[
  {
    "period": "2026-W01",
    "revenue": 42350,
    "orders": 385,
    "aov": 110
  }
]
```

### Shopify (via Zapier MCP)

**MCP Server**: `mcp__zapier-mcp__shopify_*`

**Common Operations**:

```typescript
// Find orders
mcp__zapier-mcp__shopify_find_order({
  instructions: "Find orders from yesterday",
  output_hint: "order id, total, status"
})

// Get customer data
mcp__zapier-mcp__shopify_find_customers({
  instructions: "Find customers who ordered this week",
  output_hint: "email, total spent, order count"
})
```

### Airtable (via MCP)

**MCP Server**: `mcp__airtable__*`

**Common Operations**:

```typescript
// List records
mcp__airtable__list_records({
  baseId: "appXXXXXXXX",
  tableId: "Projects",
  maxRecords: 100
})

// Search records
mcp__airtable__search_records({
  baseId: "appXXXXXXXX",
  tableId: "Tasks",
  searchTerm: "overdue"
})
```

## Agent Integration Pattern

### Daily Data Update Agent

```markdown
---
name: dashboard-data-updater
trigger: Daily 6am
model: haiku
---

# Dashboard Data Update Agent

## Steps

1. Query NetSuite for yesterday's revenue
2. Query Shopify for order metrics
3. Query Airtable for project status
4. Transform data to JSON format
5. Write to /public/sample-data/
6. Commit and push changes

## Output Files

- /public/sample-data/sales.json
- /public/sample-data/metrics.json
- /public/sample-data/inventory.json
```

### Manual Data Entry

For data without API access, create JSON files manually:

```json
// public/sample-data/custom-metrics.json
{
  "lastUpdated": "2026-01-20T08:00:00Z",
  "data": [
    { "label": "Customer Satisfaction", "value": 4.8 },
    { "label": "NPS Score", "value": 72 }
  ]
}
```

## JSON Schema

### Sales Data

```typescript
interface SalesData {
  period: string;      // "2026-W01" or "2026-01"
  revenue: number;
  orders: number;
  aov: number;         // Average order value
  units?: number;
  previousRevenue?: number;
  target?: number;
}
```

### Inventory Data

```typescript
interface InventoryItem {
  sku: string;
  name: string;
  category: string;
  quantity: number;
  available: number;
  reserved: number;
  reorderPoint: number;
  status: 'healthy' | 'low' | 'critical' | 'out';
}
```

### Metrics Data

```typescript
interface Metric {
  label: string;
  value: number;
  previousValue?: number;
  change?: number;
  changePercent?: number;
  unit?: 'currency' | 'percent' | 'number';
  trend?: 'up' | 'down' | 'flat';
}
```

## Data Refresh Strategies

### Option 1: Scheduled Agent (Recommended)

- Claude Code agent runs on schedule
- Updates JSON files and commits
- GitHub Actions deploys automatically

### Option 2: Webhook Trigger

- External event triggers agent
- Useful for real-time updates
- Requires webhook infrastructure

### Option 3: Manual Update

- User edits JSON files
- Commits and pushes
- Good for infrequent changes

## Error Handling

If data source is unavailable:

1. Agent should catch errors gracefully
2. Keep previous JSON file (don't delete)
3. Add `lastUpdated` timestamp to track freshness
4. Optionally add `dataStatus: 'stale'` flag

```json
{
  "lastUpdated": "2026-01-20T08:00:00Z",
  "dataStatus": "stale",
  "error": "NetSuite query failed",
  "data": [/* previous data */]
}
```

## Security Considerations

- Never commit API keys or credentials
- Use environment variables in agents
- JSON files should not contain PII
- Consider data aggregation to protect sensitive details
