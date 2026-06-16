import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SCENES = [
  { lines: ["Before the voices...", "Before the talents...", "Before the champions..."], sub: "Comes a nation united by possibility." },
  { lines: ["36 states.", "One heartbeat."], sub: "The nation awakens." },
  { lines: ["Music. Football. Art.", "Fashion. Tech. Culture."], sub: "Everything orbits around us." },
  { lines: ["English · Pidgin · Yoruba", "Hausa · Igbo"], sub: "One voice, many tongues." },
  { lines: ["ONE NATION.", "ONE VOICE.", "ONE CELEBRATION."], sub: "" },
];

const ORBIT_ICONS = ["🎵", "⚽", "📷", "🎨", "👗", "💡", "🎭", "🏀"];

export default function CinematicIntro({ onDone }: { onDone: () => void }) {
  const [scene, setScene] = useState(0);
  const [stats] = useState({ states: 36, talents: 48210, votes: 1284900, streams: 326 });

  useEffect(() => {
    const timers = [2600, 2400, 2400, 2400, 2600];
    if (scene >= SCENES.length) {
      const t = setTimeout(onDone, 400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setScene((s) => s + 1), timers[scene]);
    return () => clearTimeout(t);
  }, [scene, onDone]);

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        d: Math.random() * 4,
        s: 1 + Math.random() * 2.5,
      })),
    []
  );

  const last = scene === SCENES.length - 1;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-naija-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* particle field */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-naija-lime"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s }}
            animate={{ opacity: [0, 0.9, 0.2], scale: [0.5, 1.4, 0.8] }}
            transition={{ duration: 3, delay: p.d, repeat: Infinity }}
          />
        ))}
      </div>

      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-naija-green/20 blur-[120px]" />

      {/* orbiting symbols on later scenes */}
      {scene >= 2 && scene < 4 && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-2 w-2">
            {ORBIT_ICONS.map((ic, i) => (
              <span
                key={i}
                className="absolute text-2xl"
                style={{
                  // @ts-expect-error custom prop
                  "--orbit-r": "140px",
                  animation: `orbit ${10 + i}s linear infinite`,
                  animationDelay: `${-i * 1.2}s`,
                }}
              >
                {ic}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* scene text */}
      <div className="relative z-10 px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {SCENES[scene]?.lines.map((l, i) => (
              <motion.h1
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.35 }}
                className={
                  last
                    ? "text-gradient text-4xl font-black leading-none tracking-tight sm:text-6xl md:text-7xl"
                    : "text-2xl font-bold text-white/90 sm:text-4xl"
                }
              >
                {l}
              </motion.h1>
            ))}
            {SCENES[scene]?.sub && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-6 text-sm uppercase tracking-[0.3em] text-naija-lime/70"
              >
                {SCENES[scene].sub}
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* live stats on scene index 1 */}
        {scene === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {[
              ["States Connected", stats.states],
              ["Talents Uploaded", stats.talents.toLocaleString()],
              ["Votes Cast", stats.votes.toLocaleString()],
              ["Live Streams", stats.streams],
            ].map(([label, val]) => (
              <div key={label} className="glass rounded-xl px-4 py-3">
                <div className="text-xl font-extrabold text-naija-lime">{val}</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50">{label}</div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* progress + skip */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4">
        <div className="flex gap-2">
          {SCENES.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === scene ? "w-8 bg-naija-green" : "w-3 bg-white/20"
              }`}
            />
          ))}
        </div>
        <button
          onClick={onDone}
          className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium text-white/70 backdrop-blur transition hover:bg-white/10 hover:text-white"
        >
          Skip intro →
        </button>
      </div>
    </motion.div>
  );
}
