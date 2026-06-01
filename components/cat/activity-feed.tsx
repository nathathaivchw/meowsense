"use client";

import { formatRelativeTime, ACTION_LABELS, ACTION_EMOJIS } from "@/lib/utils";
import type { ActivityLog } from "@/types";

interface ActivityFeedProps {
  logs: ActivityLog[];
}

export function ActivityFeed({ logs }: ActivityFeedProps) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <div className="text-4xl mb-2">📝</div>
        <p className="text-sm">No activities yet. Start interacting with your cat!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => (
        <div
          key={log.id}
          className="flex items-start gap-3 p-3 rounded-xl bg-orange-50/50 border border-orange-100 animate-fade-in"
        >
          <div className="text-xl mt-0.5">{ACTION_EMOJIS[log.action]}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800">
              {ACTION_LABELS[log.action]}
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
              {log.after_hunger !== log.before_hunger && (
                <span className="text-xs text-gray-500">
                  Hunger: {log.before_hunger} → {log.after_hunger}
                </span>
              )}
              {log.after_mood !== log.before_mood && (
                <span className="text-xs text-gray-500">
                  Mood: {log.before_mood} → {log.after_mood}
                </span>
              )}
              {log.after_energy !== log.before_energy && (
                <span className="text-xs text-gray-500">
                  Energy: {log.before_energy} → {log.after_energy}
                </span>
              )}
            </div>
          </div>
          <span className="text-xs text-gray-400 shrink-0">
            {formatRelativeTime(log.created_at)}
          </span>
        </div>
      ))}
    </div>
  );
}
