import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/ui";
import { ICONS } from "../data/content";

const PRESTIGE_TIERS = [
  { id: "rookie", name: "Rookie", emoji: "🌱", color: "#94a3b8", req: "0–500 XP", desc: "Just joined the celebration" },
  { id: "patriot", name: "Patriot", emoji: "🇳🇬", color: "#00a651", req: "500–2,000 XP", desc: "Active contributor to the nation" },
  { id: "ambassador", name: "Ambassador", emoji: "🌍", color: "#22d3ee", req: "2,000–8,000 XP", desc: "Representing the platform proudly" },
  { id: "legend", name: "Legend", emoji: "⚡", color: "#f5c542", req: "8,000–20,000 XP", desc: "Exceptional impact on the nation" },
  { id: "icon", name: "National Icon", emoji: "🏆", color: "#f59e42", req: "20,000+ XP", desc: "Immortalised in the Hall of Fame" },
];

const HONOREES = [
  { name: "Tiwa Makinde", tier: "icon", xp: 24200, title: "Talent Champion 2026", state: "Lagos", emoji: "🎤" },
  { name: "Chidi Nwosu", tier: "icon", xp: 21500, title: "Quiz Grandmaster", state: "FCT Abuja", emoji: "🧠" },
  { name: "Zainab Aliyu", tier: "legend", xp: 15800, title: "Art Queen", state: "Kano", emoji: "🎨" },
  { name: "Efe Okoro", tier: "legend", xp: 12400, title: "Top Streamer", state: "Delta", emoji: "🔴" },
  { name: "Emeka Udeh", tier: "ambassador", xp: 7200, title: "Innovation Pioneer", state: "Enugu", emoji: "💡" },
  { name: "Naomi James", tier: "ambassador", xp: 6100, title: "Community Leader", state: "Plateau", emoji: "🤝" },
  { name: "Osaze Igbinedion", tier: "patriot", xp: 1800, title: "Photography Star", state: "Edo", emoji: "📷" },
  { name: "Bukola Ade", tier: "patriot", xp: 1200, title: "Hair Artistry Queen", state: "Oyo", emoji: "💇🏾‍♀️" },
];

export default function HallOfFame() {
  const [filter, setFilter] = useState("all");

  const tierMap = Object.fromEntries(PRESTIGE_TIERS.map((t) => [t.id, t]));
  const filtered = filter === "all" ? HONOREES : HONOREES.filter((h) => h.tier === filter);

  return (
    <div>
      <PageHero
        emoji="🏛️"
        kicker="Hall of Fame — National Monument"
        title={<>Where legends are <span className="text-gradient">immortalised</span></>}
        subtitle="Five tiers of national prestige. Every badge earned, every vote cast, every moment of excellence remembered forever."
      />

      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* prestige tiers */}
        <Reveal>
          <div className="mb-12 overflow-hidden rounded-3xl glass p-6">
            <h3 className="mb-6 text-xl font-extrabold text-white">🏅 Prestige System</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {PRESTIGE_TIERS.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="min-w-[180px] flex-1 rounded-2xl p-4"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}15, transparent)`,
                    border: `1px solid ${t.color}33`,
                  }}
                >
                  <div className="text-3xl">{t.emoji}</div>
                  <div className="mt-2 text-sm font-bold" style={{ color: t.color }}>{t.name}</div>
                  <div className="mt-1 text-xs text-white/50">{t.req}</div>
                  <div className="mt-1 text-[11px] text-white/40">{t.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* filters */}
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
              filter === "all" ? "bg-gradient-to-r from-naija-green to-naija-deep text-white" : "glass text-white/60"
            }`}
          >
            All Honorees
          </button>
          {PRESTIGE_TIERS.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === t.id ? "text-white" : "glass text-white/60"
              }`}
              style={filter === t.id ? { background: `${t.color}33`, color: t.color } : undefined}
            >
              {t.emoji} {t.name}
            </button>
          ))}
        </div>

        {/* honoree cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((h, i) => {
            const tier = tierMap[h.tier];
            return (
              <Reveal key={h.name} delay={i * 0.04}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="prestige-badge relative overflow-hidden rounded-3xl p-6 text-center"
                  style={{ "--prestige-color": tier?.color || "#94a3b8" } as React.CSSProperties}
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,197,66,0.1),transparent_60%)]" />
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl" style={{ background: `${tier?.color}33` }}>
                    {h.emoji}
                  </div>
                  <div className="mt-3 inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider" style={{ background: `${tier?.color}22`, color: tier?.color }}>
                    {tier?.name}
                  </div>
                  <h4 className="mt-3 text-xl font-extrabold text-white">{h.name}</h4>
                  <p className="text-xs text-white/50">{h.title} · {h.state}</p>
                  <div className="mt-4 flex items-center justify-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-extrabold" style={{ color: tier?.color }}>{h.xp.toLocaleString()}</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40">XP</div>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-center gap-0.5 text-naija-gold">
                    {"★★★★★".split("").map((s, j) => <span key={j} className="text-sm">{s}</span>)}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* eternal legends */}
        <h2 className="mb-6 mt-16 text-2xl font-extrabold text-white">⭐ Global icons honored</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ICONS.map((ic, i) => (
            <Reveal key={ic.name} delay={i * 0.04}>
              <div className="flex items-center gap-4 rounded-2xl glass p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-naija-gold/30 to-transparent text-2xl">{ic.emoji}</div>
                <div>
                  <div className="font-bold text-white">{ic.name}</div>
                  <div className="text-xs text-naija-lime">{ic.field}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
