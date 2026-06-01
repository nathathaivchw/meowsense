"use server";

import { createClient } from "@/supabase/server";
import { clamp } from "@/lib/utils";
import type { Cat, ActivityLog, ActionResult } from "@/types";

export async function getCat(): Promise<Cat | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("cats")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return data;
}

export async function createCat(name: string): Promise<Cat | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("cats")
    .insert({
      user_id: user.id,
      name,
      hunger: 70,
      mood: 70,
      energy: 70,
    })
    .select()
    .single();

  return data;
}

async function updateCatAndLog(
  catId: string,
  before: { hunger: number; mood: number; energy: number },
  after: { hunger: number; mood: number; energy: number },
  action: string
) {
  const supabase = await createClient();

  const { data: cat } = await supabase
    .from("cats")
    .update({
      hunger: after.hunger,
      mood: after.mood,
      energy: after.energy,
    })
    .eq("id", catId)
    .select()
    .single();

  await supabase.from("activity_logs").insert({
    cat_id: catId,
    action,
    before_hunger: before.hunger,
    before_mood: before.mood,
    before_energy: before.energy,
    after_hunger: after.hunger,
    after_mood: after.mood,
    after_energy: after.energy,
  });

  return cat;
}

export async function feedCat(catId: string, cat: Cat): Promise<ActionResult> {
  if (cat.hunger >= 100) {
    return { success: false, message: "Your cat is already full." };
  }

  const after = {
    hunger: clamp(cat.hunger + 30),
    mood: clamp(cat.mood + 5),
    energy: cat.energy,
  };

  const updated = await updateCatAndLog(
    catId,
    { hunger: cat.hunger, mood: cat.mood, energy: cat.energy },
    after,
    "feed"
  );

  return { success: true, message: "You fed your cat! 🍽️", cat: updated ?? undefined };
}

export async function playCat(catId: string, cat: Cat): Promise<ActionResult> {
  if (cat.energy < 20) {
    return { success: false, message: "Not enough energy to play." };
  }

  const after = {
    hunger: cat.hunger,
    mood: clamp(cat.mood + 20),
    energy: clamp(cat.energy - 15),
  };

  const updated = await updateCatAndLog(
    catId,
    { hunger: cat.hunger, mood: cat.mood, energy: cat.energy },
    after,
    "play"
  );

  return { success: true, message: "Playtime! Your cat is happy! 🎾", cat: updated ?? undefined };
}

export async function petCat(catId: string, cat: Cat): Promise<ActionResult> {
  const after = {
    hunger: cat.hunger,
    mood: clamp(cat.mood + 10),
    energy: cat.energy,
  };

  const updated = await updateCatAndLog(
    catId,
    { hunger: cat.hunger, mood: cat.mood, energy: cat.energy },
    after,
    "pet"
  );

  return { success: true, message: "Your cat loves the pets! 🤝", cat: updated ?? undefined };
}

export async function sleepCat(catId: string, cat: Cat): Promise<ActionResult> {
  if (cat.energy > 50) {
    return {
      success: false,
      message: "Your cat is not tired enough to sleep.",
    };
  }

  const after = {
    hunger: clamp(cat.hunger - 5),
    mood: clamp(cat.mood + 5),
    energy: clamp(cat.energy + 30),
  };

  const updated = await updateCatAndLog(
    catId,
    { hunger: cat.hunger, mood: cat.mood, energy: cat.energy },
    after,
    "sleep"
  );

  return { success: true, message: "Sweet dreams! Your cat is resting. 😴", cat: updated ?? undefined };
}

export async function getActivityLogs(
  catId: string,
  page = 1,
  pageSize = 10,
  action?: string,
  order: "asc" | "desc" = "desc"
): Promise<{ logs: ActivityLog[]; count: number }> {
  const supabase = await createClient();

  let query = supabase
    .from("activity_logs")
    .select("*", { count: "exact" })
    .eq("cat_id", catId)
    .order("created_at", { ascending: order === "asc" })
    .range((page - 1) * pageSize, page * pageSize - 1);

  if (action && action !== "all") {
    query = query.eq("action", action);
  }

  const { data, count } = await query;

  return { logs: (data as ActivityLog[]) ?? [], count: count ?? 0 };
}

export async function simulateDecay(catId: string, cat: Cat): Promise<Cat | null> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("cats")
    .update({
      hunger: clamp(cat.hunger - 10),
      mood: clamp(cat.mood - 5),
      energy: clamp(cat.energy - 5),
    })
    .eq("id", catId)
    .select()
    .single();

  return data;
}
