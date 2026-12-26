"use client";

import { setMotion, useMotion } from "@/lib/motion";

export function MotionToggle() {
  const motion = useMotion();
  return (
    <button type="button" onClick={() => setMotion(!motion)} className="link cursor-pointer">
      Turn motion {motion ? "off" : "on"}
    </button>
  );
}
