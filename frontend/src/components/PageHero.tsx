import type { ReactNode } from "react";
import { motion } from "framer-motion";

export default function PageHero({
  kicker,
  title,
  subtitle,
  children,
  emoji,
}: {
  kicker: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  emoji?: string;
}) {
  return (
    <section className="relative mx-auto max-w-7xl px-5 pt-6">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 -top-10 h-72 w-72 animate-blob rounded-full bg-naija-green/20 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 animate-blob rounded-full bg-naija-gold/10 blur-3xl [animation-delay:3s]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-naija-green/30 bg-naija-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-naija-lime">
          {emoji && <span>{emoji}</span>}
          {kicker}
        </span>
        <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/55">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </motion.div>
    </section>
  );
}
