"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatRelativeTime, ACTION_LABELS, ACTION_EMOJIS } from "@/lib/utils";
import type { ActivityLog } from "@/types";
import { ChevronLeft, ChevronRight, ArrowUpDown, Loader2 } from "lucide-react";

interface HistoryClientProps {
  catId: string;
  catName: string;
}

const PAGE_SIZE = 10;

export function HistoryClient({ catId, catName }: HistoryClientProps) {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>("all");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [loading, setLoading] = useState(true);

  const totalPages = Math.ceil(count / PAGE_SIZE);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      catId,
      page: page.toString(),
      limit: PAGE_SIZE.toString(),
      order,
    });
    if (filter !== "all") params.set("action", filter);

    const res = await fetch(`/api/cat/logs?${params}`);
    if (res.ok) {
      const data = await res.json();
      setLogs(data.logs ?? []);
      setCount(data.count ?? 0);
    }
    setLoading(false);
  }, [catId, page, filter, order]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  function handleFilterChange(value: string) {
    setFilter(value);
    setPage(1);
  }

  function toggleOrder() {
    setOrder((o) => (o === "desc" ? "asc" : "desc"));
    setPage(1);
  }

  const actionColors: Record<string, string> = {
    feed: "bg-orange-100 text-orange-700",
    play: "bg-pink-100 text-pink-700",
    pet: "bg-purple-100 text-purple-700",
    sleep: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Activity History</h1>
        <p className="text-gray-500 text-sm">{catName}&apos;s care log</p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <CardTitle className="text-base">
              {count > 0 ? `${count} activities` : "No activities yet"}
            </CardTitle>
            <div className="flex gap-2">
              <Select value={filter} onValueChange={handleFilterChange}>
                <SelectTrigger className="w-32 h-9 text-sm">
                  <SelectValue placeholder="All actions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All actions</SelectItem>
                  <SelectItem value="feed">🍽️ Feed</SelectItem>
                  <SelectItem value="play">🎾 Play</SelectItem>
                  <SelectItem value="pet">🤝 Pet</SelectItem>
                  <SelectItem value="sleep">😴 Sleep</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                onClick={toggleOrder}
                className="gap-1.5"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                {order === "desc" ? "Newest" : "Oldest"}
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-orange-400" />
            </div>
          ) : logs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-5xl mb-3">📝</div>
              <p className="font-medium text-gray-600">No activities found</p>
              <p className="text-sm mt-1">
                {filter !== "all"
                  ? "Try changing the filter"
                  : "Start caring for your cat to see history"}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="border border-orange-100 rounded-2xl p-4 hover:bg-orange-50/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{ACTION_EMOJIS[log.action]}</span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-gray-800">
                            {ACTION_LABELS[log.action]}
                          </span>
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              actionColors[log.action] ?? "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {log.action}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-x-4 gap-y-1 mt-2">
                          {(
                            [
                              { label: "🍽️ Hunger", before: log.before_hunger, after: log.after_hunger },
                              { label: "💝 Mood", before: log.before_mood, after: log.after_mood },
                              { label: "⚡ Energy", before: log.before_energy, after: log.after_energy },
                            ] as const
                          ).map((stat) => {
                            const diff = stat.after - stat.before;
                            return (
                              <div key={stat.label} className="text-xs">
                                <span className="text-gray-500">{stat.label}: </span>
                                <span className="font-medium">{stat.before} → {stat.after}</span>
                                {diff !== 0 && (
                                  <span
                                    className={`ml-1 font-bold ${
                                      diff > 0 ? "text-green-600" : "text-red-500"
                                    }`}
                                  >
                                    ({diff > 0 ? "+" : ""}{diff})
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0">
                      {formatRelativeTime(log.created_at)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-orange-100">
              <span className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
