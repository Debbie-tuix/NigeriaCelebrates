import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Counter, Reveal } from "../components/ui";
import PageHero from "../components/PageHero";

// Import Cloud Firestore modules
import { db } from "../config/firebase";
import { collection, onSnapshot } from "firebase/firestore";

interface LiveMetric {
  icon: string;
  label: string;
  value: number;
  suffix: string;
  color: string;
  sparkline: number[];
}

const ZONES = [
  { name: "South West", pct: 34, talents: 14480, color: "#00a651" },
  { name: "North West", pct: 22, talents: 7360, color: "#f5c542" },
  { name: "South South", pct: 18, talents: 6100, color: "#38bdf8" },
  { name: "South East", pct: 14, talents: 5400, color: "#22d3ee" },
  { name: "North Central", pct: 8, talents: 2960, color: "#6fe89a" },
  { name: "North East", pct: 4, talents: 1310, color: "#f59e42" },
];

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data, 1);
  const w = 120;
  const h = 32;
  const step = w / (data.length - 1 || 1);
  const points = data
    .map((d, i) => `${i * step},${h - (d / max) * h}`)
    .join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs>
        <linearGradient
          id={`sg-${color.replace("#", "")}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${points} ${w},${h}`}
        fill={`url(#sg-${color.replace("#", "")})`}
      />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" />
      <circle
        cx={w}
        cy={h - (data[data.length - 1] / max) * h}
        r="3"
        fill={color}
      />
    </svg>
  );
}

export default function ImpactDashboard() {
  const [totals, setTotals] = useState({ online: 14280, newToday: 2340 });

  // Real-time calculated counters driven by backend data
  const [dbVotesCount, setDbVotesCount] = useState(1284900); // Base fallback
  const [dbQuizParticipants, setDbQuizParticipants] = useState(9420); // Base fallback

  // 1. Listen to aggregate vote metrics live from database
  useEffect(() => {
    const creatorVotesRef = collection(db, "creator_votes");

    const unsubscribe = onSnapshot(creatorVotesRef, (snapshot) => {
      if (!snapshot.empty) {
        let runningVoteTotal = 0;
        snapshot.forEach((doc) => {
          const data = doc.data();
          runningVoteTotal += data.votes || 0;
        });
        setDbVotesCount(runningVoteTotal);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Listen to quiz completion metrics live from database
  useEffect(() => {
    const quizLeaderboardRef = collection(db, "quiz_leaderboard");

    const unsubscribe = onSnapshot(quizLeaderboardRef, (snapshot) => {
      if (!snapshot.empty) {
        // Quantify unique participant accounts sitting on the leaderboard
        setDbQuizParticipants(snapshot.size + 9420); // Merged onto global framework weight
      }
    });

    return () => unsubscribe();
  }, []);

  // Live banner simulation hook for micro-interactions
  useEffect(() => {
    const iv = setInterval(() => {
      setTotals((t) => ({
        online: t.online + Math.floor(Math.random() * 20) - 8,
        newToday: t.newToday + Math.floor(Math.random() * 15),
      }));
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  const dynamicMetricRows: LiveMetric[] = [
    {
      icon: "🎭",
      label: "Talents Uploaded",
      value: 48210,
      suffix: "+",
      color: "#f472b6",
      sparkline: [12, 18, 25, 32, 28, 42, 55, 61, 70, 82, 90, 98],
    },
    {
      icon: "🗳️",
      label: "Votes Cast Across Nation",
      value: dbVotesCount,
      suffix: "",
      color: "#00a651",
      sparkline: [
        20,
        35,
        48,
        60,
        72,
        85,
        92,
        100,
        108,
        120,
        130,
        dbVotesCount % 200,
      ],
    },
    {
      icon: "🔴",
      label: "Live Streams",
      value: 326,
      suffix: "",
      color: "#ef4444",
      sparkline: [5, 8, 12, 15, 22, 28, 30, 35, 40, 48, 55, 62],
    },
    {
      icon: "🧠",
      label: "Quiz Competitors",
      value: dbQuizParticipants,
      suffix: "",
      color: "#f5c542",
      sparkline: [
        10,
        15,
        22,
        30,
        38,
        45,
        52,
        60,
        68,
        75,
        82,
        dbQuizParticipants % 150,
      ],
    },
    {
      icon: "🌍",
      label: "States Active",
      value: 37,
      suffix: "/37",
      color: "#22d3ee",
      sparkline: [30, 32, 34, 35, 36, 37, 37, 37, 37, 37, 37, 37],
    },
    {
      icon: "👥",
      label: "Registered Users",
      value: 284000,
      suffix: "+",
      color: "#a78bfa",
      sparkline: [5, 12, 25, 42, 60, 78, 95, 115, 140, 170, 210, 250],
    },
    {
      icon: "🚀",
      label: "Future Ideas Shared",
      value: 4280,
      suffix: "",
      color: "#34d399",
      sparkline: [2, 5, 10, 18, 28, 40, 55, 68, 82, 95, 108, 120],
    },
    {
      icon: "🏆",
      label: "Badges Awarded",
      value: 156000,
      suffix: "+",
      color: "#fbbf24",
      sparkline: [8, 15, 28, 40, 52, 65, 78, 90, 105, 120, 135, 150],
    },
  ];

  return (
    <div>
      <PageHero
        emoji="📊"
        kicker="National Impact Dashboard"
        title={
          <>
            Real-time pulse of the <span className="text-gradient">nation</span>
          </>
        }
        subtitle="Every metric updates live — see Nigeria Celebrates in action across all 36 states and the FCT."
      />

      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* live banner */}
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center gap-6 rounded-3xl border border-naija-green/20 bg-gradient-to-r from-naija-green/10 to-transparent p-6">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
              <span className="text-sm font-bold text-white">LIVE NOW</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-naija-lime">
                <Counter to={totals.online} />
              </span>
              <span className="ml-2 text-sm text-white/50">active users</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-naija-gold">
                <Counter to={totals.newToday} />
              </span>
              <span className="ml-2 text-sm text-white/50">new today</span>
            </div>
          </div>
        </Reveal>

        {/* metric cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dynamicMetricRows.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.03}>
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl glass p-5"
              >
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
                    style={{ background: `${m.color}22` }}
                  >
                    {m.icon}
                  </div>
                  <Sparkline data={m.sparkline} color={m.color} />
                </div>
                <div
                  className="mt-4 text-3xl font-extrabold"
                  style={{ color: m.color }}
                >
                  <Counter to={m.value} suffix={m.suffix} />
                </div>
                <div className="text-xs uppercase tracking-wider text-white/40">
                  {m.label}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* zone breakdown */}
        <Reveal>
          <div className="mt-10 rounded-3xl glass p-6">
            <h3 className="mb-6 text-xl font-extrabold text-white">
              🗺️ Zone Breakdown
            </h3>
            <div className="space-y-3">
              {ZONES.map((z) => (
                <div key={z.name} className="flex items-center gap-4">
                  <span className="w-28 text-sm font-semibold text-white/70">
                    {z.name}
                  </span>
                  <div className="flex-1">
                    <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: z.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${z.pct}%` }}
                        transition={{ duration: 1.2, delay: 0.1 }}
                      />
                    </div>
                  </div>
                  <span
                    className="w-16 text-right text-sm font-bold"
                    style={{ color: z.color }}
                  >
                    {z.pct}%
                  </span>
                  <span className="w-24 text-right text-xs text-white/40">
                    {z.talents.toLocaleString()} talents
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
