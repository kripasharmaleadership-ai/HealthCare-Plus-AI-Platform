import { useEffect, useRef, useState } from "react";

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function decimalsOf(value: number): number {
  const text = String(value);
  const dot = text.indexOf(".");
  return dot === -1 ? 0 : text.length - dot - 1;
}

const isTestEnv = import.meta.env.MODE === "test";

export function useCountUp(
  target: number,
  options?: { duration?: number; formatter?: (value: number) => string },
): string {
  const duration = options?.duration ?? 600;
  const formatter = options?.formatter ?? ((value: number) => value.toFixed(decimalsOf(target)));
  const [display, setDisplay] = useState(isTestEnv ? target : 0);
  const previousTarget = useRef(isTestEnv ? target : 0);

  useEffect(() => {
    if (isTestEnv) {
      setDisplay(target);
      previousTarget.current = target;
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setDisplay(target);
      previousTarget.current = target;
      return;
    }

    const start = previousTarget.current;
    const delta = target - start;
    const startTime = performance.now();
    let frame: number;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      setDisplay(start + delta * easeOutCubic(progress));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        previousTarget.current = target;
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return formatter(display);
}
