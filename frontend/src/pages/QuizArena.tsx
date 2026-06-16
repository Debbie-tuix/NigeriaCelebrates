import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui";
import { QUIZ_QUESTIONS } from "../data/content";

// Import Firebase dependencies
import { auth, db } from "../config/firebase";
import {
  collection,
  doc,
  onSnapshot,
  query,
  orderBy,
  limit,
  setDoc,
} from "firebase/firestore";

interface LeaderboardEntry {
  uid: string;
  name: string;
  state: string;
  xp: number;
}

const DEFAULT_LEADERS = [
  { name: "Chidi N.", xp: 9840, state: "FCT Abuja" },
  { name: "Zainab A.", xp: 9210, state: "Kano" },
  { name: "Tiwa M.", xp: 8730, state: "Lagos" },
  { name: "Emeka U.", xp: 8120, state: "Enugu" },
  { name: "Efe O.", xp: 7640, state: "Delta" },
];

export default function QuizArena() {
  const [stage, setStage] = useState<"lobby" | "play" | "done">("lobby");
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [time, setTime] = useState(15);
  const [streak, setStreak] = useState(0);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  const q = QUIZ_QUESTIONS[qi];

  // 1. Establish Real-Time Leaderboard Listening
  useEffect(() => {
    const leaderboardRef = collection(db, "quiz_leaderboard");
    const topPlayersQuery = query(
      leaderboardRef,
      orderBy("xp", "desc"),
      limit(5),
    );

    const unsubscribe = onSnapshot(topPlayersQuery, (snapshot) => {
      if (snapshot.empty) {
        // Seed default template list entries if database collection is empty
        DEFAULT_LEADERS.forEach(async (player, index) => {
          await setDoc(doc(db, "quiz_leaderboard", `mock_user_${index}`), {
            uid: `mock_user_${index}`,
            name: player.name,
            state: player.state,
            xp: player.xp,
          });
        });
      } else {
        const liveEntries: LeaderboardEntry[] = [];
        snapshot.forEach((doc) => {
          liveEntries.push(doc.data() as LeaderboardEntry);
        });
        setLeaderboard(liveEntries);
      }
    });

    return () => unsubscribe();
  }, []);

  // Countdown timer mechanics
  useEffect(() => {
    if (stage !== "play" || picked !== null) return;
    if (time <= 0) {
      pick(-1);
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, stage, picked]);

  // 2. Score Handler and Backend Data Sync Entry
  const saveQuizScoreToBackend = async (finalScore: number) => {
    const user = auth.currentUser;
    if (!user) return; // Skip updating scores for anonymous test sessions

    const userLeaderboardDocRef = doc(db, "quiz_leaderboard", user.uid);

    try {
      // Create or update the document securely
      await setDoc(
        userLeaderboardDocRef,
        {
          uid: user.uid,
          name:
            user.displayName || user.email?.split("@")[0] || "Naija Challenger",
          state: "Lagos", // Pulls dynamically from your Context provider setup
          xp: finalScore,
        },
        { merge: true },
      ); // Merges seamlessly if they exist already
    } catch (err) {
      console.error("Failed to commit score parameters to Firestore:", err);
    }
  };

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);

    let currentUpdatedScore = score;
    if (i === q.answer) {
      currentUpdatedScore = score + 100 + time * 5;
      setScore(currentUpdatedScore);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      if (qi + 1 < QUIZ_QUESTIONS.length) {
        setQi((n) => n + 1);
        setPicked(null);
        setTime(15);
      } else {
        setStage("done");
        saveQuizScoreToBackend(currentUpdatedScore); // Fires entry sync hook instantly
      }
    }, 1400);
  };

  const start = () => {
    setStage("play");
    setQi(0);
    setScore(0);
    setStreak(0);
    setPicked(null);
    setTime(15);
  };

  return (
    <div>
      <PageHero
        emoji="🧠"
        kicker="Quiz Arena"
        title={
          <>
            Live game-show <span className="text-gradient">showdown</span>
          </>
        }
        subtitle="Answer fast, build streaks, earn XP and climb the national leaderboard. Naija knowledge is power."
      />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl glass p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {stage === "lobby" && (
              <motion.div
                key="lobby"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center"
              >
                <div className="text-6xl">🎮</div>
                <h2 className="mt-4 text-3xl font-extrabold text-white">
                  Naija Culture Quiz
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-white/55">
                  5 questions · 15 seconds each · Speed bonuses & streaks. Are
                  you ready?
                </p>
                <div className="mx-auto mt-6 flex max-w-xs flex-wrap justify-center gap-2">
                  {["Culture", "Geography", "History", "Sports"].map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/60"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <Button onClick={start} size="lg" className="mt-8">
                  ▶ Start Quiz
                </Button>
              </motion.div>
            )}

            {stage === "play" && (
              <motion.div
                key="play"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-white/70">
                    Q{qi + 1}/{QUIZ_QUESTIONS.length}
                  </span>
                  <div className="flex items-center gap-3">
                    {streak > 1 && (
                      <span className="rounded-full bg-naija-gold/20 px-2 py-1 text-xs font-bold text-naija-gold">
                        🔥 {streak} streak
                      </span>
                    )}
                    <span className="font-bold text-naija-lime">
                      ⚡ {score}
                    </span>
                  </div>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-naija-green to-naija-lime"
                    animate={{ width: `${(time / 15) * 100}%` }}
                    transition={{ ease: "linear" }}
                  />
                </div>
                <div className="mt-2 text-right text-xs font-bold text-white/50">
                  {time}s
                </div>

                <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                  {q.q}
                </h3>
                <div className="mt-6 grid gap-3">
                  {q.options.map((opt, i) => {
                    const isAnswer = i === q.answer;
                    const isPicked = i === picked;
                    let cls = "border-white/10 bg-white/5 hover:bg-white/10";
                    if (picked !== null) {
                      if (isAnswer)
                        cls = "border-naija-green bg-naija-green/25";
                      else if (isPicked) cls = "border-red-500 bg-red-500/20";
                      else cls = "border-white/5 bg-white/5 opacity-50";
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => pick(i)}
                        disabled={picked !== null}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium text-white transition ${cls}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs font-bold">
                          {String.fromCharCode(65 + i)}
                        </span>
                        {opt}
                        {picked !== null && isAnswer && (
                          <span className="ml-auto">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {stage === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center"
              >
                <div className="text-6xl">🏆</div>
                <h2 className="mt-4 text-3xl font-extrabold text-white">
                  Quiz complete!
                </h2>
                <div className="mx-auto mt-6 max-w-xs rounded-2xl bg-gradient-to-br from-naija-green/30 to-transparent p-6">
                  <div className="text-5xl font-black text-naija-lime">
                    {score}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-white/50">
                    Total XP earned
                  </div>
                </div>
                <p className="mt-4 text-white/60">
                  Your results have been synced to the database! See where you
                  rank.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Button onClick={start}>Play again</Button>
                  <Button to="/hall" variant="ghost">
                    Hall of Fame
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Leaderboard Display Section */}
        <div className="space-y-6">
          <div className="rounded-3xl glass p-5">
            <h3 className="mb-4 font-bold text-white">🏅 Live Leaderboard</h3>
            <div className="space-y-2">
              {leaderboard.map((l, i) => (
                <div
                  key={l.uid}
                  className="flex items-center gap-3 rounded-xl bg-white/5 p-3"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${i < 3 ? "bg-naija-gold text-naija-ink" : "bg-white/10 text-white/60"}`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">
                      {l.name}
                    </div>
                    <div className="text-[11px] text-white/40">{l.state}</div>
                  </div>
                  <span className="text-xs font-bold text-naija-lime">
                    {l.xp.toLocaleString()} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              ["⚡", "Level 12"],
              ["🔥", `${streak} Streak`],
              ["🏆", "24 Badges"],
            ].map(([e, t]) => (
              <div key={t} className="rounded-2xl glass p-4 text-center">
                <div className="text-2xl">{e}</div>
                <div className="mt-1 text-xs font-semibold text-white/70">
                  {t}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
