import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Reveal, Pill } from "../components/ui";

const TABS = ["All", "Scholarships", "Grants", "Competitions", "Fellowships", "Internships"] as const;

interface Opportunity {
  title: string;
  org: string;
  category: (typeof TABS)[number];
  deadline: string;
  value: string;
  location: string;
  emoji: string;
  tag: string;
  desc: string;
  spots: number;
}

const OPPORTUNITIES: Opportunity[] = [
  { title: "Nigeria Tech Innovators Scholarship", org: "MTN Foundation", category: "Scholarships", deadline: "Aug 30, 2026", value: "₦2,500,000", location: "Nationwide", emoji: "🎓", tag: "Tech", desc: "Full tuition support for Nigerian students pursuing STEM degrees.", spots: 50 },
  { title: "Creative Arts Grant", org: "Dangote Foundation", category: "Grants", deadline: "Sep 15, 2026", value: "₦5,000,000", location: "Lagos", emoji: "🎨", tag: "Creative", desc: "Seed funding for emerging artists, filmmakers and musicians.", spots: 20 },
  { title: "Naija Code Challenge 2026", org: "Paystack", category: "Competitions", deadline: "Jul 20, 2026", value: "₦10,000,000", location: "Nationwide", emoji: "💻", tag: "Tech", desc: "Build the next fintech innovation and compete for the grand prize.", spots: 100 },
  { title: "Leadership Fellowship Program", org: "Tony Elumelu Foundation", category: "Fellowships", deadline: "Oct 1, 2026", value: "$5,000", location: "Pan-African", emoji: "🌍", tag: "Leadership", desc: "12-month mentorship for young Nigerian entrepreneurs.", spots: 200 },
  { title: "Summer Tech Internship", org: "Flutterwave", category: "Internships", deadline: "Aug 1, 2026", value: "₦200,000/mo", location: "Lagos / Remote", emoji: "💼", tag: "Tech", desc: "Hands-on software engineering experience at a unicorn startup.", spots: 15 },
  { title: "Afrobeats Global Competition", org: "Universal Music", category: "Competitions", deadline: "Sep 30, 2026", value: "₦15,000,000", location: "Global", emoji: "🎵", tag: "Music", desc: "Showcase your Afrobeats talent to the world.", spots: 50 },
  { title: "Women in Tech Scholarship", org: "Google", category: "Scholarships", deadline: "Nov 15, 2026", value: "$10,000", location: "Nationwide", emoji: "👩🏾‍💻", tag: "Tech", desc: "Supporting female students in computer science and engineering.", spots: 100 },
  { title: "Community Development Grant", org: "GTBank", category: "Grants", deadline: "Oct 30, 2026", value: "₦3,000,000", location: "36 States", emoji: "🤝", tag: "Social", desc: "Funding grassroots projects that impact local communities.", spots: 36 },
  { title: "Creative Writing Fellowship", org: "Chimamanda Foundation", category: "Fellowships", deadline: "Dec 1, 2026", value: "₦1,500,000", location: "Abuja", emoji: "✍️", tag: "Literature", desc: "Residential fellowship for emerging Nigerian writers.", spots: 10 },
  { title: "Design Internship at Naija Studios", org: "Nigeria Celebrates", category: "Internships", deadline: "Jul 31, 2026", value: "₦150,000/mo", location: "Remote", emoji: "✏️", tag: "Design", desc: "Join the team building Nigeria's digital future.", spots: 5 },
];

export default function OpportunityHub() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const filtered = tab === "All" ? OPPORTUNITIES : OPPORTUNITIES.filter((o) => o.category === tab);

  return (
    <div>
      <PageHero
        emoji="🌟"
        kicker="Opportunity Hub"
        title={<>Unlock your <span className="text-gradient">future</span></>}
        subtitle="Scholarships, grants, competitions, fellowships and internships — all curated for Nigerian talent."
      >
        <div className="flex max-w-3xl flex-wrap gap-3 rounded-2xl border border-naija-gold/20 bg-naija-gold/10 p-4 text-sm text-white/80">
          <span className="text-lg">💡</span>
          <p>Over <strong className="text-naija-gold">₦50M+</strong> in opportunities listed. Apply through Nigeria Celebrates — your Digital Passport counts as verification!</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* tabs */}
        <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                tab === t
                  ? "bg-gradient-to-r from-naija-green to-naija-deep text-white"
                  : "glass text-white/60 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* opportunity cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.04}>
              <motion.div whileHover={{ y: -4 }} className="flex h-full flex-col rounded-3xl glass p-6 transition-shadow hover:shadow-lg hover:shadow-naija-green/10">
                <div className="flex items-start justify-between">
                  <div className="text-3xl">{o.emoji}</div>
                  <Pill>{o.tag}</Pill>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{o.title}</h3>
                <p className="mt-1 text-xs text-white/45">{o.org} · {o.location}</p>
                <p className="mt-2 flex-1 text-sm text-white/60">{o.desc}</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-white/5 p-2">
                    <div className="text-[10px] uppercase tracking-wider text-white/35">Value</div>
                    <div className="font-bold text-naija-lime">{o.value}</div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-2">
                    <div className="text-[10px] uppercase tracking-wider text-white/35">Deadline</div>
                    <div className="font-bold text-white">{o.deadline}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-white/40">{o.spots} spots available</span>
                  <button
                    onClick={() => setApplied((p) => ({ ...p, [o.title]: true }))}
                    className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                      applied[o.title]
                        ? "bg-naija-gold text-naija-ink"
                        : "bg-gradient-to-r from-naija-green to-naija-deep text-white hover:scale-105"
                    }`}
                  >
                    {applied[o.title] ? "✓ Applied" : "Apply now"}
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
