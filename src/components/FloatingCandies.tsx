/** Decorative floating candies — pointer-events-none background layer */

const CANDY_ITEMS = [
  { emoji: '🍬', left: '4%', top: '12%', delay: '0s', duration: '14s', size: '2rem' },
  { emoji: '🍭', left: '88%', top: '8%', delay: '2s', duration: '16s', size: '2.4rem' },
  { emoji: '🍫', left: '72%', top: '55%', delay: '1s', duration: '18s', size: '1.6rem' },
  { emoji: '🧁', left: '12%', top: '68%', delay: '3s', duration: '15s', size: '1.9rem' },
  { emoji: '🍡', left: '45%', top: '5%', delay: '4s', duration: '17s', size: '1.5rem' },
  { emoji: '🍩', left: '28%', top: '38%', delay: '1.5s', duration: '19s', size: '1.7rem' },
  { emoji: '🍬', left: '92%', top: '72%', delay: '0.5s', duration: '13s', size: '1.4rem' },
  { emoji: '🍭', left: '6%', top: '42%', delay: '2.5s', duration: '20s', size: '2.1rem' },
  { emoji: '🍫', left: '55%', top: '78%', delay: '3.5s', duration: '16s', size: '1.8rem' },
  { emoji: '🧁', left: '78%', top: '28%', delay: '5s', duration: '14s', size: '1.6rem' },
  { emoji: '🍡', left: '35%', top: '88%', delay: '2s', duration: '18s', size: '1.5rem' },
  { emoji: '🍬', left: '62%', top: '15%', delay: '4.5s', duration: '15s', size: '1.9rem' },
] as const;

export function FloatingCandies() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="candy-bg-gradient absolute inset-0" />

      {CANDY_ITEMS.map((candy, i) => (
        <span
          key={i}
          className="candy-float absolute select-none opacity-70"
          style={{
            left: candy.left,
            top: candy.top,
            fontSize: candy.size,
            animationDelay: candy.delay,
            animationDuration: candy.duration,
          }}
        >
          {candy.emoji}
        </span>
      ))}

      <span className="candy-shape candy-shape--1" />
      <span className="candy-shape candy-shape--2" />
      <span className="candy-shape candy-shape--3" />
      <span className="candy-shape candy-shape--4" />
    </div>
  );
}
