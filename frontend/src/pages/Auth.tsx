import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { STATES } from "../data/states";

// Import Firebase Auth methods and your exported auth module
import { auth } from "../config/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

type View = "login" | "register" | "forgot" | "setup";

function Field({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  icon: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-naija-lime/70">
        {label}
      </span>
      <div className="group relative flex items-center">
        <span className="pointer-events-none absolute left-3.5 text-white/40">
          {icon}
        </span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition focus:border-naija-green/70 focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(0,166,81,0.18)]"
        />
      </div>
    </label>
  );
}

export default function Auth() {
  const [view, setView] = useState<View>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [state, setState] = useState("Lagos");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const { login } = useApp();
  const nav = useNavigate();

  const titles: Record<View, { h: string; s: string }> = {
    login: { h: "Welcome Back", s: "Sign in to continue the celebration" },
    register: { h: "Join the Nation", s: "Create your account in seconds" },
    forgot: {
      h: "Reset Password",
      s: "We'll send a recovery link to your email",
    },
    setup: { h: "Set up your profile", s: "Tell us where you rep from" },
  };

  const handleAuthAction = async () => {
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      if (view === "login") {
        await signInWithEmailAndPassword(auth, email, pass);
        login(name || "Naija Star", state);
        nav("/arena");
      } else if (view === "register") {
        if (!name.trim()) throw new Error("Please enter your full name.");
        await createUserWithEmailAndPassword(auth, email, pass);
        setView("setup");
      } else if (view === "forgot") {
        await sendPasswordResetEmail(auth, email);
        setSuccessMsg("Reset link sent! Check your inbox.");
      } else if (view === "setup") {
        login(name || "Naija Star", state);
        nav("/arena");
      }
    } catch (err: any) {
      const message = err.message || "An unexpected error occurred.";
      setError(message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-80 w-80 animate-blob rounded-full bg-naija-green/25 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 h-96 w-96 animate-blob rounded-full bg-naija-gold/15 blur-3xl [animation-delay:3s]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mx-auto mb-4 flex w-40 overflow-hidden rounded-full">
          <div className="h-1.5 flex-1 bg-naija-green" />
          <div className="h-1.5 flex-1 bg-white" />
          <div className="h-1.5 flex-1 bg-naija-green" />
        </div>

        <div className="rounded-3xl glass p-8">
          <div className="mb-6 flex items-center justify-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green to-naija-deep text-lg">
              🇳🇬
            </div>
            <span className="font-extrabold text-white">
              NIGERIA<span className="text-naija-lime"> CELEBRATES</span>
            </span>
          </div>

          {(view === "login" || view === "register") && (
            <div className="relative mb-7 flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
              <div
                className="absolute inset-y-1 w-[calc(50%-0.25rem)] rounded-lg bg-gradient-to-r from-naija-green to-naija-deep transition-transform duration-500"
                style={{
                  transform:
                    view === "login" ? "translateX(0)" : "translateX(100%)",
                }}
              />
              <button
                onClick={() => {
                  setView("login");
                  setError("");
                }}
                className={`relative z-10 flex-1 rounded-lg py-2.5 text-sm font-medium ${view === "login" ? "text-white" : "text-white/50"}`}
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setView("register");
                  setError("");
                }}
                className={`relative z-10 flex-1 rounded-lg py-2.5 text-sm font-medium ${view === "register" ? "text-white" : "text-white/50"}`}
              >
                Sign Up
              </button>
            </div>
          )}

          <div className="mb-6 text-center">
            <h1 className="text-gradient text-3xl font-extrabold">
              {titles[view].h}
            </h1>
            <p className="mt-1.5 text-sm text-white/50">{titles[view].s}</p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-center text-xs font-medium text-red-400">
              {error}
            </div>
          )}
          {successMsg && (
            <div className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-center text-xs font-medium text-green-400">
              {successMsg}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-4"
            >
              {view === "register" && (
                <Field
                  label="Full Name"
                  value={name}
                  onChange={setName}
                  placeholder="Chinedu Okafor"
                  icon="👤"
                />
              )}
              {(view === "login" ||
                view === "register" ||
                view === "forgot") && (
                <Field
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@example.com"
                  icon="✉️"
                />
              )}
              {(view === "login" || view === "register") && (
                <Field
                  label="Password"
                  type="password"
                  value={pass}
                  onChange={setPass}
                  placeholder="••••••••"
                  icon="🔒"
                />
              )}

              {view === "login" && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex cursor-pointer items-center gap-2 text-white/60">
                    <input type="checkbox" className="accent-naija-green" />{" "}
                    Remember me
                  </label>
                  <button
                    onClick={() => {
                      setView("forgot");
                      setError("");
                    }}
                    className="font-medium text-naija-lime hover:text-naija-green"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {view === "setup" && (
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-naija-lime/70">
                    Your State
                  </span>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-naija-green/70"
                  >
                    {STATES.map((s) => (
                      <option
                        key={s.id}
                        value={s.name}
                        className="bg-naija-ink"
                      >
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <button
                disabled={loading}
                onClick={handleAuthAction}
                className="group relative mt-2 w-full overflow-hidden rounded-xl bg-gradient-to-r from-naija-green to-naija-deep py-3 text-sm font-bold text-white shadow-lg shadow-naija-green/30 transition hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {loading ? (
                  "Processing..."
                ) : (
                  <>
                    {view === "login" && "Sign In"}
                    {view === "register" && "Create Account"}
                    {view === "forgot" && "Send Recovery Link"}
                    {view === "setup" && "Enter the Arena 🚀"}
                  </>
                )}
              </button>
            </motion.div>
          </AnimatePresence>

          {(view === "login" || view === "register") && (
            <>
              <div className="my-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-white/40">or continue with</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <div className="flex justify-center gap-3">
                {["G", "", "🇳🇬"].map((s, i) => (
                  <button
                    key={i}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:border-naija-green/60 hover:bg-white/10"
                  >
                    {s || "📱"}
                  </button>
                ))}
              </div>
            </>
          )}

          {view !== "login" && view !== "register" && (
            <button
              onClick={() => {
                setView("login");
                setError("");
              }}
              className="mt-6 w-full text-center text-sm text-white/50 hover:text-naija-lime"
            >
              ← Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
