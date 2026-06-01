"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFoodRecommendations } from "@/lib/utils";

interface FoodRecommendationsProps {
  hunger: number;
  mood: number;
}

export function FoodRecommendations({ hunger, mood }: FoodRecommendationsProps) {
  const recommendations = getFoodRecommendations(hunger, mood);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <span>🍴</span> Food Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-2">
          {recommendations.map((rec) => (
            <div
              key={rec.name}
              className="flex items-center gap-3 p-3 rounded-xl bg-orange-50 border border-orange-100"
            >
              <span className="text-2xl">{rec.emoji}</span>
              <div>
                <p className="font-medium text-gray-800 text-sm">{rec.name}</p>
                <p className="text-xs text-gray-500">{rec.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
