"use client";
import { useEffect } from "react";
import { markSeen } from "@/lib/seen";
import { logRead } from "@/lib/profile";
import { overFreeLimit } from "@/lib/plus";

/** Opening a story (tapping Read on Discover, or opening it from the Shelf or search) counts it as read: it goes on the
    Shelf's Read tab and counts toward today's goal, your streak and the free allowance. Past the free stories for today
    it doesn't count; the paywall shows instead (PlusGate). */
export default function MarkRead({ slug }: { slug: string }) {
  useEffect(() => {
    if (overFreeLimit(slug)) { markSeen(slug, "open"); return; }
    markSeen(slug, "read"); logRead(slug);
  }, [slug]);
  return null;
}
