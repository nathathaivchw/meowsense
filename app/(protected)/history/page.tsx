import { redirect } from "next/navigation";
import { createClient } from "@/supabase/server";
import { getCat } from "@/services/cat";
import { HistoryClient } from "./history-client";

export default async function HistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const cat = await getCat();
  if (!cat) redirect("/dashboard");

  return <HistoryClient catId={cat.id} catName={cat.name} />;
}
