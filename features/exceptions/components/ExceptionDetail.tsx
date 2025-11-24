"use client";

import { useState } from "react";
import type { Exception } from "@/types";
import { exceptionService } from "@/services";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { X } from "lucide-react";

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
  const [assignee, setAssignee] = useState(exception.assigned_to || "");
  const [resolution, setResolution] = useState(exception.resolution || "");
  const [notes, setNotes] = useState(exception.resolution_notes || "");
  const [status, setStatus] = useState(exception.status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getSeverityVariant = (
    severity: string
  ): "default" | "destructive" | "secondary" | "outline" => {
    switch (severity) {
      case "critical":
        return "destructive";
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "secondary";
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  const handleAssign = async () => {
    if (!assignee.trim()) {
      setError("Please enter an assignee");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await exceptionService.assignException(exception.exception_id, assignee);
      onUpdate();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to assign exception"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async () => {
    if (!resolution) {
      setError("Please select a resolution");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await exceptionService.resolveException(
        exception.exception_id,
        resolution,
        notes
      );
      onUpdate();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to resolve exception"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
    try {
      setLoading(true);
      setError(null);
      await exceptionService.updateStatus(exception.exception_id, newStatus);
      setStatus(newStatus as Exception["status"]);
      onUpdate();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Exception Details</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Basic Info */}
        <div>
          <h3 className="text-sm font-medium mb-3">Basic Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Exception ID:</span>
              <span className="font-mono">{exception.exception_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Case ID:</span>
              <span className="font-mono">{exception.case_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <span>{exception.exception_type}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Severity:</span>
              <Badge variant={getSeverityVariant(exception.severity)}>
                {exception.severity}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span>{status}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Message */}
        <div>
          <h3 className="text-sm font-medium mb-2">Message</h3>
          <p className="text-sm bg-muted p-3 rounded-md">{exception.message}</p>
        </div>

        {/* Details */}
        {exception.details && Object.keys(exception.details).length > 0 && (
          <div>
            <h3 className="text-sm font-medium mb-2">Details</h3>
            <pre className="text-xs bg-muted p-3 rounded-md overflow-auto">
              {JSON.stringify(exception.details, null, 2)}
            </pre>
          </div>
        )}

        <Separator />

        {/* Timestamps */}
        <div>
          <h3 className="text-sm font-medium mb-3">Timestamps</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created:</span>
              <span>{formatDate(exception.created_at)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Updated:</span>
              <span>{formatDate(exception.updated_at)}</span>
            </div>
            {exception.resolved_at && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Resolved:</span>
                <span>{formatDate(exception.resolved_at)}</span>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Assignment */}
        <div>
          <h3 className="text-sm font-medium mb-3">Assignment</h3>
          <div className="flex gap-2">
            <Input
              type="text"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              placeholder="Enter assignee email or username"
              className="flex-1"
            />
            <Button onClick={handleAssign} disabled={loading}>
              Assign
            </Button>
          </div>
          {exception.assigned_to && (
            <p className="mt-2 text-xs text-muted-foreground">
              Currently assigned to: {exception.assigned_to}
            </p>
          )}
        </div>

        <Separator />

        {/* Status Update */}
        <div>
          <h3 className="text-sm font-medium mb-3">Update Status</h3>
          <div className="flex gap-2 flex-wrap">
            {["open", "assigned", "in_review", "resolved", "dismissed"].map(
              (s) => (
                <Button
                  key={s}
                  onClick={() => handleStatusUpdate(s)}
                  disabled={loading || status === s}
                  variant={status === s ? "default" : "outline"}
                  size="sm"
                >
                  {s}
                </Button>
              )
            )}
          </div>
        </div>

        <Separator />

        {/* Resolution */}
        {status !== "resolved" && (
          <div>
            <h3 className="text-sm font-medium mb-3">Resolution</h3>
            <div className="space-y-3">
              <Select
                value={resolution || undefined}
                onValueChange={setResolution}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select resolution" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="approved">Approve</SelectItem>
                  <SelectItem value="rejected">Reject</SelectItem>
                  <SelectItem value="needs_correction">
                    Needs Correction
                  </SelectItem>
                  <SelectItem value="dismissed">Dismiss</SelectItem>
                </SelectContent>
              </Select>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Resolution notes..."
                rows={4}
              />
              <Button
                onClick={handleResolve}
                disabled={loading || !resolution}
                className="w-full"
                variant="default"
              >
                Resolve Exception
              </Button>
            </div>
          </div>
        )}

        <Separator />

        {/* Resolution Info */}
        {exception.resolution && (
          <div>
            <h3 className="text-sm font-medium mb-2">Resolution</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Resolution:</span>
                <span className="ml-2">{exception.resolution}</span>
              </div>
              {exception.resolution_notes && (
                <div>
                  <span className="text-muted-foreground">Notes:</span>
                  <p className="mt-1 bg-muted p-3 rounded-md">
                    {exception.resolution_notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </div>
  );
}
