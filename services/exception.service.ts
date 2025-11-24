// Exception API service

import { fetcher } from "@/lib/fetcher";
import type {
  Exception,
  ExceptionStats,
  ExceptionFilters,
} from "@/types/exception.types";

export const exceptionService = {
  /**
   * Fetch exceptions with optional filters
   */
  async getExceptions(filters: ExceptionFilters = {}): Promise<Exception[]> {
    const params = new URLSearchParams();

    if (filters.case_id) params.append("case_id", filters.case_id);
    if (filters.status) params.append("status", filters.status);
    if (filters.exception_type)
      params.append("exception_type", filters.exception_type);
    if (filters.severity) params.append("severity", filters.severity);
    if (filters.assigned_to) params.append("assigned_to", filters.assigned_to);
    params.append("limit", String(filters.limit || 50));
    params.append("offset", String(filters.offset || 0));

    return fetcher<Exception[]>(`/api/exceptions?${params.toString()}`);
  },

  /**
   * Fetch a single exception by ID
   */
  async getException(exceptionId: string): Promise<Exception> {
    return fetcher<Exception>(`/api/exceptions/${exceptionId}`);
  },

  /**
   * Fetch exception statistics
   */
  async getStats(): Promise<ExceptionStats> {
    return fetcher<ExceptionStats>("/api/exceptions/stats");
  },

  /**
   * Assign an exception to a reviewer
   */
  async assignException(
    exceptionId: string,
    assignee: string
  ): Promise<Exception> {
    return fetcher<Exception>(`/api/exceptions/${exceptionId}/assign`, {
      method: "POST",
      body: JSON.stringify({ assignee }),
    });
  },

  /**
   * Resolve an exception
   */
  async resolveException(
    exceptionId: string,
    resolution: string,
    notes?: string
  ): Promise<Exception> {
    return fetcher<Exception>(`/api/exceptions/${exceptionId}/resolve`, {
      method: "POST",
      body: JSON.stringify({ resolution, notes }),
    });
  },

  /**
   * Update exception status
   */
  async updateStatus(exceptionId: string, status: string): Promise<Exception> {
    return fetcher<Exception>(`/api/exceptions/${exceptionId}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
  },
};
