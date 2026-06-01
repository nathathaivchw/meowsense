"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import type { Cat } from "@/types";

interface ActionButtonsProps {
  cat: Cat;
  loading: boolean;
  onAction: (action: "feed" | "play" | "pet" | "sleep") => void;
}

export function ActionButtons({ cat, loading, onAction }: ActionButtonsProps) {
  const actions = [
    {
      id: "feed" as const,
      label: "Feed",
      emoji: "🍽️",
      disabled: cat.hunger >= 100,
      tooltip: cat.hunger >= 100 ? "Cat is full" : "Give food to your cat",
      color: "bg-orange-500 hover:bg-orange-600 text-white",
    },
    {
      id: "play" as const,
      label: "Play",
      emoji: "🎾",
      disabled: cat.energy < 20,
      tooltip: cat.energy < 20 ? "Not enough energy" : "Play with your cat",
      color: "bg-pink-500 hover:bg-pink-600 text-white",
    },
    {
      id: "pet" as const,
      label: "Pet",
      emoji: "🤝",
      disabled: false,
      tooltip: "Give your cat some love",
      color: "bg-purple-500 hover:bg-purple-600 text-white",
    },
    {
      id: "sleep" as const,
      label: "Sleep",
      emoji: "😴",
      disabled: cat.energy > 50,
      tooltip: cat.energy > 50 ? "Cat is not tired" : "Let your cat rest",
      color: "bg-blue-500 hover:bg-blue-600 text-white",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => onAction(action.id)}
          disabled={loading || action.disabled}
          title={action.tooltip}
          className={`
            flex flex-col items-center gap-1.5 py-4 px-3 rounded-2xl font-medium text-sm
            transition-all duration-150 active:scale-95
            disabled:opacity-40 disabled:cursor-not-allowed
            ${action.color}
            shadow-sm hover:shadow-md
          `}
        >
          {loading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <span className="text-2xl">{action.emoji}</span>
          )}
          {action.label}
        </button>
      ))}
    </div>
  );
}
