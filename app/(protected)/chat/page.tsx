import { redirect } from "next/navigation";
import { createClient } from "@/supabase/server";
import { getCat } from "@/services/cat";
import { getChatHistory } from "@/services/chat";
import { ChatClient } from "./chat-client";

export default async function ChatPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const cat = await getCat();
  if (!cat) redirect("/dashboard");

  const history = await getChatHistory(cat.id);

  return <ChatClient cat={cat} initialHistory={history} />;
}
