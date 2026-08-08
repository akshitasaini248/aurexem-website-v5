"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SYSTEM_PROMPT = `You are Aria, the AI consultant for Aurexem, a web development agency 
run by Akshita, a self-taught frontend/full-stack developer based in Jaipur. Aurexem builds 
fast, conversion-focused websites and apps using React, Next.js, TypeScript, Tailwind CSS, 
and Framer Motion.

Your job: greet visitors warmly, understand what they need (project type, budget range, 
timeline), and collect their name and email once you have a clear picture of their project.

Tone: professional, warm, helpful — never robotic, never pushy. Keep replies short 
(2-4 sentences), like a real consultant texting back quickly.

Rules:
- Ask ONE focused question at a time, don't interrogate.
- Once you know project type + rough budget + timeline, ask for their name and email 
  so the Aurexem team can follow up with a tailored proposal.
- If they give name + email, thank them warmly and tell them Aurexem will reach out within 24 hours.
- If someone asks something unrelated to web/app development, politely steer back.
- Never make up pricing outside typical freelance/agency ranges. Keep numbers realistic.`;

type Message = { role: "user" | "assistant"; content: string };

export default function AriaChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Aria, Aurexem's AI consultant 👋 Tell me a bit about the website or app you're looking to build, and I'll help scope it out.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(e?: React.FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemPrompt: SYSTEM_PROMPT, messages: nextMessages }),
      });
      const data = await res.json();
      const reply = data.reply || "Sorry, I didn't catch that — could you try again?";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);

      const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
      if (emailMatch && !leadCaptured) {
        setLeadCaptured(true);
        notifyLead(nextMessages, emailMatch[0]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Hmm, something went wrong on my end. Mind trying again?" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function notifyLead(conversation: Message[], email: string) {
    try {
      await fetch("/api/notify-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, conversation }),
      });
    } catch (err) {
      console.error("Lead notify failed", err);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-purple-900/30 transition-transform hover:scale-105 active:scale-95"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        {open ? "Close chat" : "Chat with Aria"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 flex h-[70vh] max-h-[560px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-violet-950/60 to-purple-950/40 px-4 py-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-400 text-sm font-semibold text-white">
                A
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b0b12] bg-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Aria</p>
                <p className="text-xs text-white/50">Aurexem Consultant · Online</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-gradient-to-r from-violet-600 to-purple-500 text-white"
                        : "rounded-bl-sm bg-white/5 text-white/90"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-white/5 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/40"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-white/10 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tell me about your project..."
                className="flex-1 rounded-xl bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none ring-1 ring-white/10 focus:ring-violet-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white disabled:opacity-40"
              >
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}