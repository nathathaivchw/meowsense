"use server";

import { createClient } from "@/supabase/server";
import { generateCatResponse } from "@/lib/cat-brain";
import type { ChatMessage, Cat } from "@/types";

export async function sendChatMessage(
  cat: Cat,
  userMessage: string
): Promise<{ userMessage: string; catResponse: string } | { error: string }> {
  const supabase = await createClient();

  const { data: recentActivities } = await supabase
    .from("activity_logs")
    .select("*")
    .eq("cat_id", cat.id)
    .order("created_at", { ascending: false })
    .limit(5);

  const catResponse = generateCatResponse(
    cat,
    userMessage,
    recentActivities ?? []
  );

  await supabase.from("chat_history").insert({
    cat_id: cat.id,
    user_message: userMessage,
    cat_response: catResponse,
  });

  return { userMessage, catResponse };
}

export async function getChatHistory(catId: string): Promise<ChatMessage[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("chat_history")
    .select("*")
    .eq("cat_id", catId)
    .order("created_at", { ascending: true })
    .limit(50);

  return (data as ChatMessage[]) ?? [];
}
