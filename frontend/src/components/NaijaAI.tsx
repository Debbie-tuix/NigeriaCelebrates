import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp, LANGUAGES, type Lang } from "../context/AppContext"; // eslint-disable-line

/* ─── Personality definitions ─── */
interface Personality {
  id: string;
  name: string;
  title: string;
  emoji: string;
  color: string;
  desc: string;
  voice: "female" | "male";
  style: (input: string, lang: Lang) => string;
}

const PERSONALITIES: Personality[] = [
  {
    id: "ada",
    name: "Ada",
    title: "Friendly Guide",
    emoji: "👩🏾",
    color: "#f472b6",
    desc: "Warm, helpful, always smiling",
    voice: "female",
    style: (input, lang) => {
      const t = input.toLowerCase();
      if (lang === "YO") return "Ẹ kú àbọ̀! Ẹ jẹ́ kí n ràn yín lọ́wọ́ — kí n ṣe fún yín lónìí?";
      if (lang === "IG") return "Ndewo! Biko kwere m — gịnị m ga-eme gị taa?";
      if (lang === "HA") return "Sannu! Ina so in taimake ka — me za ka so in yi maka yau?";
      if (lang === "PD") return "How far! I dey here for you o — wetin you want make I help you with?";
      if (t.includes("talent")) return "The Talent Zone is buzzing right now! 🎭 Over 48,000 talents uploaded across all 36 states. Want me to show you trending creators?";
      if (t.includes("quiz")) return "Great minds think alike! 🧠 The Quiz Arena is live — 9,420 players are competing right now. Want some practice questions before you go in?";
      if (t.includes("vote") || t.includes("voting")) return "Your vote matters so much! 🗳️ Right now Tiwa Makinde leads Music with 48,000+ votes. Cast yours and make your state proud!";
      if (t.includes("live") || t.includes("stream")) return "6 streams are live right now! 🔴 Lagos Afrobeats Night is pulling 12,800 viewers. Want to tune in?";
      if (t.includes("map")) return "Our Interactive Map is the heart of Nigeria Celebrates! 🗺️ Every state glows with activity — tap one to explore its world.";
      if (t.includes("future")) return "The Future Nigeria Wall is full of bold visions for 2050! 🚀 Share yours and vote on the best ideas.";
      if (t.includes("help")) return "I'm here for anything — exploring the platform, learning about Nigerian culture, or even preparing for a quiz! What sounds fun?";
      return "Welcome to Nigeria Celebrates! 🇳🇬 I'm Ada, your friendly guide. I can help you explore talents, vote, take quizzes, discover culture, or navigate the platform. What would you like to do?";
    },
  },
  {
    id: "tunde",
    name: "Tunde",
    title: "Gist Master",
    emoji: "👨🏾",
    color: "#34d399",
    desc: "Funny, street-smart, entertaining",
    voice: "male",
    style: (input, lang) => {
      const t = input.toLowerCase();
      if (lang === "PD") return "Omo! Na Tunde you dey talk to — the gist master himself! Wetin dey happen? I go give you the latest hot gists for this platform.";
      if (t.includes("who")) return "Ah ah! You dey ask who? Na Naija we dey o! 36 states, 48,000+ talents, millions of votes — na the whole nation dey this platform. The gist plenty!";
      if (t.includes("benin") || t.includes("history")) return "See, you want history? The Benin Kingdom na one of the greatest civilizations EVER! Those bronzes? Dem dey museums worldwide. Edo people carry am for blood!";
      if (t.includes("lagos")) return "Lagos! 😂 Na Lagos be the real headquarters o — 5,000+ talents, every street get one star. From Surulere to VI, na the vibe be that!";
      if (t.includes("music")) return "The music gists sweet die! 🎵 Tiwa Makinde dey lead with 48K votes. Afrobeats don take over the world — and this platform na evidence!";
      if (t.includes("food")) return "You don ask! 😋 From jollof rice debate to amala and egusi — Naija food na heritage. The real question: whose jollof better, Lagos or Abuja?";
      return "Wetin dey my guy! Na Tunde, your gist master. I fit gist you about anything — culture, history, platform trends, or just chop talk. Wetin you wan hear?";
    },
  },
  {
    id: "mama",
    name: "Mama Naija",
    title: "Storyteller",
    emoji: "👩🏾‍🦳",
    color: "#f5c542",
    desc: "Wise, cultural, nurturing",
    voice: "female",
    style: (input, lang) => {
      const t = input.toLowerCase();
      if (lang === "YO") return "Ọmọ mi, kú àbọ̀. Mama wa níbí — ẹ sọ ọ̀rọ̀ tí ẹ fẹ́, a máa sọ ìtàn fún yín.";
      if (lang === "IG") return "Nwa m, ndewo. Mama nọọrọ ebe a — sọ ihe ị chọrọ, anyị ga-akọkọrịta.";
      if (t.includes("story") || t.includes("history")) return "Ah, you want story? Let me tell you — Nigeria is not just a country, it is a CONGLOMERATE OF KINGDOMS. From Benin to Sokoto, from Ife to Kanem-Bornu — every state carries centuries of civilization.";
      if (t.includes("culture")) return "Our culture is our crown. 🌍 Over 250 ethnic groups, 500+ languages — yet we stand as ONE nation. That is the miracle of Nigeria. Every creator on this platform carries that legacy.";
      if (t.includes("my-nigeria-story")) return "The 'My Nigeria Story' category is my favorite! 📖 Every Nigerian has a story — of struggle, triumph, hope. Share yours here. Your story is Nigeria's story.";
      return "Welcome, my child. I am Mama Naija — keeper of stories and wisdom. Ask me about our culture, our history, our people. Every question is a seed of knowledge.";
    },
  },
  {
    id: "coach",
    name: "Coach Naija",
    title: "Mentor",
    emoji: "👨🏾‍🏫",
    color: "#22d3ee",
    desc: "Strategic, motivational, analytical",
    voice: "male",
    style: (input, _lang) => {
      const t = input.toLowerCase(); // eslint-disable-line @typescript-eslint/no-unused-vars
      if (t.includes("quiz")) return "You want quiz coaching? Here's my strategy: (1) Study Nigerian geography first — states, capitals, zones. (2) Know your culture — kingdoms, festivals, food. (3) Practice speed — you get 15 seconds per question. Ready to train?";
      if (t.includes("talent") || t.includes("upload")) return "For talent uploads, my advice: QUALITY over quantity. A 15-second masterpiece beats a 5-minute average clip. Show your BEST work. And engage your community — replies, comments, sharing. That's how champions rise.";
      if (t.includes("vote") || t.includes("win")) return "Winning votes is about community, not just content. Connect with your state, engage other creators, and consistently deliver quality. Champions aren't made overnight.";
      if (t.includes("leaderboard") || t.includes("rank")) return "The leaderboard formula: consistent uploads + high engagement + community votes + quiz XP. The top creators do ALL four. That's the championship mindset.";
      return "Coach Naija in the building! 🎯 I'm here to mentor you through every aspect of Nigeria Celebrates — quiz prep, talent strategy, vote building, or platform mastery. What's your goal today?";
    },
  },
];

