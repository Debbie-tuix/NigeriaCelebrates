import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/ui";
import { CATEGORIES, CREATORS } from "../data/content";

export default function TalentZone() {
  const [q, setQ] = useState("");
  const filtered = CATEGORIES.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHero
        emoji="🎭"
        kicker="Naija Talent Zone"
        title={<>Where every Nigerian talent <span className="text-gradient">shines</span></>}
        subtitle="From Afrobeats to freestyle football, comedy to code — discover, react, and vote for the nation's brightest creators."
      >
        <div className="flex max-w-md items-center gap-2 rounded-full glass px-4 py-2">
          <span className="text-white/40">🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search categories..."
            className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none"
          />
        </div>
      </PageHero>

      {/* categories */}
      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.03}>
              <Link
                to={`/talent/${c.slug}`}
                className="group relative block overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1.5"
              >
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition group-hover:opacity-50"
                  style={{ background: c.color }}
                />
                <div className="text-4xl transition group-hover:scale-110">{c.emoji}</div>
                <h3 className="mt-4 text-lg font-bold text-white">{c.name}</h3>
                <p className="mt-1 text-xs text-white/45">{c.desc}</p>
                <div className="mt-4 text-xs font-semibold text-naija-lime opacity-0 transition group-hover:opacity-100">
                  Enter category →
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* featured creators */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <h2 className="mb-6 text-2xl font-extrabold text-white">🔥 Featured creators</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CREATORS.map((c, i) => {
            const cat = CATEGORIES.find((x) => x.slug === c.category);
            return (
              <Reveal key={c.handle} delay={i * 0.03}>
                <Link to={`/talent/${c.category}`} className="group flex items-center gap-4 rounded-2xl glass p-4 transition hover:-translate-y-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green/30 to-transparent text-2xl">{c.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold text-white">{c.name}</div>
                    <div className="text-xs text-white/45">{c.handle} · {c.state}</div>
                    <div className="mt-1 text-xs" style={{ color: cat?.color }}>{cat?.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-naija-lime">{c.votes.toLocaleString()}</div>
                    <div className="text-[10px] text-white/35">votes</div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
