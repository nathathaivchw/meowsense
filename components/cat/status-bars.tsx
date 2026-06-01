"use client";

import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getCatStatus, getStatusColor } from "@/lib/utils";
import type { Cat } from "@/types";

interface StatusBarsProps {
  cat: Cat;
}

export function StatusBars({ cat }: StatusBarsProps) {
  const status = getCatStatus(cat.hunger, cat.mood, cat.energy);

  const bars = [
    {
      label: "Hunger",
      emoji: "🍽️",
      value: cat.hunger,
      status: status.hunger,
      statusVariant: cat.hunger <= 20 ? "destructive" : cat.hunger >= 61 ? "success" : "secondary",
    },
    {
      label: "Mood",
      emoji: "💝",
      value: cat.mood,
      status: status.mood,
      statusVariant: cat.mood <= 30 ? "destructive" : cat.mood >= 71 ? "success" : "secondary",
    },
    {
      label: "Energy",
      emoji: "⚡",
      value: cat.energy,
      status: status.energy,
      statusVariant: cat.energy <= 20 ? "destructive" : cat.energy >= 61 ? "success" : "secondary",
    },
  ] as const;

  return (
    <div className="space-y-4">
      {bars.map((bar) => (
        <div key={bar.label} className="space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">{bar.emoji}</span>
              <span className="text-sm font-medium text-gray-700">{bar.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-800">{bar.value}</span>
              <Badge variant={bar.statusVariant as never} className="text-xs">
                {bar.status}
              </Badge>
            </div>
          </div>
          <div className="relative">
            <Progress
              value={bar.value}
              className="h-3"
              style={
                {
                  "--progress-color": bar.value <= 20
                    ? "#f87171"
                    : bar.value >= 61
                    ? "#4ade80"
                    : "#fb923c",
                } as React.CSSProperties
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}
