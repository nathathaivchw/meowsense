import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/supabase/server";
import { generateCatResponse } from "@/lib/cat-brain";
import type { Cat, ActivityLog } from "@/types";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { catId, message } = body as { catId: string; message: string };

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  // Verify ownership
  const { data: cat } = await supabase
    .from("cats")
    .select("*")
    .eq("id", catId)
    .eq("user_id", user.id)
    .single();

  if (!cat) {
    return NextResponse.json({ error: "Cat not found" }, { status: 404 });
  }

  // Get recent activities for context
  const { data: recentActivities } = await supabase
    .from("activity_logs")
    .select("*")
    .eq("cat_id", catId)
    .order("created_at", { ascending: false })
    .limit(5);

  try {
    const catResponse = generateCatResponse(
      cat as Cat,
      message,
      (recentActivities ?? []) as ActivityLog[]
    );

    // Save to chat history
    await supabase.from("chat_history").insert({
      cat_id: catId,
      user_message: message,
      cat_response: catResponse,
    });

    return NextResponse.json({ catResponse });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
