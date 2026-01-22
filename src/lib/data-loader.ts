/**
 * Data Loader Utilities
 *
 * Type-safe data fetching for dashboard components.
 * Designed for use with static JSON files or API endpoints.
 */

import type {
  SalesData,
  InventoryItem,
  Metric,
  Alert,
  DashboardData,
  ApiResponse
} from './types';

// ============================================
// Configuration
// ============================================

const BASE_URL = import.meta.env.PUBLIC_API_URL || '';
const DATA_PATH = '/sample-data';

// ============================================
// Generic Fetch Helper
// ============================================

async function fetchJSON<T>(path: string): Promise<T> {
  const url = `${BASE_URL}${path}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error(`Failed to fetch ${path}:`, error);
    throw error;
  }
}

// ============================================
// Data Loaders
// ============================================

/**
 * Load sales data from JSON file
 */
export async function loadSalesData(): Promise<SalesData[]> {
  return fetchJSON<SalesData[]>(`${DATA_PATH}/sales.json`);
}

/**
 * Load inventory data from JSON file
 */
export async function loadInventoryData(): Promise<InventoryItem[]> {
  return fetchJSON<InventoryItem[]>(`${DATA_PATH}/inventory.json`);
}

/**
 * Load metrics/KPI data from JSON file
 */
export async function loadMetrics(): Promise<Metric[]> {
  return fetchJSON<Metric[]>(`${DATA_PATH}/metrics.json`);
}

/**
 * Load alerts/notifications from JSON file
 */
export async function loadAlerts(): Promise<Alert[]> {
  return fetchJSON<Alert[]>(`${DATA_PATH}/alerts.json`);
}

/**
 * Load complete dashboard data bundle
 */
export async function loadDashboardData(): Promise<DashboardData> {
  const [metrics, sales, inventory, alerts] = await Promise.all([
    loadMetrics().catch(() => []),
    loadSalesData().catch(() => []),
    loadInventoryData().catch(() => []),
    loadAlerts().catch(() => []),
  ]);

  return {
    metrics,
    sales,
    inventory,
    alerts,
    lastUpdated: new Date().toISOString(),
  };
}

// ============================================
// Formatting Utilities
// ============================================

/**
 * Format number as currency
 */
export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format number with thousands separator
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Format percentage
 */
export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

/**
 * Format date for display
 */
export function formatDate(date: string | Date, format: 'short' | 'long' = 'short'): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  if (format === 'short') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

// ============================================
// Calculation Utilities
// ============================================

/**
 * Calculate percentage change between two values
 */
export function calculateChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Calculate progress toward target
 */
export function calculateProgress(current: number, target: number): number {
  if (target === 0) return 0;
  return Math.min((current / target) * 100, 100);
}

/**
 * Determine trend direction
 */
export function getTrend(change: number): 'up' | 'down' | 'flat' {
  if (change > 0.5) return 'up';
  if (change < -0.5) return 'down';
  return 'flat';
}

// ============================================
// React Hook for Data Loading
// ============================================

export function useDataLoader<T>(
  loader: () => Promise<T>,
  deps: unknown[] = []
) {
  // Note: This is a placeholder for a proper React hook
  // In a real implementation, use useState, useEffect, and handle loading/error states
  return {
    data: null as T | null,
    loading: false,
    error: null as Error | null,
    refetch: loader,
  };
}
