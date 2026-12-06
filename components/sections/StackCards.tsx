"use client";

import { LazyMotion, m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Children, useRef } from "react";
import { loadMotionFeatures } from "@/lib/load-motion-features";

/**
 * Stacking cards: each card pins (CSS sticky) a little lower than the last, so the next one slides over it,
 * and the cards underneath shrink back as the stack grows. Transform only; reduced motion keeps them flat via .reveal.
 */
export function StackCards({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const items = Children.toArray(children);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <ol ref={ref} className="flex flex-col gap-[28vh]">
        {items.map((child, i) => (
          <Card key={i} i={i} n={items.length} progress={scrollYProgress}>
            {child}
          </Card>
        ))}
      </ol>
    </LazyMotion>
  );
}

function Card({ i, n, progress, children }: { i: number; n: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  return (
    <li className="sticky" style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}>
      <m.div style={{ scale }} className="reveal origin-top">
        {children}
      </m.div>
    </li>
  );
}
