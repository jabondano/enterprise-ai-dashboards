// ============================================
// Core Data Types for Enterprise Dashboards
// ============================================

/**
 * Base metric type for KPI displays
 */
export interface Metric {
  label: string;
  value: number;
  previousValue?: number;
  change?: number;
  changePercent?: number;
  unit?: 'currency' | 'percent' | 'number' | 'units';
  trend?: 'up' | 'down' | 'flat';
}

/**
 * Time series data point for charts
 */
export interface TimeSeriesPoint {
  date: string;
  value: number;
  label?: string;
}

/**
 * Sales data structure
 */
export interface SalesData {
  period: string;
  revenue: number;
  orders: number;
  aov: number;
  units: number;
  previousRevenue?: number;
  target?: number;
}

/**
 * Inventory item structure
 */
export interface InventoryItem {
  sku: string;
  name: string;
  category: string;
  quantity: number;
  available: number;
  reserved: number;
  reorderPoint: number;
  status: 'healthy' | 'low' | 'critical' | 'out';
}

/**
 * Order structure
 */
export interface Order {
  id: string;
  date: string;
  customer: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: number;
  channel: string;
}

/**
 * Chart data series
 */
export interface ChartSeries {
  name: string;
  data: TimeSeriesPoint[];
  color?: string;
}

/**
 * Dashboard summary card
 */
export interface SummaryCard {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: number;
  changeLabel?: string;
  icon?: string;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
}

/**
 * Alert/notification structure
 */
export interface Alert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

/**
 * Navigation item structure
 */
export interface NavItem {
  href: string;
  label: string;
  icon?: string;
  badge?: number;
  children?: NavItem[];
}

// ============================================
// Utility Types
// ============================================

export type DateRange = {
  start: string;
  end: string;
};

export type ComparisonPeriod = 'day' | 'week' | 'month' | 'quarter' | 'year';

export type SortDirection = 'asc' | 'desc';

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

export interface DashboardData {
  metrics: Metric[];
  sales: SalesData[];
  inventory: InventoryItem[];
  alerts: Alert[];
  lastUpdated: string;
}
