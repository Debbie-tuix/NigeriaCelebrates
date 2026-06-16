import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Button, Counter } from "../components/ui";

// Connect native Firebase instances
import { auth, db } from "../config/firebase";
import { doc, onSnapshot, setDoc, getDoc } from "firebase/firestore";

const TABS = [
  "Passport",
  "Uploads",
  "Votes",
  "Quiz",
  "Achievements",
  "Notifications",
];
const BADGES = ["🇳🇬", "🎤", "🧠", "🔥", "⚽", "🏆", "💡", "🎨"];

interface UserProfile {
  name: string;
  state: string;
  level: number;
  xp: number;
  votesCast: number;
  badgesCount: number;
  nationalRank: string;
}

export default function MyArena() {
  const [tab, setTab] = useState("Passport");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Core Authentication Reference
  const currentUser = auth.currentUser;

  // Real-time hook listening to specific user document allocations
  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    const userDocRef = doc(db, "users", currentUser.uid);

    const unsubscribe = onSnapshot(userDocRef, async (snapshot) => {
      if (!snapshot.exists()) {
        // Automatically initialize a clean state if user has just signed up
        const fallbackName =
          currentUser.displayName ||
          currentUser.email?.split("@")[0] ||
          "Naija Star";

        const initialProfile: UserProfile = {
          name: fallbackName,
          state: "Lagos", // Default registration anchor
          level: 1,
          xp: 0,
          votesCast: 0,
          badgesCount: 1, // First signup milestone badge awarded automatically
          nationalRank: "---",
        };

        await setDoc(userDocRef, initialProfile);
        setProfile(initialProfile);
      } else {
        // Load custom active data parameters right off the cloud record
        setProfile(snapshot.data() as UserProfile);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Clean, protective definitions ensuring rendering never crashes on null entities
  const activeName =
    profile?.name ||
    currentUser?.displayName ||
    currentUser?.email?.split("@")[0] ||
    "Guest Voyager";
  const activeState = profile?.state || "Lagos";
  const currentXP = profile?.xp || 0;
  const currentLevel = profile?.level || 1;
  const currentVotes = profile?.votesCast || 0;
  const currentBadges = profile?.badgesCount || 1;
  const currentRank = profile?.nationalRank || "#---";

  // Dynamic calculations for gamified bar scaling
  const xpNeededForNextLevel = currentLevel * 1000;
  const xpProgressPercent = Math.min(
    (currentXP / xpNeededForNextLevel) * 100,
    100,
  );

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-naija-ink text-sm text-white/40 animate-pulse">
        Retrieving your digital passport profile... ⚡
      </div>
    );
  }

  return (
    <div>
      <PageHero
        emoji="👤"
        kicker="My Arena Dashboard"
        title={
          <>
            Welcome back,{" "}
            <span className="text-gradient">{activeName.split(" ")[0]}</span>
          </>
        }
        subtitle="Your personal command centre — passport, uploads, live votes, achievements and milestones."
      >
        {!currentUser && (
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-400">
            ⚠️ Please log in or register via the authentication module to
            establish your interactive database session!
          </div>
        )}
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* Dynamic Interactive Dashboard Statistics Counter Row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Level", currentLevel, "⚡"],
            ["Total XP", currentXP, "🌟"],
            ["Votes Cast", currentVotes, "🗳️"],
            ["Badges Earned", currentBadges, "🏅"],
          ].map(([label, value, emoji]) => (
            <div key={label as string} className="rounded-2xl glass p-4">
              <div className="text-2xl">{emoji}</div>
              <div className="mt-2 text-2xl font-extrabold text-naija-lime">
                <Counter to={value as number} />
              </div>
              <div className="text-xs uppercase tracking-wider text-white/40">
                {label as string}
              </div>
            </div>
          ))}
        </div>

        {/* Tab Interface Segments */}
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                tab === t
                  ? "bg-gradient-to-r from-naija-green to-naija-deep text-white"
                  : "glass text-white/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "Passport" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-6 lg:grid-cols-[1.2fr_1fr]"
            >
              {/* Personalized Digital Passport Card */}
              <div className="relative overflow-hidden rounded-3xl border border-naija-green/30 bg-gradient-to-br from-naija-deep/40 via-naija-ink2 to-naija-ink p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-naija-green/30 blur-3xl" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-naija-lime">
                    Digital Passport Document
                  </span>
                  <span className="text-2xl">🇳🇬</span>
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-naija-green to-naija-deep text-3xl font-black text-white">
                    {activeName[0]?.toUpperCase()}
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-white">
                      {activeName}
                    </div>
                    <div className="text-sm text-white/50">
                      📍 {activeState} State Representative
                    </div>
                    <div className="mt-1 inline-block rounded-full bg-naija-gold/20 px-2 py-0.5 text-xs font-bold text-naija-gold">
                      Level {currentLevel} · Arena Challenger
                    </div>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-lg font-extrabold text-naija-lime">
                      {currentXP.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-white/40">XP</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-lg font-extrabold text-naija-lime">
                      {currentRank}
                    </div>
                    <div className="text-[10px] text-white/40">
                      National Rank
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-lg font-extrabold text-naija-lime">
                      {currentBadges}
                    </div>
                    <div className="text-[10px] text-white/40">Badges</div>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-xs text-white/50">
                    <span>Level {currentLevel}</span>
                    <span>
                      Level {currentLevel + 1} ·{" "}
                      {xpNeededForNextLevel - currentXP} XP away
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-naija-green to-naija-lime transition-all duration-500"
                      style={{ width: `${xpProgressPercent}%` }}
                    />
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {BADGES.slice(0, currentBadges).map((badgeEmoji, index) => (
                    <div
                      key={index}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-lg"
                    >
                      {badgeEmoji}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Static Framework History Feed */}
              <div className="rounded-3xl glass p-6">
                <h3 className="font-bold text-white">
                  📜 Activity Log History
                </h3>
                <div className="mt-4 space-y-3">
                  {currentXP === 0 ? (
                    <div className="py-6 text-center text-sm text-white/30 italic">
                      No game history available yet. Jump into the Quiz Arena or
                      vote to write data! 🎮
                    </div>
                  ) : (
                    [
                      [
                        "🧠",
                        `Earned experience validation on the leaderboard platform`,
                        "Quiz",
                      ],
                      [
                        "🗳️",
                        `Interacted successfully with online real-time vote registers`,
                        "Votes",
                      ],
                    ].map(([emoji, descriptiveText, tabBadge], i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 rounded-xl bg-white/5 p-3"
                      >
                        <span className="text-xl">{emoji}</span>
                        <span className="flex-1 text-sm text-white/80">
                          {descriptiveText}
                        </span>
                        <span className="rounded-full bg-naija-green/15 px-2 py-0.5 text-[10px] font-bold text-naija-lime">
                          {tabBadge}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {tab === "Uploads" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                to="/talent"
                className="flex min-h-[200px] items-center justify-center rounded-2xl border-2 border-dashed border-white/15 text-white/50 transition hover:border-naija-green/50 hover:text-naija-lime"
              >
                + Upload your talent entry profile
              </Link>
            </div>
          )}

          {tab === "Votes" && (
            <div className="rounded-2xl glass p-6">
              <p className="text-white/70">
                You have tracked{" "}
                <span className="font-bold text-naija-lime">
                  {currentVotes} votes
                </span>{" "}
                via your active profile index.
              </p>
              <Button to="/votes" className="mt-4">
                Open National Ballot Box →
              </Button>
            </div>
          )}

          {tab === "Quiz" && (
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Your XP Weight", currentXP],
                ["Profile Level Index", currentLevel],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl glass p-6 text-center">
                  <div className="text-3xl font-black text-naija-lime">
                    {value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-white/40">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "Achievements" && (
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {BADGES.slice(0, currentBadges).map((emoji, idx) => (
                <div key={idx} className="rounded-2xl glass p-4 text-center">
                  <div className="text-3xl">{emoji}</div>
                  <div className="mt-2 text-[11px] font-semibold text-white/70">
                    Unlocked Status
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "Notifications" && (
            <div className="py-6 text-center text-sm text-white/30 italic">
              Your inbox is perfectly clean! Clear alerts appear here when
              received. ✨
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
