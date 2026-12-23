"use client";

import { useSyncExternalStore } from "react";
import { todayKey } from "@/lib/admin/stock";

const subscribe = () => () => {};

// Returns "" on the server and during the build, and today's date in the browser.
export function useToday() {
  return useSyncExternalStore(subscribe, todayKey, () => "");
}