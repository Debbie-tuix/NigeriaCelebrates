import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button, Reveal, Counter } from "../components/ui";
import { STATES, ZONE_COLORS } from "../data/states";
import { CREATORS, STREAMS } from "../data/content";

export default function StatePage() {
  const { id } = useParams();
  const state = STATES.find((s) => s.id === id) || STATES[0];
  const color = ZONE_COLORS[state.zone];
  const locals = CREATORS.slice(0, 6);
  const stream = STREAMS[STATES.indexOf(state) % STREAMS.length];

  return (
    <div>
      {/* hero */}
      <section className="relative mx-auto max-w-7xl px-5 pt-6">
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12" style={{ background: `linear-gradient(135deg, ${color}33, transparent)` }}>
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full blur-3xl" style={{ background: `${color}44` }} />
          <Link to="/" className="text-sm text-white/50 hover:text-naija-lime">← Back to map</Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: `${color}22`, color }}>{state.zone}</span>
            <span className="text-xs text-white/50">Capital · {state.capital}</span>
          </div>
          <h1 className="mt-3 text-5xl font-black text-white sm:text-6xl">{state.name}</h1>
          <p className="mt-3 max-w-xl text-lg text-white/65">{state.fact}</p>
          <div className="mt-6 grid max-w-md grid-cols-3 gap-4">
            <div><div className="text-2xl font-extrabold text-naija-lime"><Counter to={state.talents} /></div><div className="text-xs uppercase tracking-wider text-white/40">Talents</div></div>
            <div><div className="text-2xl font-extrabold text-naija-gold">{state.activity}%</div><div className="text-xs uppercase tracking-wider text-white/40">Activity</div></div>
            <div><div className="truncate text-2xl font-extrabold text-white">🏆</div><div className="text-xs uppercase tracking-wider text-white/40">{state.champion}</div></div>
          </div>
        </div>
      </section>

      {/* local talents */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-white">🎭 {state.name} talents</h2>
          <Button to="/talent" variant="outline" size="sm">All talents →</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locals.map((c, i) => (
            <Reveal key={c.handle + i} delay={i * 0.04}>
              <motion.div whileHover={{ y: -4 }} className="flex items-center gap-4 rounded-2xl glass p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green/30 to-transparent text-2xl">{c.emoji}</div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bold text-white">{c.name}</div>
                  <div className="text-xs text-white/45">{c.handle}</div>
                </div>
                <span className="text-xs font-bold text-naija-lime">{c.votes.toLocaleString()}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* split: stream + leaderboard + culture */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-16 lg:grid-cols-3">
        <Reveal>
          <div className="rounded-3xl glass p-6">
            <h3 className="mb-4 font-bold text-white">🔴 Local stream</h3>
            <div className="relative flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-naija-green/30 to-transparent text-5xl">
              {stream.emoji}
              <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">LIVE</span>
            </div>
            <div className="mt-3 font-semibold text-white">{stream.title}</div>
            <Button to="/live" variant="ghost" size="sm" full className="mt-3">Watch now →</Button>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-3xl glass p-6">
            <h3 className="mb-4 font-bold text-white">🏆 State leaderboard</h3>
            <div className="space-y-2">
              {locals.slice(0, 5).map((c, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i < 3 ? "bg-naija-gold text-naija-ink" : "bg-white/10 text-white/60"}`}>{i + 1}</span>
                  <span className="flex-1 truncate text-sm text-white/80">{c.name}</span>
                  <span className="text-xs font-bold text-naija-lime">{(c.votes - i * 800).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl glass p-6">
            <h3 className="mb-4 font-bold text-white">🏛️ Culture & heritage</h3>
            <p className="text-sm text-white/65">{state.fact}</p>
            <div className="mt-4 space-y-2">
              {[["Capital", state.capital], ["Zone", state.zone], ["Champion", state.champion]].map(([k, v]) => (
                <div key={k} className="flex justify-between rounded-lg bg-white/5 px-3 py-2 text-sm"><span className="text-white/45">{k}</span><span className="font-semibold text-white">{v}</span></div>
              ))}
            </div>
            <Button variant="ghost" size="sm" full className="mt-4">Ask Naija AI about {state.name} →</Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
