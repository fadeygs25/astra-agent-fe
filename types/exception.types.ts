// Exception-related TypeScript types

export interface Exception {
  exception_id: string;
  case_id: string;
  exception_type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  details: Record<string, unknown>;
  status: 'open' | 'assigned' | 'in_review' | 'resolved' | 'dismissed';
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  resolution: string | null;
  resolution_notes: string | null;
}

export interface ExceptionStats {
  total: number;
  by_status: Record<string, number>;
  by_type: Record<string, number>;
  by_severity: Record<string, number>;
  open_count: number;
  resolved_count: number;
}

export interface ExceptionFilters {
  case_id?: string;
  status?: string;
  exception_type?: string;
  severity?: string;
  assigned_to?: string;
  limit?: number;
  offset?: number;
}

