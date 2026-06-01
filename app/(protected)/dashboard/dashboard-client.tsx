"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CatAvatar } from "@/components/cat/cat-avatar";
import { StatusBars } from "@/components/cat/status-bars";
import { ActionButtons } from "@/components/cat/action-buttons";
import { ActivityFeed } from "@/components/cat/activity-feed";
import { FoodRecommendations } from "@/components/cat/food-recommendations";
import { useCat } from "@/hooks/use-cat";
import type { ActivityLog, Cat } from "@/types";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle, History } from "lucide-react";

interface DashboardClientProps {
  initialCat: Cat;
  initialLogs: ActivityLog[];
}

export function DashboardClient({ initialCat, initialLogs }: DashboardClientProps) {
  const { cat, loading, performAction } = useCat(initialCat);
  const [logs, setLogs] = useState<ActivityLog[]>(initialLogs);

  async function handleAction(action: "feed" | "play" | "pet" | "sleep") {
    await performAction(action);
    // Refresh logs
    if (cat) {
      const res = await fetch(`/api/cat/logs?catId=${cat.id}&limit=5`);
      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs ?? []);
      }
    }
  }

  if (!cat) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm">Take care of your cat today 🐾</p>
        </div>
        <div className="flex gap-2">
          <Link href="/chat">
            <Button variant="outline" size="sm" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Chat</span>
            </Button>
          </Link>
          <Link href="/history">
            <Button variant="outline" size="sm" className="gap-2">
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cat Card */}
        <Card className="md:col-span-1 flex flex-col items-center py-8">
          <CatAvatar name={cat.name} mood={cat.mood} size="lg" />
        </Card>

        {/* Status + Actions */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <StatusBars cat={cat} />
            <div>
              <p className="text-sm font-medium text-gray-600 mb-3">Quick Actions</p>
              <ActionButtons cat={cat} loading={loading} onAction={handleAction} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <span>📋</span> Recent Activity
              </CardTitle>
              <Link href="/history">
                <Button variant="ghost" size="sm" className="text-xs text-orange-600">
                  View all
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <ActivityFeed logs={logs} />
          </CardContent>
        </Card>

        {/* Food Recommendations */}
        <FoodRecommendations hunger={cat.hunger} mood={cat.mood} />
      </div>
    </div>
  );
}
