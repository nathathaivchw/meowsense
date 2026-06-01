import { redirect } from "next/navigation";
import { createClient } from "@/supabase/server";
import { getActivityLogs } from "@/services/cat";
import { DashboardClient } from "./dashboard-client";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Get or create cat
  let { data: cat } = await supabase
    .from("cats")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (!cat) {
    const { data: newCat, error } = await supabase
      .from("cats")
      .insert({
        user_id: user.id,
        name: "Whiskers",
        hunger: 70,
        mood: 70,
        energy: 70,
      })
      .select()
      .single();

    if (error || !newCat) {
      console.error("Cat creation error:", error);
      return (
        <div className="text-center py-20">
          <p className="text-gray-500">Something went wrong creating your cat.</p>
          <p className="text-sm text-gray-400 mt-2">Error: {error?.message || "Unknown error"}</p>
          <p className="text-xs text-gray-400 mt-1">User ID: {user.id}</p>
          <p className="text-xs text-gray-400">Check browser console (F12) for details.</p>
        </div>
      );
    }
    cat = newCat;
  }

  const { logs } = await getActivityLogs(cat.id, 1, 5);

  return <DashboardClient initialCat={cat} initialLogs={logs} />;
}
