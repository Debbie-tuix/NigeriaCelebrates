import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/ui";
import { ICONS } from "../data/content";

export default function GlobalIcons() {
  const [votes, setVotes] = useState(ICONS.map((i) => i.votes));
  const [voted, setVoted] = useState<Record<number, boolean>>({});

  const vote = (i: number) => {
    if (voted[i]) return;
    setVotes((v) => v.map((n, j) => (j === i ? n + 1 : n)));
    setVoted((p) => ({ ...p, [i]: true }));
  };

  return (
    <div>
      <PageHero
        emoji="🌍"
        kicker="Nigeria Global Icons"
        title={<>Nigerians shaping the <span className="text-gradient">world</span></>}
        subtitle="Celebrate and vote for the legends carrying the green-white-green across the globe."
      />

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ICONS.map((ic, i) => (
            <Reveal key={ic.name} delay={i * 0.05}>
              <motion.div whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-3xl glass p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-naija-gold/20 blur-2xl transition group-hover:bg-naija-gold/30" />
                <div className="flex items-start justify-between">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-naija-gold/30 to-transparent text-4xl">{ic.emoji}</div>
                  <span className="rounded-full bg-naija-green/15 px-3 py-1 text-xs font-bold text-naija-lime">{ic.field}</span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-white">{ic.name}</h3>
                <p className="mt-1 text-sm text-white/55">{ic.note}</p>

                {/* timeline */}
                <div className="mt-5 flex gap-1.5">
                  {["Born", "Breakthrough", "Global", "Legend"].map((t, j) => (
                    <div key={t} className="flex-1 text-center">
                      <div className={`mx-auto h-2 w-2 rounded-full ${j <= 2 ? "bg-naija-lime" : "bg-white/20"}`} />
                      <div className="mt-1 text-[9px] text-white/40">{t}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-naija-gold">🗳️ {votes[i].toLocaleString()}</span>
                  <button
                    onClick={() => vote(i)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${voted[i] ? "bg-naija-gold text-naija-ink" : "bg-gradient-to-r from-naija-green to-naija-deep text-white hover:scale-105"}`}
                  >
                    {voted[i] ? "✓ Voted" : "Vote now"}
                  </button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
