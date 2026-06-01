import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const name = body.name || "Whiskers";

  // Check if user already has a cat
  const { data: existing } = await supabase
    .from("cats")
    .select("id")
    .eq("user_id", user.id)
    .single();

  if (existing) {
    return NextResponse.json({ cat: existing });
  }

  const { data, error } = await supabase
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

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ cat: data });
}
