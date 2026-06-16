import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/ui";
import { CREATORS, CATEGORIES } from "../data/content";
import { STATES } from "../data/states";

// Import Firestore real-time tools and configuration references
import { db } from "../config/firebase";
import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  setDoc,
} from "firebase/firestore";

interface LiveCreator {
  handle: string;
  name: string;
  emoji: string;
  category: string;
  state: string;
  votes: number;
}

export default function Votes() {
  const [liveCreators, setLiveCreators] = useState<LiveCreator[]>([]);
  const [tab, setTab] = useState<"creators" | "states">("creators");
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  // 1. Establish Real-Time Listener to Firestore
  useEffect(() => {
    const creatorsCollectionRef = collection(db, "creator_votes");

    const unsubscribe = onSnapshot(creatorsCollectionRef, (snapshot) => {
      if (snapshot.empty) {
        // Seed Database instantly with default data array values if it's completely empty
        CREATORS.forEach(async (c) => {
          await setDoc(doc(db, "creator_votes", c.handle), {
            handle: c.handle,
            name: c.name,
            emoji: c.emoji,
            category: c.category,
            state: c.state,
            votes: c.votes,
          });
        });
      } else {
        const data: LiveCreator[] = [];
        snapshot.forEach((doc) => {
          data.push(doc.data() as LiveCreator);
        });

        // Always sort the live updates descending by vote weight
        data.sort((a, b) => b.votes - a.votes);
        setLiveCreators(data);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Transactional Vote Execution (Safe and Ultra-Responsive)
  const handleVote = async (creatorHandle: string) => {
    if (voted[creatorHandle]) return; // Block multiple voting actions locally

    // Optimistically provide visual feedback instantly
    setVoted((p) => ({ ...p, [creatorHandle]: true }));

    const creatorDocRef = doc(db, "creator_votes", creatorHandle);

    try {
      await runTransaction(db, async (transaction) => {
        const creatorDoc = await transaction.get(creatorDocRef);
        if (!creatorDoc.exists()) {
          throw new Error("Creator does not exist in the database yet!");
        }

        const newVotes = (creatorDoc.data().votes || 0) + 1;
        transaction.update(creatorDocRef, { votes: newVotes });
      });
    } catch (error) {
      console.error("Voting action failed transaction criteria:", error);
      // Revert optimistic tracking state if database communication fails
      setVoted((p) => ({ ...p, [creatorHandle]: false }));
    }
  };

  // Compute live contextual metrics
  const maxVoteCount =
    liveCreators.length > 0
      ? Math.max(...liveCreators.map((c) => c.votes))
      : 100;

  // Track regional state aggregation by summing live votes by creator presence
  const computedStateRankings = [...STATES]
    .map((stateObj) => {
      const totalStateVotes = liveCreators
        .filter((c) => c.state === stateObj.name)
        .reduce((acc, curr) => acc + curr.votes, 0);

      return {
        ...stateObj,
        // Fallback cleanly onto template talent weights if zero interactive logs exist yet
        liveScore: totalStateVotes > 0 ? totalStateVotes : stateObj.talents,
      };
    })
    .sort((a, b) => b.liveScore - a.liveScore)
    .slice(0, 10);

  const maxStateScore = computedStateRankings[0]?.liveScore || 100;

  return (
    <div>
      <PageHero
        emoji="🗳️"
        kicker="Naija Votes"
        title={
          <>
            Your vote powers the <span className="text-gradient">nation</span>
          </>
        }
        subtitle="Live rankings update in real time. Back your favourite creators and watch your state climb the leaderboard."
      />

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-6 flex gap-2">
          {(["creators", "states"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition ${
                tab === t
                  ? "bg-gradient-to-r from-naija-green to-naija-deep text-white"
                  : "glass text-white/60"
              }`}
            >
              {t === "creators" ? "Top Creators" : "State Rankings"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center text-sm font-medium text-white/40 animate-pulse">
            Syncing live leaderboard directly to the cloud... ⚡
          </div>
        ) : tab === "creators" ? (
          <div className="space-y-3">
            {liveCreators.map((c, i) => {
              const cat = CATEGORIES.find((x) => x.slug === c.category);
              return (
                <Reveal key={c.handle} delay={i * 0.02}>
                  <div className="flex items-center gap-4 rounded-2xl glass p-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${i < 3 ? "bg-naija-gold text-naija-ink" : "bg-white/10 text-white/60"}`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green/30 to-transparent text-2xl">
                      {c.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-bold text-white">
                          {c.name}
                        </span>
                        <span
                          className="hidden text-xs sm:inline"
                          style={{ color: cat?.color }}
                        >
                          {cat?.name}
                        </span>
                      </div>
                      <div className="text-xs text-white/40">{c.state}</div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-naija-green to-naija-lime"
                          animate={{
                            width: `${(c.votes / maxVoteCount) * 100}%`,
                          }}
                          transition={{ type: "spring", stiffness: 60 }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-naija-lime">
                        {c.votes.toLocaleString()}
                      </div>
                      <button
                        onClick={() => handleVote(c.handle)}
                        className={`mt-1 rounded-full px-3 py-1 text-[11px] font-bold transition ${voted[c.handle] ? "bg-naija-gold text-naija-ink" : "bg-naija-green/20 text-naija-lime hover:bg-naija-green/30"}`}
                      >
                        {voted[c.handle] ? "✓ Voted" : "Vote"}
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {computedStateRankings.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.03}>
                <div className="flex items-center gap-3 rounded-2xl glass p-4">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold ${i < 3 ? "bg-naija-gold text-naija-ink" : "bg-white/10 text-white/60"}`}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-white">{s.name}</div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-naija-gold to-amber-400"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(s.liveScore / maxStateScore) * 100}%`,
                        }}
                        transition={{ type: "spring", stiffness: 60 }}
                      />
                    </div>
                  </div>
                  <div className="text-sm font-bold text-naija-gold">
                    {s.liveScore.toLocaleString()}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