/* ─── Language greetings ─── */
const AI_GREETINGS: Record<Lang, string> = {
  EN: "Welcome! I'm your companion on this journey.",
  PD: "How far! Na your companion I be for this journey.",
  YO: "Kú àbọ̀! Ìwọ ni olùrànlọ́wọ́ yín lórí ìrìn àjò yìí.",
  HA: "Barka da zuwa! Ni ne mahaifin ku a wannan tafiya.",
  IG: "Nnọọ! Abụ m onye nyere gị aka na njem a.",
};

/* ─── Waveform visualizer ─── */
function Waveform({ active, color }: { active: boolean; color: string }) {
  const bars = 24;
  return (
    <div className="flex items-center justify-center gap-[2px]" style={{ height: 40 }}>
      {Array.from({ length: bars }).map((_, i) => {
        const dur = 0.4 + Math.random() * 0.6;
        return (
          <span
            key={i}
            className="waveform-bar"
            style={{
              background: color,
              opacity: active ? 0.9 : 0.25,
              height: active ? undefined : 4,
              "--wave-h": `${10 + Math.random() * 28}px` as unknown as number,
              "--wave-h2": `${6 + Math.random() * 14}px`,
              "--wave-h3": `${14 + Math.random() * 24}px`,
              "--wave-dur": `${dur}s`,
              "--wave-delay": `${i * 0.04}s`,
              transition: "opacity 0.3s",
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

/* ─── AI Avatar ─── */
function AIAvatar({ emoji, color, speaking }: { emoji: string; color: string; speaking: boolean }) {
  return (
    <div className="relative">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${
          speaking ? "ai-ring" : ""
        }`}
        style={{ background: `${color}33`, boxShadow: `0 0 24px ${color}44` }}
      >
        {emoji}
      </div>
      {speaking && (
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-naija-ink"
          style={{ background: color, animation: "glow-pulse 1.5s ease-in-out infinite" }}
        />
      )}
    </div>
  );
}

/* ─── Main component ─── */
export default function NaijaAI() {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [personality, setPersonality] = useState(PERSONALITIES[0]);
  const [aiLang, setAiLang] = useState<Lang>(lang);
  const [voiceMode, setVoiceMode] = useState<"female" | "male">("female");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<{ role: "ai" | "me"; text: string; time: string }[]>([
    { role: "ai", text: AI_GREETINGS[lang], time: "now" },
  ]);
  const [mode, setMode] = useState<"chat" | "gist" | "culture" | "quiz" | "feedback" | "explore">("chat");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing, open, fullscreen]);

  // Simulate speaking animation when AI replies
  useEffect(() => {
    if (speaking) {
      const t = setTimeout(() => setSpeaking(false), 2500);
      return () => clearTimeout(t);
    }
  }, [speaking]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;
      setMsgs((m) => [...m, { role: "me", text, time: "now" }]);
      setInput("");
      setTyping(true);
      setListening(false);
      setTimeout(() => {
        const reply = personality.style(text, aiLang);
        setTyping(false);
        setSpeaking(true);
        setMsgs((m) => [...m, { role: "ai", text: reply, time: "now" }]);
      }, 900 + Math.random() * 600);
    },
    [personality, aiLang]
  );

  const simulateVoice = useCallback(() => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      sendMessage("Who dey lead for music?");
    }, 2200);
  }, [sendMessage]);

  const suggestions = useMemo(() => {
    switch (mode) {
      case "gist": return ["Wetin dey trend today?", "Tell me the latest gist", "Who win the quiz?"];
      case "culture": return ["Tell me about Benin Kingdom", "What is Argungu Festival?", "Explain Igbo-Ukwu bronze"];
      case "quiz": return ["Give me quiz questions", "Quiz me on geography", "Test my history knowledge"];
      case "feedback": return ["Rate my talent upload", "How can I improve?", "What category suits me?"];
      case "explore": return ["Show me Lagos creators", "What's happening in Kano?", "Explore South South zone"];
      default: return ["Abeg wetin dey happen today?", "Who dey lead for music?", "Help me prepare for quiz.", "Tell me about Nigeria"];
    }
  }, [mode]);

  // Listen for external open events (from navbar button)
  useEffect(() => {
    const handler = () => setOpen(true);
    document.addEventListener("naija-ai-open", handler);
    return () => document.removeEventListener("naija-ai-open", handler);
  }, []);

  /* ─── Launcher ─── */
  const Launcher = () => (
    <motion.button
      onClick={() => setOpen((o) => !o)}
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-20 right-4 z-[90] flex h-16 w-16 items-center justify-center rounded-full shadow-2xl lg:bottom-6 lg:right-6"
      style={{
        background: `linear-gradient(135deg, ${personality.color}, var(--color-naija-deep))`,
        boxShadow: `0 0 30px ${personality.color}55, 0 8px 32px rgba(0,0,0,0.4)`,
      }}
      aria-label="Open Naija AI"
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full" style={{ background: `${personality.color}44` }} />
      <span className="relative text-2xl">{personality.emoji}</span>
    </motion.button>
  );

  /* ─── Chat panel content ─── */
  const ChatContent = ({ fs }: { fs: boolean }) => (
    <>
      {/* Header */}
      <div
        className="flex items-center justify-between p-4"
        style={{ background: `linear-gradient(135deg, ${personality.color}22, transparent)` }}
      >
        <div className="flex items-center gap-3">
          <AIAvatar emoji={personality.emoji} color={personality.color} speaking={speaking || typing} />
          <div>
            <div className="text-sm font-bold text-white">
              {personality.name} <span className="text-xs font-normal text-white/50">· {personality.title}</span>
            </div>
            <div className="text-[10px]" style={{ color: personality.color }}>
              {speaking ? "● Speaking..." : listening ? "● Listening..." : "● Online"} · {aiLang}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFullscreen((f) => !f)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10"
            title={fs ? "Exit fullscreen" : "Fullscreen"}
          >
            {fs ? "↙" : "↗"}
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Personality selector */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-white/5 p-3">
        {PERSONALITIES.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setPersonality(p);
              setVoiceMode(p.voice);
              setMsgs((m) => [...m, { role: "ai", text: `Hi! I'm ${p.name} — ${p.title}. ${p.desc}. How can I help?`, time: "now" }]);
            }}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              personality.id === p.id
                ? "ring-1"
                : "bg-white/5 text-white/60"
            }`}
            style={
              personality.id === p.id
                ? { background: `${p.color}22`, color: p.color, borderColor: `${p.color}55` }
                : undefined
            }
          >
            <span>{p.emoji}</span>
            {p.name}
          </button>
        ))}
      </div>

      {/* Mode + language + voice controls */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/5 px-3 py-2">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {([
            ["chat", "💬 Chat"],
            ["gist", "🗣️ Gist"],
            ["culture", "🏛️ Culture"],
            ["quiz", "🧠 Quiz Coach"],
            ["feedback", "🎯 Talent"],
            ["explore", "🗺️ Explore"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                mode === id ? "bg-white/15 text-white" : "bg-white/5 text-white/40 hover:text-white/70"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <select
            value={aiLang}
            onChange={(e) => setAiLang(e.target.value as Lang)}
            className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70 outline-none"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code} className="bg-naija-ink">
                {l.flag} {l.code}
              </option>
            ))}
          </select>
          <button
            onClick={() => setVoiceMode((v) => (v === "female" ? "male" : "female"))}
            className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70 transition hover:bg-white/10"
          >
            {voiceMode === "female" ? "👩 female" : "👨 male"}
          </button>
        </div>
      </div>

      {/* Waveform when speaking / listening */}
      {(speaking || listening) && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 56, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="flex items-center justify-center border-b border-white/5"
          style={{ background: `${personality.color}08` }}
        >
          <Waveform active={true} color={personality.color} />
          <span className="ml-2 text-xs text-white/50">{listening ? "Listening..." : "Speaking..."}</span>
        </motion.div>
      )}

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === "me" ? "justify-end" : "justify-start"} gap-2`}>
            {m.role === "ai" && (
              <div className="mt-1 shrink-0">
                <AIAvatar emoji={personality.emoji} color={personality.color} speaking={i === msgs.length - 1 && speaking} />
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "me"
                  ? "rounded-br-sm text-white"
                  : "rounded-bl-sm bg-white/8 text-white/90"
              }`}
              style={
                m.role === "me"
                  ? {
                      background: `linear-gradient(135deg, ${personality.color}, var(--color-naija-deep))`,
                    }
                  : undefined
              }
            >
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-2">
            <div className="shrink-0">
              <AIAvatar emoji={personality.emoji} color={personality.color} speaking />
            </div>
            <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white/8 px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-2 w-2 rounded-full"
                  style={{ background: personality.color, animation: `wave 1s ease-in-out ${i * 0.15}s infinite` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-3 pb-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => sendMessage(s)}
            className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60 transition hover:bg-white/10"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input row */}
      <div className="flex items-center gap-2 border-t border-white/10 p-3">
        <button
          onClick={simulateVoice}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
            listening ? "animate-shake" : ""
          }`}
          style={{
            background: listening ? personality.color : "rgba(255,255,255,0.05)",
            color: listening ? "#04140c" : "rgba(255,255,255,0.7)",
          }}
          aria-label="Voice"
        >
          {listening ? (
            <span className="speaking-indicator" style={{ height: 16 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  style={{
                    height: 16,
                    background: "#04140c",
                    "--wave-h": "16px",
                    "--wave-h2": "8px",
                    "--wave-h3": "20px",
                    "--wave-dur": "0.5s",
                    "--wave-delay": `${i * 0.08}s`,
                  } as CSSProperties}
                />
              ))}
            </span>
          ) : (
            "🎙️"
          )}
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          placeholder={
            mode === "quiz"
              ? "Ask for quiz practice..."
              : mode === "culture"
              ? "Ask about Nigerian culture..."
              : mode === "gist"
              ? "Wetin you wan hear?"
              : `Ask ${personality.name} anything...`
          }
          className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:ring-1"
          style={{ borderColor: `${personality.color}44` }}
        />
        <button
          onClick={() => sendMessage(input)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white transition hover:scale-105"
          style={{ background: `linear-gradient(135deg, ${personality.color}, var(--color-naija-deep))` }}
          aria-label="Send"
        >
          ➤
        </button>
      </div>
    </>
  );

  return (
    <>
      <Launcher />

      {/* Floating panel */}
      <AnimatePresence>
        {open && !fullscreen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            className="fixed bottom-36 right-4 z-[91] flex h-[75vh] max-h-[620px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl glass-strong shadow-2xl lg:bottom-24 lg:right-6"
          >
            <ChatContent fs={false} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen AI mode */}
      <AnimatePresence>
        {open && fullscreen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            className="fixed inset-0 z-[95] flex items-center justify-center overflow-hidden bg-naija-ink/95 backdrop-blur-xl"
          >
            <div className="relative flex h-[90vh] max-h-[800px] w-[90vw] max-w-lg flex-col overflow-hidden rounded-3xl glass-strong">
              <ChatContent fs={true} />
            </div>

            {/* Ambient orbs in full-screen */}
            <div className="pointer-events-none absolute inset-0">
              <div
                className="absolute left-10 top-10 h-60 w-60 animate-blob rounded-full blur-3xl"
                style={{ background: `${personality.color}15` }}
              />
              <div
                className="absolute -bottom-10 right-10 h-72 w-72 animate-blob rounded-full blur-3xl [animation-delay:4s]"
                style={{ background: `${personality.color}10` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
