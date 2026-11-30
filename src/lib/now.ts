"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { parseDate } from "./series";

/**
 * Prerendered HTML can't know the visitor's "now", so the server snapshot is
 * the latest milestone date; the real clock takes over right after hydration.
 */
export const FALLBACK_NOW = Math.max(...profile.milestones.map((m) => parseDate(m.date)));

const subscribers = new Map<number, (cb: () => void) => () => void>();

function subscribeEvery(ms: number) {
  let fn = subscribers.get(ms);
  if (!fn) {
    fn = (cb: () => void) => {
      const id = setInterval(cb, Math.min(ms, 60_000));
      return () => clearInterval(id);
    };
    subscribers.set(ms, fn);
  }
  return fn;
}

const snapshots = new Map<number, () => number>();
function snapshotFor(ms: number) {
  let fn = snapshots.get(ms);
  if (!fn) {
    fn = () => Math.floor(Date.now() / ms) * ms;
    snapshots.set(ms, fn);
  }
  return fn;
}

const serverSnapshot = () => null;

/** Current time, rounded down to `granularity` ms. `null` during prerender/hydration. */
export function useNow(granularity = 1000): number | null {
  return useSyncExternalStore(subscribeEvery(granularity), snapshotFor(granularity), serverSnapshot);
}

/** Today (day granularity) with a stable fallback for prerendering. */
export function useToday(): number {
  return useNow(864e5) ?? FALLBACK_NOW;
}
