"use client";

import { useSyncExternalStore } from "react";

const KEY = "motion";
const CHANGED = "motionchange";

const read = () => document.documentElement.dataset.motion === "on";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

/** Whether animations should run. Off on the server, so nothing moves until the page knows. */
export const useMotion = () => useSyncExternalStore(subscribe, read, () => false);

export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage can be blocked. The choice then lasts until the page is closed.
  }
  window.dispatchEvent(new Event(CHANGED));
}
