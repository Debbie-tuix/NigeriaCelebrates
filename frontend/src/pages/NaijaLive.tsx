import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { STREAMS } from "../data/content";

const CHAT_SEED = [
  { u: "Ada", m: "This stream dey sweet! 🔥" },
  { u: "Tunde", m: "Lagos to the world 🇳🇬" },
  { u: "Zainab", m: "Who else dey watch from Kano?" },
  { u: "Emeka", m: "Naija no dey carry last 💪" },
];
const RANDOM_MSGS = ["🔥🔥🔥", "Proudly Naija!", "This one mad o", "Sound clear die", "Greetings from Abuja", "❤️❤️", "Legend!", "We dey vibe"];
const NAMES = ["Bola", "Chioma", "Musa", "Efe", "Sade", "Ibrahim", "Naomi", "Kalu"];

export default function NaijaLive() {
  const [active, setActive] = useState(STREAMS[0]);
  const [chat, setChat] = useState(CHAT_SEED);
  const [msg, setMsg] = useState("");
  const [poll, setPoll] = useState<number | null>(null);
  const [floaters, setFloaters] = useState<{ id: number; e: string }[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const iv = setInterval(() => {
      setChat((c) => [...c.slice(-20), { u: NAMES[Math.floor(Math.random() * NAMES.length)], m: RANDOM_MSGS[Math.floor(Math.random() * RANDOM_MSGS.length)] }]);
    }, 2600);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [chat]);

  const react = (e: string) => {
    const id = Date.now();
    setFloaters((f) => [...f, { id, e }]);
    setTimeout(() => setFloaters((f) => f.filter((x) => x.id !== id)), 2000);
  };

  return (
    <div>
      <PageHero
        emoji="🔴"
        kicker="Naija Live"
        title={<>The nation, streaming <span className="text-gradient">live</span></>}
        subtitle="Tune into talents, quizzes, carnivals and culture happening right now across all 36 states."
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-[1.7fr_1fr]">
        {/* player */}
        <div>
          <div className="relative aspect-video overflow-hidden rounded-3xl glass">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-naija-green/30 to-naija-deep/10 text-8xl">{active.emoji}</div>
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> LIVE
            </div>
            <div className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">👁 {active.viewers.toLocaleString()}</div>

            {/* floating reactions */}
            {floaters.map((f) => (
              <motion.span
                key={f.id}
                initial={{ opacity: 1, y: 0, x: 0 }}
                animate={{ opacity: 0, y: -160, x: Math.random() * 60 - 30 }}
                transition={{ duration: 2 }}
                className="absolute bottom-16 right-10 text-3xl"
              >
                {f.e}
              </motion.span>
            ))}

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4">
              <div>
                <div className="font-bold text-white">{active.title}</div>
                <div className="text-xs text-white/60">{active.host} · {active.state}</div>
              </div>
              <div className="flex gap-2">
                {["❤️", "🔥", "👏", "🇳🇬"].map((e) => (
                  <button key={e} onClick={() => react(e)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-lg backdrop-blur transition hover:scale-110 active:scale-90">{e}</button>
                ))}
              </div>
            </div>
          </div>

          {/* poll */}
          <div className="mt-5 rounded-2xl glass p-5">
            <h3 className="mb-3 font-bold text-white">📊 Live Poll · Who's winning tonight?</h3>
            <div className="space-y-2">
              {["Team Lagos", "Team Abuja", "Team Kano"].map((o, i) => {
                const pct = [48, 33, 19][i];
                return (
                  <button key={o} onClick={() => setPoll(i)} className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left">
                    {poll !== null && <div className="absolute inset-y-0 left-0 bg-naija-green/25" style={{ width: `${pct}%` }} />}
                    <div className="relative flex justify-between text-sm">
                      <span className={`font-semibold ${poll === i ? "text-naija-lime" : "text-white/80"}`}>{o}</span>
                      {poll !== null && <span className="font-bold text-white/70">{pct}%</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* other streams */}
          <h3 className="mb-3 mt-8 text-xl font-extrabold text-white">More live now</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {STREAMS.map((s) => (
              <button key={s.title} onClick={() => setActive(s)} className={`flex items-center gap-3 rounded-2xl glass p-3 text-left transition hover:-translate-y-1 ${active.title === s.title ? "ring-1 ring-naija-green/50" : ""}`}>
                <div className="relative flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green/30 to-transparent text-3xl">
                  {s.emoji}
                  <span className="absolute left-1 top-1 rounded bg-red-600 px-1 text-[8px] font-bold text-white">LIVE</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white">{s.title}</div>
                  <div className="text-xs text-white/45">{s.host}</div>
                  <div className="text-[11px] text-naija-lime">👁 {s.viewers.toLocaleString()}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* chat */}
        <div className="flex h-[600px] flex-col rounded-3xl glass">
          <div className="border-b border-white/10 p-4 font-bold text-white">💬 Live Chat</div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {chat.map((c, i) => (
              <div key={i} className="text-sm">
                <span className="font-bold text-naija-lime">{c.u}: </span>
                <span className="text-white/80">{c.m}</span>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="flex gap-2 border-t border-white/10 p-3">
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && msg.trim()) { setChat((c) => [...c, { u: "You", m: msg }]); setMsg(""); } }}
              placeholder="Say something..."
              className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-naija-green/50"
            />
            <button onClick={() => { if (msg.trim()) { setChat((c) => [...c, { u: "You", m: msg }]); setMsg(""); } }} className="rounded-full bg-gradient-to-r from-naija-green to-naija-deep px-4 text-sm font-bold text-white">➤</button>
          </div>
        </div>
      </section>
    </div>
  );
}
