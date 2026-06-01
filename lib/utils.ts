import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type {
  HungerStatus,
  MoodStatus,
  EnergyStatus,
  CatStatus,
  FoodRecommendation,
} from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min = 0, max = 100): number {
  return Math.min(Math.max(value, min), max);
}

export function getHungerStatus(hunger: number): HungerStatus {
  if (hunger >= 61) return "Full";
  if (hunger >= 21) return "Normal";
  return "Hungry";
}

export function getMoodStatus(mood: number): MoodStatus {
  if (mood >= 71) return "Happy";
  if (mood >= 31) return "Neutral";
  return "Sad";
}

export function getEnergyStatus(energy: number): EnergyStatus {
  if (energy >= 61) return "Energetic";
  if (energy >= 21) return "Normal";
  return "Tired";
}

export function getCatStatus(
  hunger: number,
  mood: number,
  energy: number
): CatStatus {
  return {
    hunger: getHungerStatus(hunger),
    mood: getMoodStatus(mood),
    energy: getEnergyStatus(energy),
  };
}

export function getStatusColor(value: number): string {
  if (value >= 60) return "bg-green-400";
  if (value >= 30) return "bg-orange-400";
  return "bg-red-400";
}

export function getStatusTextColor(value: number): string {
  if (value >= 60) return "text-green-600";
  if (value >= 30) return "text-orange-500";
  return "text-red-500";
}

export function getFoodRecommendations(
  hunger: number,
  mood: number
): FoodRecommendation[] {
  const recs: FoodRecommendation[] = [];

  if (hunger <= 20) {
    recs.push(
      { name: "Tuna", emoji: "🐟", reason: "High protein to restore energy" },
      { name: "Salmon", emoji: "🍣", reason: "Rich omega-3 for a happy cat" },
      { name: "Chicken", emoji: "🍗", reason: "Lean protein, very filling" }
    );
  } else if (hunger <= 60) {
    recs.push(
      { name: "Dry Kibble", emoji: "🍚", reason: "Balanced nutrition" },
      { name: "Wet Food", emoji: "🥫", reason: "Extra hydration & taste" }
    );
  }

  if (mood <= 30) {
    recs.push(
      { name: "Treat Biscuits", emoji: "🍪", reason: "Favorite mood booster" },
      { name: "Catnip Treat", emoji: "🌿", reason: "Instant happiness" }
    );
  }

  if (recs.length === 0) {
    recs.push(
      { name: "Fresh Water", emoji: "💧", reason: "Always good to stay hydrated" },
      { name: "Light Snack", emoji: "🐾", reason: "Maintain a healthy diet" }
    );
  }

  return recs;
}

export function getCatMoodEmoji(mood: number): string {
  if (mood >= 71) return "😸";
  if (mood >= 31) return "😺";
  return "😿";
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export const ACTION_LABELS: Record<string, string> = {
  feed: "Fed",
  play: "Played",
  pet: "Petted",
  sleep: "Slept",
};

export const ACTION_EMOJIS: Record<string, string> = {
  feed: "🍽️",
  play: "🎾",
  pet: "🤝",
  sleep: "😴",
};
