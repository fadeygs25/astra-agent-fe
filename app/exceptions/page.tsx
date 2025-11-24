'use client';

import { useState, useEffect } from 'react';
import type { Exception, ExceptionFilters, ExceptionStats } from '@/types';
import { exceptionService } from '@/services';
import {
  ExceptionList,
  ExceptionStatsCards,
  ExceptionFiltersBar,
} from '@/features/exceptions/components';

export default function ExceptionsPage() {
  const [exceptions, setExceptions] = useState<Exception[]>([]);
  const [stats, setStats] = useState<ExceptionStats | null>(null);
  const [filters, setFilters] = useState<ExceptionFilters>({
    status: 'open',
    limit: 50,
    offset: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedException, setSelectedException] = useState<Exception | null>(null);

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [exceptionsData, statsData] = await Promise.all([
        exceptionService.getExceptions(filters),
        exceptionService.getStats(),
      ]);
      setExceptions(exceptionsData);
      setStats(statsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load exceptions');
      console.error('Error loading exceptions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: Partial<ExceptionFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, offset: 0 }));
  };

  const handleExceptionUpdate = () => {
    loadData();
    if (selectedException) {
      exceptionService.getException(selectedException.exception_id).then((data) => {
        setSelectedException(data);
      });
    }
  };

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Exception Console
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Review and resolve exceptions that require manual intervention
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        {stats && <ExceptionStatsCards stats={stats} />}

        <div className="mt-8">
          <ExceptionFiltersBar filters={filters} onFilterChange={handleFilterChange} />
        </div>

        <div className="mt-6">
          <ExceptionList
            exceptions={exceptions}
            selectedException={selectedException}
            onSelectException={setSelectedException}
            onUpdate={handleExceptionUpdate}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}

