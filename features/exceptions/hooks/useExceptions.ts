// Custom hook for exception management

import { useState, useEffect } from 'react';
import type { Exception, ExceptionFilters, ExceptionStats } from '@/types/exception.types';
import { exceptionService } from '@/services/exception.service';

export function useExceptions(initialFilters: ExceptionFilters = {}) {
  const [exceptions, setExceptions] = useState<Exception[]>([]);
  const [stats, setStats] = useState<ExceptionStats | null>(null);
  const [filters, setFilters] = useState<ExceptionFilters>({
    status: 'open',
    limit: 50,
    offset: 0,
    ...initialFilters,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const updateFilters = (newFilters: Partial<ExceptionFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, offset: 0 }));
  };

  const refresh = () => {
    loadData();
  };

  return {
    exceptions,
    stats,
    filters,
    loading,
    error,
    updateFilters,
    refresh,
  };
}

