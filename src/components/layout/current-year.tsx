"use client";

import { useSyncExternalStore } from "react";

const subscribeToClock = (callback: () => void) => {
  const interval = window.setInterval(callback, 60_000);
  return () => window.clearInterval(interval);
};

const getYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

export function CurrentYear() {
  const year = useSyncExternalStore(subscribeToClock, getYear, getServerYear);
  return <>{year}</>;
}
