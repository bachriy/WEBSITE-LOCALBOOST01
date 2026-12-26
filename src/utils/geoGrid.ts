export interface RadialGridPoint {
  id: number;
  ring: number;
  cx: number;
  cy: number;
  distKm: number;
  rank: number;
}

export const RANK_COLOR_TIERS = [
  { label: '#1–3', color: '#10B981' },
  { label: '#4–10', color: '#7AC943' },
  { label: '#11–20', color: '#F5B82E' },
  { label: '#21–40', color: '#F97316' },
  { label: '#41+', color: '#EF4444' },
  { label: '60+', color: '#94A3B8' },
] as const;

export function getRankPinStyle(rank: number): { fill: string; text: string } {
  if (rank <= 3) return { fill: '#10B981', text: '#FFFFFF' };
  if (rank <= 10) return { fill: '#7AC943', text: '#FFFFFF' };
  if (rank <= 20) return { fill: '#F5B82E', text: '#FFFFFF' };
  if (rank <= 40) return { fill: '#F97316', text: '#FFFFFF' };
  if (rank <= 60) return { fill: '#EF4444', text: '#FFFFFF' };
  return { fill: '#94A3B8', text: '#FFFFFF' };
}

function hashSeed(input: string): number {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, ' ');
  let h = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return h >>> 0;
}

function seededUnit(seed: number, salt: number): number {
  let x = (seed ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35) >>> 0;
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

// 49 exact radial points matching the hero LocalBoost diagnostic modal:
// 1 center + 4 concentric rings (8 + 12 + 16 + 12 = 49)
export function buildUnifiedGeoGrid49(
  seedInput: string,
  radiusKm = 1.5,
  centerX = 240,
  centerY = 178,
  maxR = 148
): {
  points: RadialGridPoint[];
  avgRank: string;
  top3Count: number;
  seoScore: number;
} {
  const seed = hashSeed(seedInput || 'localboost');
  const profileRoll = seededUnit(seed, 1);
  const tierBase = profileRoll < 0.35 ? 1.6 : profileRoll < 0.7 ? 4.4 : 8.2;
  const centerRank =
    profileRoll < 0.35
      ? 1
      : profileRoll < 0.7
      ? 1 + Math.floor(seededUnit(seed, 2) * 3)
      : 2 + Math.floor(seededUnit(seed, 2) * 4);
  const lobeAngle = seededUnit(seed, 3) * Math.PI * 2;
  const lobeStrength = 2.6 + seededUnit(seed, 4) * 4.5;
  const radiusPenalty =
    radiusKm < 1 ? -1.4 : Math.max(0, Math.log2(Math.max(1, radiusKm)) * 2.1);

  const points: RadialGridPoint[] = [
    {
      id: 0,
      ring: 0,
      cx: centerX,
      cy: centerY,
      distKm: 0,
      rank: Math.max(1, Math.min(60, centerRank)),
    },
  ];

  const rings = [
    { count: 8, radiusFrac: 0.28, ringMult: 0.45 },
    { count: 12, radiusFrac: 0.52, ringMult: 0.95 },
    { count: 16, radiusFrac: 0.76, ringMult: 1.55 },
    { count: 12, radiusFrac: 1.0, ringMult: 2.2 },
  ];

  let id = 1;
  for (let rIdx = 0; rIdx < rings.length; rIdx += 1) {
    const ring = rings[rIdx];
    const rPx = maxR * ring.radiusFrac;
    const distKm = Number((radiusKm * ring.radiusFrac).toFixed(2));
    const angleOffset =
      (rIdx * Math.PI) / ring.count + seededUnit(seed, 10 + rIdx) * 0.5;

    for (let k = 0; k < ring.count; k += 1) {
      const angle = angleOffset + (Math.PI * 2 * k) / ring.count - Math.PI / 2;
      const directionalBias =
        -Math.cos(angle - lobeAngle) * lobeStrength * ((rIdx + 1) / rings.length);
      const jitter = (seededUnit(seed, 100 + id * 17) - 0.5) * (3.8 + rIdx * 2.2);
      const decay = ring.ringMult * radiusPenalty;
      const rawRank = Math.round(
        tierBase + ring.ringMult * 4.0 + directionalBias + decay + jitter
      );
      const rank = Math.max(1, Math.min(65, rawRank));
      points.push({
        id,
        ring: rIdx + 1,
        cx: centerX + Math.cos(angle) * rPx,
        cy: centerY + Math.sin(angle) * rPx,
        distKm,
        rank,
      });
      id += 1;
    }
  }

  const top3Count = points.filter((p) => p.rank <= 3).length;
  const avgNum = points.reduce((sum, p) => sum + Math.min(p.rank, 60), 0) / points.length;
  const seoScore = Math.max(
    28,
    Math.min(94, Math.round(92 - avgNum * 2.15 + (seededUnit(seed, 5) - 0.5) * 6))
  );

  return {
    points,
    avgRank: avgNum.toFixed(1),
    top3Count,
    seoScore,
  };
}
