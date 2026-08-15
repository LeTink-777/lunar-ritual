'use client';

/**
 * Луна с корректной терминаторной линией: освещённость 0..1,
 * waxing = растущая (свет справа).
 */
export function Moon({
  illum,
  waxing,
  size = 190,
}: {
  illum: number;
  waxing: boolean;
  size?: number;
}) {
  const r = 50;
  // Полуось терминатора: 0 — полукруг, ±r — полный диск/полная тень.
  const k = (1 - 2 * illum) * r;
  const sweepOuter = waxing ? 1 : 0;
  const sweepInner = k >= 0 ? sweepOuter : 1 - sweepOuter;

  const path = `M 60 10
    A ${r} ${r} 0 0 ${sweepOuter} 60 110
    A ${Math.abs(k)} ${r} 0 0 ${sweepInner} 60 10 Z`;

  return (
    <svg
      className="moon-svg"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label="Текущая фаза луны"
    >
      <circle cx="60" cy="60" r={r} fill="#141a2e" stroke="#2a3352" strokeWidth="1" />
      {illum > 0.985 ? (
        <circle cx="60" cy="60" r={r} fill="#E8F0FF" />
      ) : illum < 0.015 ? null : (
        <path d={path} fill="#E8F0FF" />
      )}
    </svg>
  );
}
