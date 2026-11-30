/**
 * Hand-drawn doodles scattered on the desk behind the game. They draw
 * themselves in once, then drift gently. Decorative only.
 */
const DOODLES = [
  { k: 'q', x: 5, y: 10, s: 54, d: 0, c: 'var(--coral)' },
  { k: 'star', x: 86, y: 7, s: 42, d: 2, c: 'var(--sun-dark)' },
  { k: 'spiral', x: 90, y: 58, s: 56, d: 4, c: 'var(--sky-dark)' },
  { k: 'heart', x: 82, y: 86, s: 40, d: 1, c: 'var(--coral)' },
  { k: 'squiggle', x: 2, y: 66, s: 70, d: 3, c: 'var(--mint-dark)' },
  { k: 'star', x: 12, y: 90, s: 30, d: 5, c: 'var(--grape-dark)' },
  { k: 'arrow', x: 30, y: 40, s: 40, d: 2.5, c: 'var(--sun-dark)' },
]

const PATHS: Record<string, string> = {
  star: 'M50 10 C53 28 56 36 88 40 C62 50 58 58 66 88 C52 70 46 70 32 90 C38 62 34 54 12 42 C40 38 46 30 50 10 Z',
  spiral: 'M50 50 C50 44 58 44 58 50 C58 60 44 62 40 52 C34 38 52 30 62 36 C76 44 72 66 56 72 C34 80 20 60 26 42 C32 22 58 14 74 24',
  heart: 'M50 84 C26 66 12 52 16 36 C20 20 42 18 50 36 C58 18 80 20 84 36 C88 52 74 66 50 84 Z',
  squiggle: 'M6 54 C16 30 26 30 32 50 C38 70 48 70 54 50 C60 30 70 30 76 50 C82 70 90 66 96 46',
  arrow: 'M12 70 C30 64 52 50 78 26 M60 24 L80 24 L76 44',
}

function Doodle({ k, c }: { k: string; c: string }) {
  if (k === 'q') {
    return (
      <text x="50" y="80" textAnchor="middle" fontSize="92" fontWeight="700" fill={c} fontFamily="Caveat Variable, cursive">
        ?
      </text>
    )
  }
  return (
    <path
      className="doodle-line"
      d={PATHS[k]}
      fill="none"
      stroke={c}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
    />
  )
}

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      {DOODLES.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 100 100"
          width={s.s}
          height={s.s}
          style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `-${s.d}s`, '--draw-delay': `${0.2 + i * 0.15}s` } as React.CSSProperties}
        >
          <Doodle k={s.k} c={s.c} />
        </svg>
      ))}
    </div>
  )
}
