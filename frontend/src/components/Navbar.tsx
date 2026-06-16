import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useApp, LANGUAGES } from "../context/AppContext";
import { cn } from "../utils/cn";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/talent", label: "Talent Zone" },
  { to: "/quiz", label: "Quiz Arena" },
  { to: "/live", label: "Naija Live" },
  { to: "/votes", label: "Votes" },
  { to: "/state-vs", label: "State Battle" },
  { to: "/impact", label: "Impact" },
  { to: "/opportunities", label: "Opportunities" },
  { to: "/hall", label: "Hall of Fame" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, user, notifications } = useApp();
  const loc = useLocation();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto mt-3 flex max-w-7xl items-center justify-between gap-3 rounded-2xl glass px-4 py-2.5 sm:px-5">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green to-naija-deep shadow-lg shadow-naija-green/40">
            <span className="text-lg">🇳🇬</span>
          </div>
          <div className="leading-none">
            <div className="text-sm font-extrabold tracking-tight text-white">
              NIGERIA<span className="text-naija-lime"> CELEBRATES</span>
            </div>
            <div className="hidden text-[9px] uppercase tracking-[0.25em] text-white/40 sm:block">
              One Nation · One Voice
            </div>
          </div>
        </Link>

        {/* desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn(
                  "relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                  isActive ? "text-white" : "text-white/55 hover:text-white"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {n.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-naija-green/20 ring-1 ring-naija-green/40"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 hover:bg-white/10"
            >
              🌐 {lang}
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl glass p-1.5"
                >
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition",
                        lang === l.code ? "bg-naija-green/20 text-naija-lime" : "text-white/70 hover:bg-white/5"
                      )}
                    >
                      <span>{l.label}</span>
                      <span className="text-xs text-white/40">{l.code}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* notifications */}
          <Link
            to="/arena"
            className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 sm:flex"
          >
            🔔
            {notifications > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-naija-gold text-[9px] font-bold text-naija-ink">
                {notifications}
              </span>
            )}
          </Link>

          {/* auth / profile */}
          {user ? (
            <Link
              to="/arena"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-naija-green to-naija-deep px-3 py-2 text-xs font-bold text-white"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                {user.name[0]}
              </span>
              <span className="hidden sm:block">My Arena</span>
            </Link>
          ) : (
            <Link
              to="/auth"
              className="rounded-full bg-gradient-to-r from-naija-green to-naija-deep px-4 py-2 text-xs font-bold text-white shadow-lg shadow-naija-green/30"
            >
              Sign In
            </Link>
          )}

          {/* Naija AI quick ask - desktop only */}
          <button
            onClick={() => {
              document.dispatchEvent(new CustomEvent("naija-ai-open"));
            }}
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-naija-green/30 to-naija-gold/20 text-white/80 transition hover:scale-105 lg:flex"
            title="Ask Naija AI"
          >
            🤖
          </button>

          {/* mobile menu toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            aria-label="Menu"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl glass p-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {[...NAV, { to: "/arena", label: "My Arena" }].map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium",
                    loc.pathname === n.to
                      ? "bg-naija-green/20 text-naija-lime"
                      : "bg-white/5 text-white/70"
                  )}
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const BOTTOM = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/talent", label: "Talent", icon: "🎭" },
  { to: "/quiz", label: "Quiz", icon: "🧠" },
  { to: "/live", label: "Live", icon: "🔴" },
  { to: "/impact", label: "Impact", icon: "📊" },
  { to: "/arena", label: "Arena", icon: "👤" },
];

export function BottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 lg:hidden">
      <nav className="mx-auto flex max-w-md items-center justify-around rounded-2xl glass px-2 py-2">
        {BOTTOM.map((b) => (
          <NavLink
            key={b.to}
            to={b.to}
            className={({ isActive }) =>
              cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition",
                isActive ? "text-naija-lime" : "text-white/50"
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className={cn("text-lg transition-transform", isActive && "scale-125")}>
                  {b.icon}
                </span>
                {b.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
