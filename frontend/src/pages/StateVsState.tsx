import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Reveal, Counter } from "../components/ui";
import { STATES } from "../data/states";

const METRICS = [
  { key: "talents", label: "Talent Uploads", emoji: "🎭", color: "#f472b6" },
  { key: "votes", label: "Votes Received", emoji: "🗳️", color: "#00a651" },
  { key: "quiz", label: "Quiz Participation", emoji: "🧠", color: "#f5c542" },
  { key: "streams", label: "Streams Hosted", emoji: "🔴", color: "#ef4444" },
  { key: "innovation", label: "Innovations Shared", emoji: "💡", color: "#22d3ee" },
];

function generateScores() {
  return STATES.map((s) => ({
    ...s,
    scores: {
      talents: s.talents + Math.floor(Math.random() * 200),
      votes: s.talents * 8 + Math.floor(Math.random() * 5000),
      quiz: Math.floor(s.activity * 30 + Math.random() * 500),
      streams: Math.floor(s.activity * 2 + Math.random() * 50),
      innovation: Math.floor(s.activity * 5 + Math.random() * 200),
    },
    total: 0,
  }));
}

function calcTotal(scores: Record<string, number>) {
  return Object.values(scores).reduce((a, b) => a + b, 0);
}

export default function StateVsState() {
  const [metric, setMetric] = useState("talents");
  const [rankings, setRankings] = useState(() => {
    const data = generateScores().map((s) => ({ ...s, total: calcTotal(s.scores) }));
    return data.sort((a, b) => b.total - a.total);
  });

  // live updates
  useEffect(() => {
    const iv = setInterval(() => {
      setRankings((prev) =>
        prev.map((s) => {
          const key = METRICS[Math.floor(Math.random() * METRICS.length)].key as keyof typeof s.scores;
          const updated = { ...s.scores, [key]: s.scores[key] + Math.floor(Math.random() * 50) };
          return { ...s, scores: updated, total: calcTotal(updated) };
        }).sort((a, b) => b.total - a.total)
      );
    }, 2500);
    return () => clearInterval(iv);
  }, []);

  const maxScore = Math.max(...rankings.map((r) => r.scores[metric as keyof typeof r.scores]));
  const top3 = rankings.slice(0, 3);
  const podiumColors = ["#f5c542", "#c0c0c0", "#cd7f32"];

  return (
    <div>
      <PageHero
        emoji="⚔️"
        kicker="State vs State"
        title={<>36 states. <span className="text-gradient">One champion.</span></>}
        subtitle="Watch states compete in real time across talents, votes, quiz participation, streams and innovation."
      />

      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* metric selector */}
        <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
          {METRICS.map((m) => (
            <button
              key={m.key}
              onClick={() => setMetric(m.key)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                metric === m.key ? "text-white" : "glass text-white/60"
              }`}
              style={metric === m.key ? { background: `${m.color}33`, color: m.color } : undefined}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>

        {/* podium */}
        <Reveal>
          <div className="mb-10 flex items-end justify-center gap-4 sm:gap-8">
            {[top3[1], top3[0], top3[2]].map((s, i) => {
              const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
              const heights = [180, 240, 140];
              const medalEmojis = ["🥈", "🥇", "🥉"];
              return (
                <motion.div
                  key={s.id}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.15, type: "spring", damping: 16 }}
                  className="flex flex-col items-center"
                >
                  <div className="mb-2 text-4xl">{medalEmojis[i]}</div>
                  <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-naija-green/30 to-transparent text-lg font-extrabold text-white">
                    {s.id}
                  </div>
                  <div className="mb-3 text-sm font-bold text-white">{s.name}</div>
                  <div
                    className="flex w-20 flex-col items-center justify-end rounded-t-xl sm:w-28"
                    style={{
                      height: heights[i],
                      background: `linear-gradient(to top, ${podiumColors[i]}44, transparent)`,
                      border: `1px solid ${podiumColors[i]}44`,
                    }}
                  >
                    <div className="pb-4 text-center">
                      <div className="text-xs font-bold text-white/70">{rank}</div>
                      <div className="text-sm font-extrabold" style={{ color: podiumColors[i] }}>
                        <Counter to={s.scores[metric as keyof typeof s.scores]} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        {/* full leaderboard */}
        <Reveal>
          <div className="rounded-3xl glass p-6">
            <h3 className="mb-4 text-xl font-extrabold text-white">📊 Live Rankings</h3>
            <div className="space-y-2">
              {rankings.map((s, i) => {
                const val = s.scores[metric as keyof typeof s.scores];
                return (
                  <Link to={`/state/${s.id}`} key={s.id}>
                    <motion.div
                      layout
                      className="flex items-center gap-3 rounded-xl bg-white/5 p-3 transition hover:bg-white/10"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                          i < 3 ? "bg-naija-gold text-naija-ink" : "bg-white/10 text-white/60"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-naija-green/30 to-transparent text-xs font-bold text-white">
                        {s.id}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-white">{s.name}</div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: METRICS.find((m) => m.key === metric)?.color }}
                            animate={{ width: `${(val / maxScore) * 100}%` }}
                            transition={{ type: "spring", damping: 20 }}
                          />
                        </div>
                      </div>
                      <span className="w-20 text-right text-sm font-bold text-naija-lime">
                        <Counter to={val} />
                      </span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
