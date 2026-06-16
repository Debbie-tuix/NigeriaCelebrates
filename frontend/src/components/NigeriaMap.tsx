import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { STATES, ZONE_COLORS, type NaijaState } from "../data/states";

export default function NigeriaMap() {
  const [active, setActive] = useState<NaijaState | null>(null);
  const nav = useNavigate();
  const cell = 64;
  const gap = 8;
  const maxX = Math.max(...STATES.map((s) => s.x));
  const maxY = Math.max(...STATES.map((s) => s.y));
  const w = (maxX + 1) * (cell + gap);
  const h = (maxY + 1) * (cell + gap);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="relative overflow-hidden rounded-3xl glass p-4 sm:p-6">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-naija-green/15 blur-3xl" />
        <div className="no-scrollbar relative overflow-x-auto">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="mx-auto h-auto w-full min-w-[420px]"
            role="img"
            aria-label="Interactive map of Nigeria"
          >
            {STATES.map((s, i) => {
              const x = s.x * (cell + gap);
              const y = s.y * (cell + gap);
              const color = ZONE_COLORS[s.zone] || "#00a651";
              const isActive = active?.id === s.id;
              const intensity = 0.25 + (s.activity / 100) * 0.6;
              return (
                <motion.g
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.012 }}
                  onMouseEnter={() => setActive(s)}
                  onClick={() => nav(`/state/${s.id}`)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x}
                    y={y}
                    width={cell}
                    height={cell}
                    rx={12}
                    fill={color}
                    fillOpacity={isActive ? 0.95 : intensity}
                    stroke={isActive ? "#fff" : color}
                    strokeOpacity={isActive ? 1 : 0.4}
                    strokeWidth={isActive ? 2.5 : 1}
                    style={{ transition: "all .25s" }}
                  />
                  {s.activity > 80 && (
                    <circle cx={x + cell - 12} cy={y + 12} r={4} fill="#fff">
                      <animate attributeName="opacity" values="1;0.2;1" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <text
                    x={x + cell / 2}
                    y={y + cell / 2 + 4}
                    textAnchor="middle"
                    className="pointer-events-none select-none"
                    fontSize={11}
                    fontWeight={700}
                    fill={isActive ? "#04140c" : "#eafff1"}
                  >
                    {s.id}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {Object.entries(ZONE_COLORS).map(([zone, color]) => (
            <span key={zone} className="flex items-center gap-1.5 text-[11px] text-white/55">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
              {zone}
            </span>
          ))}
        </div>
      </div>

      {/* detail panel */}
      <motion.div
        key={active?.id || "none"}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-3xl glass p-6"
      >
        {active ? (
          <>
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-3 py-1 text-xs font-bold"
                style={{ background: `${ZONE_COLORS[active.zone]}22`, color: ZONE_COLORS[active.zone] }}
              >
                {active.zone}
              </span>
              <span className="text-xs text-white/40">Capital · {active.capital}</span>
            </div>
            <h3 className="mt-4 text-3xl font-extrabold text-white">{active.name}</h3>
            <p className="mt-2 text-sm text-white/60">{active.fact}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-2xl font-extrabold text-naija-lime">{active.talents.toLocaleString()}</div>
                <div className="text-[10px] uppercase tracking-wider text-white/40">Talents</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-2xl font-extrabold text-naija-gold">{active.activity}%</div>
                <div className="text-[10px] uppercase tracking-wider text-white/40">Activity</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-white/5 p-3">
              <div className="text-[10px] uppercase tracking-wider text-white/40">Local Champion</div>
              <div className="text-sm font-semibold text-white">🏆 {active.champion}</div>
            </div>
            <button
              onClick={() => nav(`/state/${active.id}`)}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-naija-green to-naija-deep py-3 text-sm font-bold text-white"
            >
              Explore {active.name} →
            </button>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center py-10 text-center">
            <div className="text-5xl">🗺️</div>
            <h3 className="mt-4 text-xl font-bold text-white">Hover a state</h3>
            <p className="mt-2 text-sm text-white/50">
              Nigeria is your navigation. Tap any state to enter its world — talents, champions, streams and culture.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
