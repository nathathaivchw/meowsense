import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/supabase/server";

export async function GET(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const catId = searchParams.get("catId");
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = parseInt(searchParams.get("limit") ?? "10");
  const action = searchParams.get("action");
  const order = searchParams.get("order") === "asc" ? true : false;

  if (!catId) {
    return NextResponse.json({ error: "catId required" }, { status: 400 });
  }

  // Verify ownership
  const { data: cat } = await supabase
    .from("cats")
    .select("id")
    .eq("id", catId)
    .eq("user_id", user.id)
    .single();

  if (!cat) {
    return NextResponse.json({ error: "Cat not found" }, { status: 404 });
  }

  let query = supabase
    .from("activity_logs")
    .select("*", { count: "exact" })
    .eq("cat_id", catId)
    .order("created_at", { ascending: order })
    .range((page - 1) * limit, page * limit - 1);

  if (action && action !== "all") {
    query = query.eq("action", action);
  }

  const { data, count, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ logs: data, count });
}
