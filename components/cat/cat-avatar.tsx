"use client";

import { getCatMoodEmoji, getMoodStatus } from "@/lib/utils";

interface CatAvatarProps {
  name: string;
  mood: number;
  size?: "sm" | "md" | "lg";
}

export function CatAvatar({ name, mood, size = "md" }: CatAvatarProps) {
  const emoji = getCatMoodEmoji(mood);
  const status = getMoodStatus(mood);

  const sizes = {
    sm: { container: "w-16 h-16", emoji: "text-4xl" },
    md: { container: "w-28 h-28", emoji: "text-6xl" },
    lg: { container: "w-36 h-36", emoji: "text-7xl" },
  };

  const { container, emoji: emojiSize } = sizes[size];

  const animationClass =
    status === "Happy"
      ? "animate-cat-bounce"
      : status === "Sad"
      ? "animate-pulse-soft"
      : "";

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`${container} rounded-full bg-gradient-to-b from-orange-100 to-orange-50 border-4 border-orange-200 flex items-center justify-center shadow-lg ${animationClass}`}
      >
        <span className={emojiSize} role="img" aria-label={`${name} the cat`}>
          {emoji}
        </span>
      </div>
      <div className="text-center">
        <p className="font-bold text-gray-800">{name}</p>
        <p className="text-xs text-gray-500">{status === "Happy" ? "Purring away ✨" : status === "Sad" ? "Needs love 💙" : "Feeling okay 🐾"}</p>
      </div>
    </div>
  );
}
