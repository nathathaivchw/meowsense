"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { CatAvatar } from "@/components/cat/cat-avatar";
import { StatusBars } from "@/components/cat/status-bars";
import { toast } from "@/hooks/use-toast";
import { Send, Loader2 } from "lucide-react";
import { formatRelativeTime, getCatMoodEmoji } from "@/lib/utils";
import type { Cat, ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

interface ChatClientProps {
  cat: Cat;
  initialHistory: ChatMessage[];
}

interface DisplayMessage {
  id: string;
  role: "user" | "cat";
  content: string;
  timestamp: string;
}

export function ChatClient({ cat, initialHistory }: ChatClientProps) {
  const [messages, setMessages] = useState<DisplayMessage[]>(() =>
    initialHistory.flatMap((h) => [
      { id: `${h.id}-user`, role: "user" as const, content: h.user_message, timestamp: h.created_at },
      { id: `${h.id}-cat`, role: "cat" as const, content: h.cat_response, timestamp: h.created_at },
    ])
  );
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput("");

    const userMsg: DisplayMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ catId: cat.id, message: text }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast({ title: "Error", description: data.error ?? "Failed to get response", variant: "destructive" });
        return;
      }

      const catMsg: DisplayMessage = {
        id: `cat-${Date.now()}`,
        role: "cat",
        content: data.catResponse,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, catMsg]);
    } catch {
      toast({ title: "Network error", description: "Could not reach the server.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Chat with {cat.name}</h1>
        <p className="text-gray-500 text-sm">Talk to your cat — they respond based on their current mood!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sidebar */}
        <div className="space-y-4">
          <Card className="p-6 flex flex-col items-center">
            <CatAvatar name={cat.name} mood={cat.mood} size="md" />
          </Card>
          <Card className="p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Cat Status</p>
            <StatusBars cat={cat} />
          </Card>
          <Card className="p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Suggestions</p>
            <div className="space-y-1.5">
              {[
                "Are you hungry?",
                "Want to play?",
                "How are you feeling?",
                "What do you want to eat?",
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="w-full text-left text-xs py-1.5 px-2.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Chat Area */}
        <div className="md:col-span-2 flex flex-col h-[600px]">
          <Card className="flex-1 flex flex-col overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 text-gray-400">
                  <span className="text-5xl">{getCatMoodEmoji(cat.mood)}</span>
                  <div>
                    <p className="font-medium text-gray-600">Say hello to {cat.name}!</p>
                    <p className="text-sm">Your cat is waiting to chat 🐾</p>
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-3 animate-fade-in",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm",
                    msg.role === "cat" ? "bg-orange-100" : "bg-blue-100"
                  )}>
                    {msg.role === "cat" ? getCatMoodEmoji(cat.mood) : "👤"}
                  </div>
                  <div className={cn(
                    "max-w-[75%] space-y-1",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}>
                    <div className={cn(
                      "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                      msg.role === "cat"
                        ? "bg-orange-50 text-gray-800 rounded-tl-sm"
                        : "bg-blue-500 text-white rounded-tr-sm"
                    )}>
                      {msg.content}
                    </div>
                    <p className={cn(
                      "text-xs text-gray-400",
                      msg.role === "user" ? "text-right" : "text-left"
                    )}>
                      {formatRelativeTime(msg.timestamp)}
                    </p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-3 animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-sm">
                    {getCatMoodEmoji(cat.mood)}
                  </div>
                  <div className="bg-orange-50 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-orange-100 p-4">
              <form onSubmit={sendMessage} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Talk to ${cat.name}…`}
                  disabled={loading}
                  className="flex-1"
                />
                <Button type="submit" disabled={loading || !input.trim()} size="icon">
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
