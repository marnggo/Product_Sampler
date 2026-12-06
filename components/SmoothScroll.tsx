"use client";

import { useEffect } from "react";

// Weighted wheel scrolling: wheel input moves a target, the page eases toward it. Dependency-free on purpose.
// shortcut: touch, keyboard and scrollbar-drag stay native; upgrade to Lenis if those need the same weight.
const EASE = 20; // higher = snappier; ~20 gives a ~0.15s glide
const LINE = 16;

const maxY = () => document.documentElement.scrollHeight - innerHeight;
const clamp = (y: number) => Math.min(Math.max(y, 0), maxY());

// True when the wheel is over an inner scroller that can still move in that direction (e.g. the demo transcript).
function innerScrollerTakes(el: Element | null, dy: number) {
  for (; el && el !== document.documentElement; el = el.parentElement) {
    const { overflowY } = getComputedStyle(el);
    if (/auto|scroll/.test(overflowY) && el.scrollHeight > el.clientHeight) {
      if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
    }
  }
  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let target = scrollY;
    let current = scrollY;
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      current += (target - current) * (1 - Math.exp(-EASE * dt));
      if (Math.abs(target - current) < 0.5) current = target;
      scrollTo(0, current);
      raf = current === target ? 0 : requestAnimationFrame(tick);
    };
    const go = (y: number) => {
      target = clamp(y);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (reduce.matches || e.ctrlKey || e.defaultPrevented || e.deltaY === 0) return;
      const dy = e.deltaMode === 1 ? e.deltaY * LINE : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      if (innerScrollerTakes(e.target as Element, dy)) return;
      e.preventDefault();
      go((raf ? target : scrollY) + dy);
    };
    // Keyboard, scrollbar drag and touch scroll natively: adopt their position when we're idle.
    const onScroll = () => {
      if (!raf) target = current = scrollY;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || reduce.matches || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = document.getElementById(id);
      if (!el && id !== "top") return;
      e.preventDefault();
      current = scrollY;
      go(el ? el.getBoundingClientRect().top + scrollY : 0);
    };

    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("wheel", onWheel);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
