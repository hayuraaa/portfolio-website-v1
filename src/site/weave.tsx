/**
 * The site's signature: two-colour cloth motifs drawn on a grid, like pixel charts for woven
 * textiles. The same seed always gives the same motif, so every project has its own cloth.
 */
const HALF = 9;
const TILE = HALF * 2 - 1;

function hash(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619);
  return h >>> 0;
}

/** Two mirrored layers of cells: `main` diamonds and sparse `accent` threads. */
function motif(seed: string) {
  const h = hash(seed);
  const ring = 3 + (h % 3);
  const phase = (h >>> 4) % ring;
  const core = 2 + ((h >>> 8) % 3);
  const cross = (h >>> 12) % 2 === 0;
  let main = "";
  let accent = "";
  for (let y = 0; y < TILE; y++) {
    for (let x = 0; x < TILE; x++) {
      const dx = Math.abs(x - HALF + 1);
      const dy = Math.abs(y - HALF + 1);
      const d = dx + dy;
      const cell = `M${x} ${y}h1v1h-1z`;
      if (d < core || (cross && dx === dy && d > core + 2)) accent += cell;
      else if (d % ring === phase || (dx === 0 && d > core) || (dy === 0 && d > core)) main += cell;
    }
  }
  return { main, accent };
}

export function Weave({ seed, scale = 6, className = "" }: { seed: string; scale?: number; className?: string }) {
  const { main, accent } = motif(seed);
  const id = `weave-${hash(seed).toString(36)}-${scale}`;
  return (
    <svg aria-hidden className={className} width="100%" height="100%" shapeRendering="crispEdges">
      <defs>
        <pattern id={id} width={(TILE - 1) * scale} height={(TILE - 1) * scale} patternUnits="userSpaceOnUse">
          <g transform={`scale(${scale})`}>
            <path d={main} fill="var(--weave-main)" />
            <path d={accent} fill="var(--thread)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="var(--weave-ground)" />
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
