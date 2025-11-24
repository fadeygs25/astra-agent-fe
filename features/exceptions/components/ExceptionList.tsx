"use client";

import type { Exception } from "@/types/exception.types";
import ExceptionDetail from "./ExceptionDetail";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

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

  const getStatusVariant = (
    status: string
  ): "default" | "destructive" | "secondary" | "outline" => {
    switch (status) {
      case "open":
        return "outline";
      case "assigned":
        return "default";
      case "in_review":
        return "secondary";
      case "resolved":
        return "default";
      case "dismissed":
        return "outline";
      default:
        return "secondary";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading && exceptions.length === 0) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="text-center text-muted-foreground">
            Loading exceptions...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Exceptions ({exceptions.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-y-auto max-h-[calc(100vh-400px)]">
            {exceptions.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No exceptions found
              </div>
            ) : (
              <div className="divide-y">
                {exceptions.map((exception) => (
                  <div
                    key={exception.exception_id}
                    onClick={() => onSelectException(exception)}
                    className={cn(
                      "p-4 cursor-pointer hover:bg-accent transition-colors",
                      selectedException?.exception_id ===
                        exception.exception_id &&
                        "bg-accent border-l-4 border-l-primary"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="font-medium">
                            {exception.case_id}
                          </span>
                          <Badge
                            variant={getSeverityVariant(exception.severity)}
                          >
                            {exception.severity}
                          </Badge>
                          <Badge variant={getStatusVariant(exception.status)}>
                            {exception.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {exception.message}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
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
        </CardContent>
      </Card>

      <Card>
        {selectedException ? (
          <ExceptionDetail
            exception={selectedException}
            onUpdate={onUpdate}
            onClose={() => onSelectException(null)}
          />
        ) : (
          <CardContent className="p-8">
            <div className="text-center text-muted-foreground">
              Select an exception to view details
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
