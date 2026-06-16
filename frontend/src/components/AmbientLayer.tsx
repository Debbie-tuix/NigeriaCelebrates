import { useMemo } from "react";

/**
 * Global ambient layer: floating particles, noise texture, subtle grid.
 * Renders once at root level — gives the entire platform a "living" feel.
 */
export default function AmbientLayer() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        size: 1.5 + Math.random() * 3,
        x: Math.random() * 100,
        y: Math.random() * 100,
        driftX: (Math.random() - 0.5) * 200,
        driftY: -80 - Math.random() * 200,
        dur: 14 + Math.random() * 16,
        delay: Math.random() * 12,
        opacity: 0.15 + Math.random() * 0.35,
        color:
          i % 5 === 0
            ? "#f5c542"
            : i % 3 === 0
            ? "#f472b6"
            : "#6fe89a",
      })),
    []
  );

  return (
    <>
      {/* noise texture for cinematic grain */}
      <div className="noise-overlay" />

      {/* faint grid lines */}
      <div className="grid-overlay" />

      {/* floating ambient particles */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="ambient-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: p.color,
              opacity: p.opacity,
              // @ts-expect-error custom properties
              "--drift-x": `${p.driftX}px`,
              "--drift-y": `${p.driftY}px`,
              "--drift-dur": `${p.dur}s`,
              "--drift-delay": `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
