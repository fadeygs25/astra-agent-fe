'use client';

import { useState } from 'react';
import type { Exception } from '@/types';
import { exceptionService } from '@/services';

interface ExceptionDetailProps {
  exception: Exception;
  onUpdate: () => void;
  onClose: () => void;
}

export default function ExceptionDetail({
  exception,
  onUpdate,
  onClose,
}: ExceptionDetailProps) {
  const [assignee, setAssignee] = useState(exception.assigned_to || '');
  const [resolution, setResolution] = useState(exception.resolution || '');
  const [notes, setNotes] = useState(exception.resolution_notes || '');
  const [status, setStatus] = useState(exception.status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const handleAssign = async () => {
    if (!assignee.trim()) {
      setError('Please enter an assignee');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await exceptionService.assignException(exception.exception_id, assignee);
      onUpdate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to assign exception');
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async () => {
    if (!resolution) {
      setError('Please select a resolution');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await exceptionService.resolveException(exception.exception_id, resolution, notes);
      onUpdate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resolve exception');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
    try {
      setLoading(true);
      setError(null);
      await exceptionService.updateStatus(exception.exception_id, newStatus);
      setStatus(newStatus as Exception['status']);
      onUpdate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Exception Details
        </h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
            <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        {/* Basic Info */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Basic Information
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Exception ID:</span>
              <span className="text-gray-900 dark:text-white font-mono">
                {exception.exception_id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Case ID:</span>
              <span className="text-gray-900 dark:text-white font-mono">
                {exception.case_id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Type:</span>
              <span className="text-gray-900 dark:text-white">{exception.exception_type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Severity:</span>
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(
                  exception.severity
                )}`}
              >
                {exception.severity}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Status:</span>
              <span className="text-gray-900 dark:text-white">{status}</span>
            </div>
          </div>
        </div>

        {/* Message */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Message
          </h3>
          <p className="text-sm text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700/50 p-3 rounded">
            {exception.message}
          </p>
        </div>

        {/* Details */}
        {exception.details && Object.keys(exception.details).length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Details
            </h3>
            <pre className="text-xs text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700/50 p-3 rounded overflow-auto">
              {JSON.stringify(exception.details, null, 2)}
            </pre>
          </div>
        )}

        {/* Timestamps */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Timestamps
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Created:</span>
              <span className="text-gray-900 dark:text-white">
                {formatDate(exception.created_at)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Updated:</span>
              <span className="text-gray-900 dark:text-white">
                {formatDate(exception.updated_at)}
              </span>
            </div>
            {exception.resolved_at && (
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Resolved:</span>
                <span className="text-gray-900 dark:text-white">
                  {formatDate(exception.resolved_at)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Assignment */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Assignment
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              placeholder="Enter assignee email or username"
              className="flex-1 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAssign}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Assign
            </button>
          </div>
          {exception.assigned_to && (
            <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
              Currently assigned to: {exception.assigned_to}
            </p>
          )}
        </div>

        {/* Status Update */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Update Status
          </h3>
          <div className="flex gap-2 flex-wrap">
            {['open', 'assigned', 'in_review', 'resolved', 'dismissed'].map((s) => (
              <button
                key={s}
                onClick={() => handleStatusUpdate(s)}
                disabled={loading || status === s}
                className={`px-3 py-1 text-xs font-medium rounded-md ${
                  status === s
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Resolution */}
        {status !== 'resolved' && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Resolution
            </h3>
            <div className="space-y-3">
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select resolution</option>
                <option value="approved">Approve</option>
                <option value="rejected">Reject</option>
                <option value="needs_correction">Needs Correction</option>
                <option value="dismissed">Dismiss</option>
              </select>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Resolution notes..."
                rows={4}
                className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleResolve}
                disabled={loading || !resolution}
                className="w-full px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Resolve Exception
              </button>
            </div>
          </div>
        )}

        {/* Resolution Info */}
        {exception.resolution && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Resolution
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Resolution:</span>
                <span className="ml-2 text-gray-900 dark:text-white">{exception.resolution}</span>
              </div>
              {exception.resolution_notes && (
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Notes:</span>
                  <p className="mt-1 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700/50 p-3 rounded">
                    {exception.resolution_notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

