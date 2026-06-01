"use client";

import { useState, useCallback } from "react";
import type { Cat } from "@/types";
import { toast } from "@/hooks/use-toast";

export function useCat(initialCat: Cat | null) {
  const [cat, setCat] = useState<Cat | null>(initialCat);
  const [loading, setLoading] = useState(false);

  const performAction = useCallback(
    async (action: "feed" | "play" | "pet" | "sleep") => {
      if (!cat) return;
      setLoading(true);

      try {
        const res = await fetch("/api/cat/action", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, catId: cat.id }),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          toast({
            title: "Can't do that right now",
            description: data.message,
            variant: "destructive",
          });
          return;
        }

        if (data.cat) {
          setCat(data.cat);
        }

        toast({
          title: "Done!",
          description: data.message,
          variant: "default",
        });
      } catch {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [cat]
  );

  return { cat, setCat, loading, performAction };
}
