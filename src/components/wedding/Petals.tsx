import { useMemo } from "react";

export default function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 10 + Math.random() * 12,
        size: 10 + Math.random() * 16,
        color: ["#E85D3A", "#F4A261", "#E9C46A", "#C44569"][i % 4],
        rotate: Math.random() * 360,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal absolute block"
          style={{
            left: `${p.left}%`,
            top: 0,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        >
          <svg viewBox="0 0 24 24" fill={p.color} opacity="0.75">
            <path d="M12 2c3 4 6 7 6 11a6 6 0 11-12 0c0-4 3-7 6-11z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
