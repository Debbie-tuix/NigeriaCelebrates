import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const STOPS = [
  { path: "/", title: "Home", subtitle: "The nation awakens — one voice, one celebration", icon: "🇳🇬", dur: 8 },
  { path: "/", section: "map", title: "Interactive Map", subtitle: "Every state is clickable, every state glows", icon: "🗺️", dur: 8 },
  { path: "/talent", title: "Talent Zone", subtitle: "11 categories, 48,000+ creators", icon: "🎭", dur: 8 },
  { path: "/talent/music", title: "Category Deep-Dive", subtitle: "Reactions, comments, leaderboards", icon: "🎵", dur: 7 },
  { path: "/quiz", title: "Quiz Arena", subtitle: "Live game show with XP, streaks, badges", icon: "🧠", dur: 8 },
  { path: "/live", title: "Naija Live", subtitle: "Streaming, live chat, polls, floating reactions", icon: "🔴", dur: 8 },
  { path: "/votes", title: "Votes", subtitle: "Real-time animated rankings", icon: "🗳️", dur: 7 },
  { path: "/impact", title: "Impact Dashboard", subtitle: "Real-time national metrics", icon: "📊", dur: 8 },
  { path: "/opportunities", title: "Opportunity Hub", subtitle: "₦50M+ in scholarships, grants, fellowships", icon: "🌟", dur: 8 },
  { path: "/state-vs", title: "State vs State", subtitle: "36 states competing in real time", icon: "⚔️", dur: 8 },
  { path: "/hall", title: "Hall of Fame", subtitle: "5-tier prestige — Rookie to National Icon", icon: "🏛️", dur: 7 },
  { path: "/arena", title: "My Arena", subtitle: "Digital Passport, achievements, rankings", icon: "👤", dur: 8 },
];

export default function DemoMode({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);
  const nav = useNavigate();
  const current = STOPS[step];
  const totalDur = STOPS.reduce((a, s) => a + s.dur, 0);
  const progress = ((STOPS.slice(0, step).reduce((a, s) => a + s.dur, 0) + elapsed) / totalDur) * 100;

  // advance
  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(() => {
      setElapsed((e) => {
        if (e >= (current?.dur || 9)) {
          if (step < STOPS.length - 1) {
            setStep((s) => s + 1);
            return 0;
          }
          onDone();
          return e;
        }
        return e + 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [step, playing, current, onDone]);

  // navigate on step change
  useEffect(() => {
    if (current?.path) nav(current.path);
  }, [step, current, nav]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] pointer-events-none"
    >
      {/* top bar */}
      <div className="pointer-events-auto absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-naija-ink/95 to-transparent p-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-naija-gold/20 text-lg font-bold text-naija-gold">
            DEMO
          </span>
          <div>
            <div className="text-sm font-bold text-white">Judges Demo Mode</div>
            <div className="text-xs text-white/40">{step + 1}/{STOPS.length} · {Math.round(progress)}% complete</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            {playing ? "⏸" : "▶"}
          </button>
          <button
            onClick={onDone}
            className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            Exit demo ✕
          </button>
        </div>
      </div>

      {/* progress bar */}
      <div className="absolute inset-x-0 top-16 h-1 bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-naija-green to-naija-gold"
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>

      {/* bottom overlay with current stop info */}
      <div className="pointer-events-auto absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-naija-ink/95 to-transparent p-6 backdrop-blur">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-4"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-naija-green/30 to-transparent text-2xl">
              {current?.icon}
            </div>
            <div>
              <div className="text-lg font-extrabold text-white">{current?.title}</div>
              <div className="text-sm text-white/60">{current?.subtitle}</div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (step > 0) { setStep((s) => s - 1); setElapsed(0); }
            }}
            disabled={step === 0}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-30 hover:bg-white/20"
          >
            ←
          </button>
          <button
            onClick={() => {
              if (step < STOPS.length - 1) { setStep((s) => s + 1); setElapsed(0); }
              else onDone();
            }}
            className="rounded-full bg-gradient-to-r from-naija-green to-naija-deep px-5 py-2 text-sm font-bold text-white"
          >
            {step < STOPS.length - 1 ? "Next →" : "Finish ✓"}
          </button>
        </div>
      </div>

      {/* step dots */}
      <div className="pointer-events-auto absolute bottom-20 left-1/2 flex -translate-x-1/2 gap-1.5">
        {STOPS.map((_, i) => (
          <button
            key={i}
            onClick={() => { setStep(i); setElapsed(0); }}
            className={`h-1.5 rounded-full transition-all ${i === step ? "w-6 bg-naija-lime" : "w-2 bg-white/20 hover:bg-white/40"}`}
          />
        ))}
      </div>
    </motion.div>
  );
}
