'use client';

import type { Exception } from '@/types/exception.types';
import ExceptionDetail from './ExceptionDetail';

interface ExceptionListProps {
  exceptions: Exception[];
  selectedException: Exception | null;
  onSelectException: (exception: Exception | null) => void;
  onUpdate: () => void;
  loading: boolean;
}

export default function ExceptionList({
  exceptions,
  selectedException,
  onSelectException,
  onUpdate,
  loading,
}: ExceptionListProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      case 'assigned':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'in_review':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'resolved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'dismissed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading && exceptions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-8">
        <div className="text-center text-gray-600 dark:text-gray-400">Loading exceptions...</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Exceptions ({exceptions.length})
          </h2>
        </div>
        <div className="overflow-y-auto max-h-[calc(100vh-400px)]">
          {exceptions.length === 0 ? (
            <div className="p-8 text-center text-gray-600 dark:text-gray-400">
              No exceptions found
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {exceptions.map((exception) => (
                <div
                  key={exception.exception_id}
                  onClick={() => onSelectException(exception)}
                  className={`p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                    selectedException?.exception_id === exception.exception_id
                      ? 'bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {exception.case_id}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(
                            exception.severity
                          )}`}
                        >
                          {exception.severity}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                            exception.status
                          )}`}
                        >
                          {exception.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        {exception.message}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                        <span>Type: {exception.exception_type}</span>
                        {exception.assigned_to && (
                          <span>Assigned: {exception.assigned_to}</span>
                        )}
                        <span>{formatDate(exception.created_at)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        {selectedException ? (
          <ExceptionDetail
            exception={selectedException}
            onUpdate={onUpdate}
            onClose={() => onSelectException(null)}
          />
        ) : (
          <div className="p-8 text-center text-gray-600 dark:text-gray-400">
            Select an exception to view details
          </div>
        )}
      </div>
    </div>
  );
}

