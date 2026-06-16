import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button, Counter, Reveal, SectionTitle, Pill } from "../components/ui";
import NigeriaMap from "../components/NigeriaMap";
import PulseFeed from "../components/PulseFeed";
import { useApp } from "../context/AppContext";
import { CATEGORIES, CREATORS, STREAMS, ICONS, HALL_OF_FAME, FUTURE_IDEAS } from "../data/content";

const FLOATING = ["🎵", "⚽", "📷", "🎨", "👗", "💡", "🏀", "🎭"];

export default function Home() {
  const { greeting } = useApp();

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-5 pt-8">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-20 top-10 h-80 w-80 animate-blob rounded-full bg-naija-green/25 blur-3xl" />
          <div className="absolute right-0 top-40 h-96 w-96 animate-blob rounded-full bg-naija-gold/15 blur-3xl [animation-delay:4s]" />
        </div>

        {/* floating icons */}
        {FLOATING.map((ic, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute hidden text-3xl opacity-30 md:block"
            style={{ left: `${8 + i * 11}%`, top: `${15 + (i % 4) * 18}%` }}
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.4 }}
          >
            {ic}
          </motion.span>
        ))}

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-naija-green/30 bg-naija-green/10 px-4 py-1.5 text-xs font-semibold text-naija-lime">
                <span className="h-2 w-2 animate-pulse rounded-full bg-naija-lime" />
                {greeting} · LIVE NOW
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
                ONE NATION.
                <br />
                ONE VOICE.
                <br />
                <span className="text-gradient">ONE CELEBRATION.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-lg text-white/60">
                Enter a living digital nation where talent, culture, innovation, and
                competition unite all 36 states in one unforgettable celebration. 🇳🇬
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/talent" size="lg">🎭 Explore Nigeria</Button>
                <Button to="/auth" variant="gold" size="lg">⬆️ Upload Talent</Button>
                <Button to="/quiz" variant="ghost" size="lg">🧠 Join Quiz</Button>
                <Button to="/live" variant="outline" size="lg">🔴 Watch Live</Button>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
                {[
                  ["States", 36, ""],
                  ["Talents", 48210, "+"],
                  ["Votes", 1284900, "+"],
                ].map(([label, val, suffix]) => (
                  <div key={label as string}>
                    <div className="text-2xl font-extrabold text-white sm:text-3xl">
                      <Counter to={val as number} suffix={suffix as string} />
                    </div>
                    <div className="text-xs uppercase tracking-wider text-white/40">{label as string}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* live activity card */}
          <Reveal delay={0.25}>
            <div className="rounded-3xl glass p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> Nigeria Pulse
                </h3>
                <Pill color="#00a651">LIVE</Pill>
              </div>
              <PulseFeed compact />
              <Button to="/live" variant="ghost" size="sm" full className="mt-4">
                View all activity →
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE MAP */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <SectionTitle
            center
            kicker="Interactive Nigeria"
            title={<>The nation is your <span className="text-gradient">navigation</span></>}
            subtitle="Every state glows with its own activity. Hover, tap, and dive into local talents, champions and culture."
          />
        </Reveal>
        <div className="mt-12">
          <NigeriaMap />
        </div>
      </section>

      {/* TRENDING TALENTS */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle kicker="Talent Zone" title="Trending talents" />
            <Button to="/talent" variant="outline" size="sm">See all categories →</Button>
          </div>
        </Reveal>
        <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-4">
          {CREATORS.slice(0, 8).map((c, i) => (
            <Reveal key={c.handle} delay={i * 0.04}>
              <Link
                to="/talent"
                className="group block w-56 shrink-0 overflow-hidden rounded-2xl glass transition hover:-translate-y-1 hover:ring-1 hover:ring-naija-green/50"
              >
                <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-naija-green/30 to-naija-deep/10 text-6xl">
                  {c.emoji}
                  <span className="absolute right-2 top-2 rounded-full bg-black/40 px-2 py-1 text-[10px] font-semibold text-white">
                    ▶ {c.views}
                  </span>
                </div>
                <div className="p-4">
                  <div className="font-bold text-white">{c.name}</div>
                  <div className="text-xs text-white/45">{c.handle} · {c.state}</div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-naija-lime">🗳️ {c.votes.toLocaleString()}</span>
                    <span className="text-xs text-white/40 transition group-hover:text-naija-lime">View →</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CATEGORIES GRID */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <Reveal>
          <SectionTitle center kicker="Categories" title="Every talent has a stage" />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.03}>
              <Link
                to={`/talent/${c.slug}`}
                className="group relative block overflow-hidden rounded-2xl glass p-5 transition hover:-translate-y-1"
                style={{ boxShadow: `inset 0 0 0 1px ${c.color}22` }}
              >
                <div
                  className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 blur-xl transition group-hover:opacity-40"
                  style={{ background: c.color }}
                />
                <div className="text-3xl">{c.emoji}</div>
                <h3 className="mt-3 font-bold text-white">{c.name}</h3>
                <p className="mt-1 text-xs text-white/45">{c.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NAIJA LIVE + QUIZ split */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl glass p-6">
            <div className="flex items-center justify-between">
              <SectionTitle kicker="Naija Live" title="Streaming now" />
              <Pill color="#ef4444">● LIVE</Pill>
            </div>
            <div className="mt-6 space-y-3">
              {STREAMS.slice(0, 3).map((s) => (
                <Link key={s.title} to="/live" className="flex items-center gap-3 rounded-xl bg-white/5 p-3 transition hover:bg-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-naija-green/30 to-transparent text-2xl">{s.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-white">{s.title}</div>
                    <div className="text-xs text-white/45">{s.host} · {s.state}</div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-naija-lime">👁 {s.viewers.toLocaleString()}</span>
                </Link>
              ))}
            </div>
            <Button to="/live" variant="ghost" size="sm" full className="mt-5">Watch all streams →</Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-naija-green/30 to-naija-deep/10 p-6">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-naija-gold/20 blur-3xl" />
            <div>
              <Pill color="#f5c542">QUIZ ARENA</Pill>
              <h3 className="mt-4 text-3xl font-extrabold text-white">Test your Naija knowledge</h3>
              <p className="mt-2 max-w-sm text-white/65">
                Live game-show quizzes, brackets and leaderboards. Earn XP, climb levels, unlock badges.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="rounded-xl bg-black/20 px-4 py-3">
                <div className="text-2xl font-extrabold text-naija-gold"><Counter to={9420} /></div>
                <div className="text-[10px] uppercase tracking-wider text-white/50">Players online</div>
              </div>
              <Button to="/quiz" variant="gold">Enter Arena →</Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* GLOBAL ICONS */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <Reveal><SectionTitle center kicker="Global Icons" title="Nigerians shaping the world" /></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ICONS.slice(0, 3).map((ic, i) => (
            <Reveal key={ic.name} delay={i * 0.05}>
              <Link to="/icons" className="group flex items-center gap-4 rounded-2xl glass p-5 transition hover:-translate-y-1">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-naija-gold/30 to-transparent text-3xl">{ic.emoji}</div>
                <div>
                  <div className="font-bold text-white">{ic.name}</div>
                  <div className="text-xs text-naija-lime">{ic.field}</div>
                  <div className="mt-1 text-xs text-white/45">🗳️ {ic.votes.toLocaleString()} votes</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FUTURE NIGERIA */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-naija-green/20 bg-gradient-to-br from-naija-ink2 to-naija-ink p-8 sm:p-12">
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-naija-green/20 blur-3xl" />
            <SectionTitle
              kicker="Future Nigeria 2050"
              title={<>What should Nigeria <span className="text-gradient">become?</span></>}
              subtitle="Share your vision, vote on ideas, and help design the nation of tomorrow."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {FUTURE_IDEAS.slice(0, 4).map((f) => (
                <Link key={f.title} to="/future" className="flex items-center gap-3 rounded-xl bg-white/5 p-4 transition hover:bg-white/10">
                  <span className="text-sm font-bold text-naija-lime">🗳️ {(f.votes / 1000).toFixed(1)}k</span>
                  <span className="flex-1 text-sm text-white/80">{f.title}</span>
                </Link>
              ))}
            </div>
            <Button to="/future" size="lg" className="mt-8">Explore the wall →</Button>
          </div>
        </Reveal>
      </section>

      {/* HALL OF FAME */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <Reveal><SectionTitle center kicker="Hall of Fame" title="Permanent recognition" /></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {HALL_OF_FAME.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.04}>
              <Link to="/hall" className="group block overflow-hidden rounded-2xl glass p-5 text-center transition hover:-translate-y-1">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-naija-gold/30 to-transparent text-3xl">{h.emoji}</div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-naija-gold">{h.title}</div>
                <div className="mt-1 font-bold text-white">{h.name}</div>
                <div className="text-xs text-white/40">{h.state}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATE VS STATE + IMPACT + OPPORTUNITIES */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-3">
        <Reveal>
          <Link to="/state-vs" className="group flex flex-col rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-500/10 to-transparent p-6 transition hover:-translate-y-1">
            <span className="text-3xl">⚔️</span>
            <h3 className="mt-3 text-xl font-extrabold text-white">State vs State</h3>
            <p className="mt-2 flex-1 text-sm text-white/60">36 states compete in real time across 5 categories. Watch the rankings shift live.</p>
            <span className="mt-4 text-sm font-bold text-red-400 group-hover:text-red-300">Watch the battle →</span>
          </Link>
        </Reveal>
        <Reveal delay={0.05}>
          <Link to="/impact" className="group flex flex-col rounded-3xl border border-naija-cyan/20 bg-gradient-to-br from-naija-cyan/10 to-transparent p-6 transition hover:-translate-y-1">
            <span className="text-3xl">📊</span>
            <h3 className="mt-3 text-xl font-extrabold text-white">Impact Dashboard</h3>
            <p className="mt-2 flex-1 text-sm text-white/60">Real-time national metrics — users, votes, talents, streams, and zone breakdowns.</p>
            <span className="mt-4 text-sm font-bold text-naija-cyan group-hover:text-cyan-300">View live data →</span>
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/opportunities" className="group flex flex-col rounded-3xl border border-naija-gold/20 bg-gradient-to-br from-naija-gold/10 to-transparent p-6 transition hover:-translate-y-1">
            <span className="text-3xl">🌟</span>
            <h3 className="mt-3 text-xl font-extrabold text-white">Opportunity Hub</h3>
            <p className="mt-2 flex-1 text-sm text-white/60">₦50M+ in scholarships, grants, competitions, fellowships and internships.</p>
            <span className="mt-4 text-sm font-bold text-naija-gold group-hover:text-amber-300">Explore opportunities →</span>
          </Link>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-naija-green to-naija-deep p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute inset-0 opacity-20">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="absolute text-2xl" style={{ left: `${i * 8}%`, top: `${(i % 3) * 30}%` }}>🇳🇬</span>
              ))}
            </div>
            <h2 className="relative text-3xl font-black text-white sm:text-5xl">Be part of the celebration</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/80">
              Join millions of Nigerians showcasing talent, casting votes, and building the future together.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/auth" variant="gold" size="lg">Create your account</Button>
              <Button to="/arena" variant="ghost" size="lg">Get your Digital Passport</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
