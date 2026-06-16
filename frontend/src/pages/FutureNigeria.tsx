import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Reveal, Button } from "../components/ui";
import { FUTURE_IDEAS } from "../data/content";

const TAGS = ["All", "Energy", "Education", "Infrastructure", "Creative", "Agriculture", "Health"];

export default function FutureNigeria() {
  const [ideas, setIdeas] = useState(FUTURE_IDEAS);
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const [tag, setTag] = useState("All");
  const [draft, setDraft] = useState("");

  const vote = (title: string) => {
    if (voted[title]) return;
    setIdeas((arr) => arr.map((i) => (i.title === title ? { ...i, votes: i.votes + 1 } : i)).sort((a, b) => b.votes - a.votes));
    setVoted((p) => ({ ...p, [title]: true }));
  };

  const submit = () => {
    if (!draft.trim()) return;
    setIdeas((arr) => [{ title: draft, author: "You, Nigeria", votes: 1, tag: tag === "All" ? "Creative" : tag }, ...arr]);
    setDraft("");
  };

  const shown = tag === "All" ? ideas : ideas.filter((i) => i.tag === tag);

  return (
    <div>
      <PageHero
        emoji="🚀"
        kicker="Future Nigeria Wall"
        title={<>What should Nigeria look like in <span className="text-gradient">2050?</span></>}
        subtitle="Dream big. Share your vision for the nation, vote on bold ideas, and shape tomorrow together."
      />

      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* submit */}
        <Reveal>
          <div className="rounded-3xl border border-naija-green/20 bg-gradient-to-br from-naija-ink2 to-naija-ink p-6">
            <h3 className="font-bold text-white">✨ Add your vision</h3>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="In 2050, Nigeria should..."
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-naija-green/50"
              />
              <Button onClick={submit}>Share idea</Button>
            </div>
          </div>
        </Reveal>

        {/* tags */}
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
          {TAGS.map((t) => (
            <button key={t} onClick={() => setTag(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${tag === t ? "bg-gradient-to-r from-naija-green to-naija-deep text-white" : "glass text-white/60"}`}>{t}</button>
          ))}
        </div>

        {/* ideas grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((idea, i) => (
            <Reveal key={idea.title} delay={i * 0.03}>
              <motion.div layout className="flex h-full flex-col rounded-2xl glass p-5">
                <span className="w-fit rounded-full bg-naija-green/15 px-3 py-1 text-[11px] font-bold text-naija-lime">{idea.tag}</span>
                <p className="mt-3 flex-1 text-lg font-semibold text-white">{idea.title}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-white/40">— {idea.author}</span>
                  <button
                    onClick={() => vote(idea.title)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${voted[idea.title] ? "bg-naija-gold text-naija-ink" : "bg-white/5 text-naija-lime hover:bg-white/10"}`}
                  >
                    ⬆️ {idea.votes.toLocaleString()}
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
