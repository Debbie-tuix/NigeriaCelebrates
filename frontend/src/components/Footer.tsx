import { Link } from "react-router-dom";

const COLS = [
  {
    title: "Explore",
    links: [
      ["Talent Zone", "/talent"],
      ["Quiz Arena", "/quiz"],
      ["Naija Live", "/live"],
      ["Votes", "/votes"],
    ],
  },
  {
    title: "Nation",
    links: [
      ["State vs State", "/state-vs"],
      ["Impact Dashboard", "/impact"],
      ["Opportunities", "/opportunities"],
      ["Hall of Fame", "/hall"],
    ],
  },
  {
    title: "Connect",
    links: [
      ["Global Icons", "/icons"],
      ["Future Nigeria", "/future"],
      ["My Arena", "/arena"],
      ["Sign In", "/auth"],
    ],
  },
];

// Updated to feature your real strategic partners
const SPONSORS = [
  "AUSTinspire",
  "African University of Science and Technology",
  "Logic Squad",
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 pb-28 pt-14 lg:pb-14">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-naija-green/15 blur-[120px]" />

      {/* sponsors marquee */}
      <div className="relative mb-12 overflow-hidden">
        <p className="mb-4 text-center text-xs uppercase tracking-[0.3em] text-white/35">
          Proudly powered by
        </p>
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-12 pr-12">
            {[...SPONSORS, ...SPONSORS].map((s, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-xl font-extrabold text-white/25 transition hover:text-white/50"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-naija-green to-naija-deep text-lg">
              🇳🇬
            </div>
            <span className="text-lg font-extrabold text-white">
              NIGERIA<span className="text-naija-lime"> CELEBRATES</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/50">
            One Nation. One Voice. One Celebration. A living digital nation
            where talent, culture, and innovation come alive.
          </p>
          <div className="mt-5 flex gap-3">
            {["𝕏", "📸", "▶️", "🎵"].map((s) => (
              <button
                key={s}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-naija-green/20"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {COLS.map((col) => (
          <div key={col.title}>
            <h4 className="mb-4 text-sm font-bold text-white">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map(([label, to]) => (
                <li key={label + to}>
                  <Link
                    to={to}
                    className="text-sm text-white/50 transition hover:text-naija-lime"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 text-xs text-white/35 sm:flex-row">
        <span>© 2026 Nigeria Celebrates. Built with 💚 for the nation.</span>
        <div className="flex gap-1.5">
          <span className="h-3 w-6 rounded-sm bg-naija-green" />
          <span className="h-3 w-6 rounded-sm bg-white" />
          <span className="h-3 w-6 rounded-sm bg-naija-green" />
        </div>
      </div>
    </footer>
  );
}
