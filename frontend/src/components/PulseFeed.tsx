import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STATES } from "../data/states";
import { PULSE_TEMPLATES } from "../data/content";

interface PulseItem {
  id: number;
  state: string;
  icon: string;
  text: string;
  time: string;
}

let counter = 0;
function makeItem(): PulseItem {
  const s = STATES[Math.floor(Math.random() * STATES.length)];
  const t = PULSE_TEMPLATES[Math.floor(Math.random() * PULSE_TEMPLATES.length)];
  return { id: counter++, state: s.name, icon: t.icon, text: t.text, time: "just now" };
}

export default function PulseFeed({ compact = false }: { compact?: boolean }) {
  const [items, setItems] = useState<PulseItem[]>(() =>
    Array.from({ length: compact ? 4 : 6 }, makeItem)
  );

  useEffect(() => {
    const iv = setInterval(() => {
      setItems((prev) => [makeItem(), ...prev].slice(0, compact ? 4 : 6));
    }, 2200);
    return () => clearInterval(iv);
  }, [compact]);

  return (
    <div className="space-y-2.5">
      <AnimatePresence initial={false}>
        {items.map((it) => (
          <motion.div
            key={it.id}
            layout
            initial={{ opacity: 0, x: -24, height: 0 }}
            animate={{ opacity: 1, x: 0, height: "auto" }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-naija-green/15 text-lg">
              {it.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-white/85">
                <span className="font-bold text-naija-lime">{it.state}</span> {it.text}
              </p>
              <span className="text-[10px] uppercase tracking-wider text-white/35">{it.time}</span>
            </div>
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-naija-lime" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
