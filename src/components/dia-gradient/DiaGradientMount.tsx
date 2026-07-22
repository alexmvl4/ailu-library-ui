"use client";

import { useEffect, useRef, useState } from "react";
import { DiaGradient } from "./DiaGradient";

const SETTLE_MS = 140;
const SPRING_MS = 560;
const REST_MARGIN = 24;

export function DiaGradientMount() {
  const ref = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const rafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const springingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            setRunKey((k) => k + 1);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const cancelSpring = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      springingRef.current = false;
    };

    const springTo = (target: number) => {
      const start = window.scrollY;
      const delta = target - start;
      if (Math.abs(delta) < 1) return;
      springingRef.current = true;
      const startTime = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / SPRING_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        window.scrollTo(0, start + delta * eased);
        if (t < 1 && springingRef.current) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          springingRef.current = false;
        }
      };
      rafRef.current = window.requestAnimationFrame(step);
    };

    const settle = () => {
      settleTimerRef.current = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top >= vh) return;
      const restY = Math.max(0, window.scrollY + rect.top - vh + REST_MARGIN);
      springTo(restY);
    };

    const scheduleSettle = () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = window.setTimeout(settle, SETTLE_MS);
    };

    const onScroll = () => {
      if (springingRef.current) return;
      scheduleSettle();
    };

    const onInteraction = () => {
      if (springingRef.current) cancelSpring();
      scheduleSettle();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onInteraction, { passive: true });
    window.addEventListener("touchmove", onInteraction, { passive: true });
    window.addEventListener("touchend", onInteraction, { passive: true });
    window.addEventListener("keydown", onInteraction, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onInteraction);
      window.removeEventListener("touchmove", onInteraction);
      window.removeEventListener("touchend", onInteraction);
      window.removeEventListener("keydown", onInteraction);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      cancelSpring();
    };
  }, [reduced]);

  return (
    <div ref={ref} style={{ height: "100%", width: "100%" }}>
      {inView ? (
        <DiaGradient key={runKey} riseMs={reduced ? 0 : undefined} />
      ) : null}
    </div>
  );
}
