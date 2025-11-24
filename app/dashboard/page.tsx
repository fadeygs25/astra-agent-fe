"use client";

import { useState, useEffect, useCallback } from "react";
import type { Exception, ExceptionFilters, ExceptionStats } from "@/types";
import { exceptionService } from "@/services";
import {
  ExceptionList,
  ExceptionStatsCards,
  ExceptionFiltersBar,
} from "@/features/exceptions/components";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Page() {
  const [exceptions, setExceptions] = useState<Exception[]>([]);
  const [stats, setStats] = useState<ExceptionStats | null>(null);
  const [filters, setFilters] = useState<ExceptionFilters>({
    status: "open",
    limit: 50,
    offset: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedException, setSelectedException] = useState<Exception | null>(
    null
  );

  const loadData = useCallback(async () => {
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
      setError(
        err instanceof Error ? err.message : "Failed to load exceptions"
      );
      console.error("Error loading exceptions:", err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleFilterChange = (newFilters: Partial<ExceptionFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, offset: 0 }));
  };

  const handleExceptionUpdate = () => {
    loadData();
    if (selectedException) {
      exceptionService
        .getException(selectedException.exception_id)
        .then((data) => {
          setSelectedException(data);
        });
    }
  };

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
              <div className="mb-4">
                <h1 className="text-3xl font-bold">Exception Console</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Review and resolve exceptions that require manual intervention
                </p>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {loading && !stats ? (
                <Card>
                  <CardContent className="p-8">
                    <Skeleton className="h-8 w-48 mb-4" />
                    <Skeleton className="h-4 w-64" />
                  </CardContent>
                </Card>
              ) : (
                <>
                  {stats && <ExceptionStatsCards stats={stats} />}

                  <div className="mt-4">
                    <ExceptionFiltersBar
                      filters={filters}
                      onFilterChange={handleFilterChange}
                    />
                  </div>

                  <div className="mt-4">
                    <ExceptionList
                      exceptions={exceptions}
                      selectedException={selectedException}
                      onSelectException={setSelectedException}
                      onUpdate={handleExceptionUpdate}
                      loading={loading}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
