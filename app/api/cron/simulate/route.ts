import { NextRequest, NextResponse } from "next/server";
import { createClient as createServiceClient } from "@supabase/supabase-js";
import { clamp } from "@/lib/utils";

// This endpoint is called by a cron job (e.g., Vercel Cron) every hour.
// Secure it with a secret header.

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: cats, error } = await supabase.from("cats").select("*");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const updates = (cats ?? []).map(async (cat) => {
    await supabase
      .from("cats")
      .update({
        hunger: clamp(cat.hunger - 10),
        mood: clamp(cat.mood - 5),
        energy: clamp(cat.energy - 5),
      })
      .eq("id", cat.id);
  });

  await Promise.all(updates);

  return NextResponse.json({ updated: (cats ?? []).length });
}
