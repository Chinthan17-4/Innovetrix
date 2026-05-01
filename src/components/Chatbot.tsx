import { useEffect, useRef, useState } from "react";
import { Send, Heart, WifiOff } from "lucide-react";

// ── Types ──────────────────────────────────────────────────
type Msg = { id: number; role: "user" | "ai"; text: string };

// ── Backend URL ────────────────────────────────────────────
// Uses a relative path — Vite proxies /api/* → Flask on port 5000
const API_URL = "/api/chat";

// ── Fallback replies (used if backend is offline) ──────────
const FALLBACK_REPLIES = [
  "I hear you. Tell me more about what's on your mind.",
  "That sounds really tough. You're not alone in this.",
  "Thank you for sharing — your feelings are valid.",
  "Let's slow down for a moment. Try one deep breath with me.",
  "What's one small thing that brought you comfort today?",
  "I'm here, and I'm listening — take your time.",
];

// ── Component ──────────────────────────────────────────────
const Chatbot = () => {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, role: "ai", text: "Hi, I'm Lumen — your supportive peer. What's been on your mind lately?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [offline, setOffline] = useState(false); // true if backend unreachable
  const endRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = async () => {
    const t = input.trim();
    if (!t || typing) return;

    const userMsgId = Date.now();

    // 1. Show the user's message immediately
    setMsgs((m) => [...m, { id: userMsgId, role: "user", text: t }]);
    setInput("");
    setTyping(true);

    try {
      // 2. Call the Flask backend
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: t }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      const reply = data.reply ?? "I'm here for you.";

      setOffline(false);
      setMsgs((m) => [...m, { id: userMsgId + 1, role: "ai", text: reply }]);

    } catch {
      // 3. Backend offline → use a friendly fallback reply
      setOffline(true);
      const fallback = FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
      setMsgs((m) => [...m, { id: userMsgId + 1, role: "ai", text: fallback }]);

    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="glass flex h-[28rem] flex-col p-4">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2 border-b border-border/60 pb-3">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary">
          <Heart className="h-4 w-4 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium">Lumen</div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            {offline ? (
              <>
                <WifiOff className="h-3 w-3 text-amber-400" />
                <span className="text-amber-400">Offline mode</span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-accent-2 animate-pulse" />
                Supportive peer · always here
              </>
            )}
          </div>
        </div>
      </div>

      {/* Message list */}
      <div className="scrollbar-thin flex-1 space-y-3 overflow-y-auto pr-1">
        {msgs.map((m) => (
          <div
            key={m.id}
            className={`max-w-[85%] animate-fade-in rounded-2xl px-4 py-2.5 text-sm ${
              m.role === "user"
                ? "ml-auto bg-secondary text-secondary-foreground"
                : "bg-gradient-primary text-primary-foreground"
            }`}
          >
            {m.text}
          </div>
        ))}

        {/* Typing indicator */}
        {typing && (
          <div className="flex w-fit items-center gap-1 rounded-2xl bg-gradient-primary px-4 py-3">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-foreground [animation-delay:-0.2s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-foreground [animation-delay:-0.1s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-foreground" />
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input bar */}
      <div className="mt-3 flex items-center gap-2 rounded-2xl border border-border bg-secondary/40 p-1.5">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Share what's on your mind…"
          className="flex-1 bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none"
          disabled={typing}
        />
        <button
          onClick={send}
          disabled={typing || !input.trim()}
          className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground transition-transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
