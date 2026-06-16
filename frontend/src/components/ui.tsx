import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "../utils/cn";

/* Animated number that counts up when scrolled into view */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 1800,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function SectionTitle({
  kicker,
  title,
  subtitle,
  center,
}: {
  kicker?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {kicker && (
        <span className="mb-3 inline-block rounded-full border border-naija-green/30 bg-naija-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-naija-lime">
          {kicker}
        </span>
      )}
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base text-white/55 sm:text-lg">{subtitle}</p>}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type BtnProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "gold" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  full?: boolean;
};

export function Button({
  children,
  to,
  onClick,
  variant = "primary",
  size = "md",
  className,
  full,
}: BtnProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-naija-green to-naija-deep text-white shadow-lg shadow-naija-green/30 hover:shadow-naija-green/50",
    gold: "bg-gradient-to-r from-naija-gold to-amber-500 text-naija-ink shadow-lg shadow-amber-500/30",
    ghost: "bg-white/5 text-white border border-white/10 hover:bg-white/10",
    outline: "border border-naija-green/50 text-naija-lime hover:bg-naija-green/10",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const inner = (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 ease-out will-change-transform active:scale-95",
        variants[variant],
        sizes[size],
        full && "w-full",
        className
      )}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );

  if (to) return <Link to={to} className={cn(full && "block w-full")}>{inner}</Link>;
  return inner;
}

export function Pill({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide"
      style={{
        background: color ? `${color}22` : "rgba(255,255,255,0.08)",
        color: color || "#fff",
      }}
    >
      {children}
    </span>
  );
}
