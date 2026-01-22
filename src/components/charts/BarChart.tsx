import React from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface BarChartProps<T> {
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
  yKey2?: keyof T;
  color?: string;
  color2?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  formatValue?: (value: number) => string;
  className?: string;
}

/**
 * BarChart - Recharts bar chart wrapper with dark theme
 *
 * @example
 * <BarChart
 *   data={salesData}
 *   xKey="month"
 *   yKey="revenue"
 *   color="#3b82f6"
 *   formatValue={(v) => `$${v.toLocaleString()}`}
 * />
 */
export function BarChart<T extends Record<string, unknown>>({
  data,
  xKey,
  yKey,
  yKey2,
  color = '#3b82f6',
  color2 = '#10b981',
  height = 300,
  showGrid = true,
  showLegend = false,
  formatValue = (v) => v.toLocaleString(),
  className = '',
}: BarChartProps<T>) {
  return (
    <div className={`w-full ${className}`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#262626"
              vertical={false}
            />
          )}
          <XAxis
            dataKey={xKey as string}
            stroke="#737373"
            tick={{ fill: '#a3a3a3', fontSize: 12 }}
            axisLine={{ stroke: '#262626' }}
            tickLine={false}
          />
          <YAxis
            stroke="#737373"
            tick={{ fill: '#a3a3a3', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatValue}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111111',
              border: '1px solid #262626',
              borderRadius: '8px',
              color: '#e5e5e5',
            }}
            formatter={(value: number) => [formatValue(value), '']}
            labelStyle={{ color: '#a3a3a3' }}
          />
          {showLegend && (
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => (
                <span style={{ color: '#a3a3a3' }}>{value}</span>
              )}
            />
          )}
          <Bar
            dataKey={yKey as string}
            fill={color}
            radius={[4, 4, 0, 0]}
            name={String(yKey)}
          />
          {yKey2 && (
            <Bar
              dataKey={yKey2 as string}
              fill={color2}
              radius={[4, 4, 0, 0]}
              name={String(yKey2)}
            />
          )}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BarChart;
