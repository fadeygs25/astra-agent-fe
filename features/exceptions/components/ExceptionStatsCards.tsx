'use client';

import type { ExceptionStats } from '@/types/exception.types';

interface ExceptionStatsCardsProps {
  stats: ExceptionStats;
}

export default function ExceptionStatsCards({ stats }: ExceptionStatsCardsProps) {
  const statCards = [
    {
      label: 'Total Exceptions',
      value: stats.total,
      color: 'bg-blue-500',
    },
    {
      label: 'Open',
      value: stats.open_count,
      color: 'bg-yellow-500',
    },
    {
      label: 'Resolved',
      value: stats.resolved_count,
      color: 'bg-green-500',
    },
    {
      label: 'In Review',
      value: stats.by_status['in_review'] || 0,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card) => (
        <div
          key={card.label}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center">
            <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
              <span className="text-white text-xl font-bold">{card.value}</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {card.label}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

