import type { ActionItem, Extraction } from "./schema";

export type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
export type Frame = { at: number; partial: DeepPartial<Extraction>; done: boolean };

// FNV-1a: stable numeric seed from a fixture id.
export function seedOf(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

// mulberry32: tiny seeded PRNG, so the "organic" jitter is identical every run.
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Turns a finished extraction into the same stream of partial objects `useObject` emits:
 * summary in 1–3 word chunks, then each action item (task first, then owner/role/due).
 */
export function buildFrames(x: Extraction, seed: number): Frame[] {
  const rand = mulberry32(seed);
  const between = (a: number, b: number) => a + Math.round(rand() * (b - a));
  const frames: Frame[] = [];
  let at = 350;

  const words = x.summary.split(" ");
  for (let i = 0; i < words.length; ) {
    i += between(1, 3);
    frames.push({ at, partial: { summary: words.slice(0, i).join(" ") }, done: false });
    at += between(24, 64);
  }

  at += 280;
  x.actionItems.forEach((item: ActionItem, k) => {
    const before = x.actionItems.slice(0, k);
    frames.push({ at, partial: { summary: x.summary, actionItems: [...before, { id: item.id, task: item.task }] }, done: false });
    at += between(110, 160);
    frames.push({ at, partial: { summary: x.summary, actionItems: [...before, item] }, done: false });
    at += between(220, 320);
  });

  frames[frames.length - 1].done = true;
  return frames;
}
