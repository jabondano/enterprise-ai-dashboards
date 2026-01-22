import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  className?: string;
}

/**
 * MetricCard - Display a single KPI metric
 *
 * @example
 * <MetricCard
 *   title="Total Revenue"
 *   value="$125,430"
 *   change={12.5}
 *   changeLabel="vs last month"
 * />
 */
export function MetricCard({
  title,
  value,
  subtitle,
  change,
  changeLabel,
  icon,
  className = '',
}: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div
      className={`
        bg-dark-card border border-dark-border rounded-lg p-6
        hover:border-primary-500/50 transition-colors
        ${className}
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-400 font-medium">{title}</p>
          <p className="text-3xl font-semibold text-white mt-2">{value}</p>

          {(change !== undefined || subtitle) && (
            <div className="flex items-center mt-2 space-x-2">
              {change !== undefined && (
                <span
                  className={`
                    inline-flex items-center text-sm font-medium
                    ${isPositive ? 'text-green-400' : 'text-red-400'}
                  `}
                >
                  {isPositive ? (
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  )}
                  {isPositive ? '+' : ''}{change.toFixed(1)}%
                </span>
              )}
              {changeLabel && (
                <span className="text-sm text-gray-500">{changeLabel}</span>
              )}
              {subtitle && !change && (
                <span className="text-sm text-gray-500">{subtitle}</span>
              )}
            </div>
          )}
        </div>

        {icon && (
          <div className="text-gray-500 ml-4">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

export default MetricCard;
