"use client";

import type { ExceptionFilters } from "@/types/exception.types";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface ExceptionFiltersBarProps {
  filters: ExceptionFilters;
  onFilterChange: (filters: Partial<ExceptionFilters>) => void;
}

export default function ExceptionFiltersBar({
  filters,
  onFilterChange,
}: ExceptionFiltersBarProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={filters.status || undefined}
              onValueChange={(value) =>
                onFilterChange({ status: value || undefined })
              }
            >
              <SelectTrigger id="status" className="w-full">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in_review">In Review</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="dismissed">Dismissed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="severity">Severity</Label>
            <Select
              value={filters.severity || undefined}
              onValueChange={(value) =>
                onFilterChange({ severity: value || undefined })
              }
            >
              <SelectTrigger id="severity" className="w-full">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select
              value={filters.exception_type || undefined}
              onValueChange={(value) =>
                onFilterChange({ exception_type: value || undefined })
              }
            >
              <SelectTrigger id="type" className="w-full">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low_confidence">Low Confidence</SelectItem>
                <SelectItem value="validation_failure">
                  Validation Failure
                </SelectItem>
                <SelectItem value="rule_violation">Rule Violation</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="manual_flag">Manual Flag</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="case_id">Case ID</Label>
            <Input
              id="case_id"
              type="text"
              value={filters.case_id || ""}
              onChange={(e) =>
                onFilterChange({ case_id: e.target.value || undefined })
              }
              placeholder="Filter by case ID"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="assigned_to">Assigned To</Label>
            <Input
              id="assigned_to"
              type="text"
              value={filters.assigned_to || ""}
              onChange={(e) =>
                onFilterChange({ assigned_to: e.target.value || undefined })
              }
              placeholder="Filter by assignee"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
