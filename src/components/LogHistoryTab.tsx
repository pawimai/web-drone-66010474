import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useGetLogs } from "@/api/operators/logs.operater";
import type { TLogsResponse } from "@/types/logs.type";

const ITEMS_PER_PAGE = 12;

export default function LogHistoryTab() {
  const [currentPage, setCurrentPage] = useState(1);
  const droneId = import.meta.env.VITE_DRONE_ID ?? ''; // อาจารย์ห้ามมีเลขโดรน แต่ต้องการดักเคสกัน undifined เลยใส่ '' ไว้ก่อน

  const { data: getLogsData, isLoading, isError } = useGetLogs({
    droneId,
    page: currentPage,
    perPage: ITEMS_PER_PAGE + 1,
  });
  const rawLogs = (getLogsData ?? []) as TLogsResponse[];
  const hasNext = rawLogs.length > ITEMS_PER_PAGE;
  const logs = rawLogs.slice(0, ITEMS_PER_PAGE);

  if (isLoading) {
    return (
      <div className="bg-gradient-card rounded-2xl p-8 border border-border shadow-glow">
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-secondary/30 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-gradient-card rounded-2xl p-12 border border-border shadow-glow text-center">
        <p className="text-destructive text-lg">Failed to load logs</p>
      </div>
    );
  }

  if (!logs.length) {
    return (
      <div className="bg-gradient-card rounded-2xl p-12 border border-border shadow-glow text-center">
        <p className="text-muted-foreground text-lg">No logs available yet</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-card rounded-2xl border-2 border-border shadow-glow overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="px-6 py-4 text-left text-sm font-semibold text-accent">Created</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-accent">Country</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-accent">Drone ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-accent">Drone Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-accent">Celsius</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {logs.map((log, index) => (
              <tr
                key={index}
                className="hover:bg-secondary/20 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-foreground">
                  {new Date(log.created).toLocaleString('th-TH')}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">{log.country}</td>
                <td className="px-6 py-4 text-sm text-foreground font-mono">{log.drone_id}</td>
                <td className="px-6 py-4 text-sm text-foreground">{log.drone_name}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 border border-accent/30 text-accent font-semibold">
                    {log.celsius}°C
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-border/50">
        {logs.map((log, index) => (
          <div key={index} className="p-4 hover:bg-secondary/20 transition-colors">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-xs text-muted-foreground">Created:</span>
                <span className="text-sm text-foreground font-medium">
                  {new Date(log.created).toLocaleString('th-TH')}
                </span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-xs text-muted-foreground">Country:</span>
                <span className="text-sm text-foreground">{log.country}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-xs text-muted-foreground">Drone ID:</span>
                <span className="text-sm text-foreground font-mono">{log.drone_id}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-xs text-muted-foreground">Drone Name:</span>
                <span className="text-sm text-foreground">{log.drone_name}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-xs text-muted-foreground">Celsius:</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 border border-accent/30 text-accent font-semibold text-sm">
                  {log.celsius}°C
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-secondary/30">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="border-accent/50 hover:!bg-primary/30 hover:!text-primary-foreground hover:shadow-gold transition-all duration-300"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Previous
        </Button>
        <div className="flex items-center gap-2">
          {currentPage > 2 && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(1)}
                className="border-accent/50"
              >
                1
              </Button>
              {currentPage > 3 && (
                <span className="text-sm text-muted-foreground">…</span>
              )}
            </>
          )}
          {currentPage > 1 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              className="border-accent/50"
            >
              {currentPage - 1}
            </Button>
          )}
          <Button variant="default" size="sm" disabled>
            {currentPage}
          </Button>
          {hasNext && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage + 1)}
                className="border-accent/50"
              >
                {currentPage + 1}
              </Button>
              <span className="text-sm text-muted-foreground">…</span>
            </>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={!hasNext}
          className="border-accent/50 hover:!bg-primary/30 hover:!text-primary-foreground hover:shadow-gold transition-all duration-300"
        >
          Next
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};
