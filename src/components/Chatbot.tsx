import { useEffect, useRef, useState } from "react";
import { Send, Heart } from "lucide-react";

type Msg = { id: number; role: "user" | "ai"; text: string };

const replies = [
  "I hear you. Tell me more about what's on your mind.",
  "That sounds really tough. You're not alone in this.",
  "Thank you for sharing — your feelings are valid.",
  "Let's slow down for a moment. Try one deep breath with me.",
  "What's one small thing that brought you comfort today?",
  "I'm here, and I'm listening — take your time.",
];

const Chatbot = () => {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, role: "ai", text: "Hi, I'm Lumen — your supportive peer. What's been on your mind lately?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = () => {
    const t = input.trim();
    if (!t) return;
    const id = Date.now();
    setMsgs((m) => [...m, { id, role: "user", text: t }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setMsgs((m) => [...m, { id: id + 1, role: "ai", text: reply }]);
      setTyping(false);
    }, 900 + Math.random() * 700);
  };

  return (
    <div className="glass flex h-[28rem] flex-col p-4">
      <div className="mb-3 flex items-center gap-2 border-b border-border/60 pb-3">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary">
          <Heart className="h-4 w-4 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium">Lumen</div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2 animate-pulse" />
            Supportive peer · always here
          </div>
        </div>
      </div>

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
        {typing && (
          <div className="flex w-fit items-center gap-1 rounded-2xl bg-gradient-primary px-4 py-3">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-foreground [animation-delay:-0.2s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-foreground [animation-delay:-0.1s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-foreground" />
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-2xl border border-border bg-secondary/40 p-1.5">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Share what's on your mind…"
          className="flex-1 bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none"
        />
        <button
          onClick={send}
          className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground transition-transform hover:scale-105"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
