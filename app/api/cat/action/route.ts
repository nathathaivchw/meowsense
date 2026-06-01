import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/supabase/server";
import { feedCat, playCat, petCat, sleepCat } from "@/services/cat";
import type { Cat } from "@/types";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { action, catId } = body as { action: string; catId: string };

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

  let result;
  switch (action) {
    case "feed":
      result = await feedCat(catId, cat as Cat);
      break;
    case "play":
      result = await playCat(catId, cat as Cat);
      break;
    case "pet":
      result = await petCat(catId, cat as Cat);
      break;
    case "sleep":
      result = await sleepCat(catId, cat as Cat);
      break;
    default:
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  return NextResponse.json(result);
}
