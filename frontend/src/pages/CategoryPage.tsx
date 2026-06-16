import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button, Reveal } from "../components/ui";
import { CATEGORIES, CREATORS } from "../data/content";

const REACTIONS = [
  { e: "❤️", label: "Love" },
  { e: "🔥", label: "Fire" },
  { e: "👏", label: "Respect" },
  { e: "🇳🇬", label: "Proud" },
];

function ReactionBar() {
  const [counts, setCounts] = useState(REACTIONS.map(() => Math.floor(Math.random() * 900) + 100));
  return (
    <div className="flex flex-wrap gap-2">
      {REACTIONS.map((r, i) => (
        <button
          key={r.label}
          onClick={() => setCounts((c) => c.map((v, j) => (j === i ? v + 1 : v)))}
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:scale-105 hover:bg-white/10 active:scale-95"
        >
          <span className="text-base">{r.e}</span>
          {counts[i].toLocaleString()}
        </button>
      ))}
    </div>
  );
}

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
  const creators = CREATORS.filter((c) => c.category === cat.slug);
  const pool = creators.length ? creators : CREATORS.slice(0, 4);
  const [comments, setComments] = useState([
    { name: "Ada N.", text: "This is pure talent! Proudly Naija 🇳🇬", time: "2m" },
    { name: "Tunde F.", text: "Omo this one sweet die! 🔥", time: "8m" },
  ]);
  const [text, setText] = useState("");

  return (
    <div>
      <section
        className="relative mx-auto max-w-7xl overflow-hidden px-5 pt-6"
      >
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12" style={{ background: `linear-gradient(135deg, ${cat.color}33, transparent)` }}>
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full blur-3xl" style={{ background: `${cat.color}55` }} />
          <Link to="/talent" className="text-sm text-white/50 hover:text-naija-lime">← Talent Zone</Link>
          <div className="mt-4 text-6xl">{cat.emoji}</div>
          <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">{cat.name}</h1>
          <p className="mt-2 max-w-lg text-white/65">{cat.desc}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="gold">⬆️ Upload your entry</Button>
            <Button variant="ghost">🔔 Follow category</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.6fr_1fr]">
        {/* trending content */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-white">🔥 Trending now</h2>
            <div className="flex gap-2 text-xs">
              {["Trending", "Newest", "Top"].map((f, i) => (
                <button key={f} className={`rounded-full px-3 py-1.5 font-semibold ${i === 0 ? "bg-naija-green/20 text-naija-lime" : "bg-white/5 text-white/50"}`}>{f}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {pool.concat(pool).slice(0, 6).map((c, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <motion.div whileHover={{ y: -4 }} className="overflow-hidden rounded-2xl glass">
                  <div className="relative flex h-44 items-center justify-center text-7xl" style={{ background: `linear-gradient(135deg, ${cat.color}33, transparent)` }}>
                    {c.emoji}
                    <button className="absolute inset-0 flex items-center justify-center opacity-0 transition hover:opacity-100">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-2xl text-naija-ink">▶</span>
                    </button>
                    <span className="absolute bottom-2 right-2 rounded-full bg-black/50 px-2 py-1 text-[10px] text-white">👁 {c.views}</span>
                  </div>
                  <div className="p-4">
                    <div className="font-bold text-white">{c.name}</div>
                    <div className="text-xs text-white/45">{c.handle} · {c.state}</div>
                    <div className="mt-3"><ReactionBar /></div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* comments */}
          <div className="mt-10 rounded-2xl glass p-5">
            <h3 className="mb-4 font-bold text-white">💬 Community ({comments.length})</h3>
            <div className="flex gap-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && text.trim()) {
                    setComments((c) => [{ name: "You", text, time: "now" }, ...c]);
                    setText("");
                  }
                }}
                placeholder="Add a comment..."
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-naija-green/50"
              />
              <button
                onClick={() => { if (text.trim()) { setComments((c) => [{ name: "You", text, time: "now" }, ...c]); setText(""); } }}
                className="rounded-full bg-gradient-to-r from-naija-green to-naija-deep px-5 text-sm font-bold text-white"
              >
                Post
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {comments.map((cm, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-naija-green/20 text-sm font-bold text-naija-lime">{cm.name[0]}</div>
                  <div className="flex-1 rounded-2xl rounded-tl-sm bg-white/5 p-3">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-white">{cm.name}</span>
                      <span className="text-white/35">{cm.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-white/80">{cm.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* leaderboard */}
        <div>
          <div className="sticky top-28 rounded-2xl glass p-5">
            <h3 className="mb-4 font-bold text-white">🏆 {cat.name} Leaderboard</h3>
            <div className="space-y-2">
              {pool.concat(CREATORS).slice(0, 8).map((c, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${i < 3 ? "bg-naija-gold text-naija-ink" : "bg-white/10 text-white/60"}`}>{i + 1}</span>
                  <span className="text-xl">{c.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-white">{c.name}</div>
                    <div className="text-[11px] text-white/40">{c.state}</div>
                  </div>
                  <span className="text-xs font-bold text-naija-lime">{(c.votes - i * 1500).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <Button to="/votes" variant="ghost" size="sm" full className="mt-4">Go to voting →</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
