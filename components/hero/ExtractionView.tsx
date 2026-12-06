"use client";

import { m } from "framer-motion";
import { Hash } from "lucide-react";
import type { Extraction } from "@/lib/schema";
import type { DeepPartial } from "@/lib/replay";
import { cn } from "@/lib/cn";

export type Status = "idle" | "streaming" | "done";

const SLOTS = 5;
const spring = { type: "spring", stiffness: 500, damping: 30 } as const;
const statusLabel: Record<Status, string> = { idle: "Waiting for transcript", streaming: "Extracting…", done: "Structured" };

export const initials = (name: string) =>
  name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/** Renders a partial extraction as the replay engine streams it in. */
export function ExtractionView({ partial, status, channel }: { partial: DeepPartial<Extraction>; status: Status; channel: string }) {
  const items = partial.actionItems ?? [];
  const owners = new Set(items.map((i) => i?.owner).filter(Boolean)).size;

  return (
    <div className="relative flex h-full flex-col gap-[18px] overflow-hidden p-[18px] md:p-6" aria-busy={status === "streaming"}>
      <div className="flex h-5 items-center justify-between">
        <span className="text-[13px] font-medium text-chalk">Extraction</span>
        <span className="flex items-center gap-2 text-xs text-ash">
          <span className={cn("size-1.5 rounded-full", status === "idle" ? "bg-ash" : "bg-ember", status === "streaming" && "motion-safe:animate-pulse")} />
          <span className="tabular-nums">
            {statusLabel[status]}
            {status === "done" && `, ${items.length} items`}
          </span>
        </span>
      </div>

      {/* Fixed height + clamp: streaming text can never push layout. */}
      <section className="h-[172px] shrink-0 rounded-lg bg-smoke-2 px-4 py-3.5 xl:h-[132px]" aria-label="Summary">
        <p className="mb-2 text-xs text-ash">Summary</p>
        <p className="line-clamp-6 text-sm leading-[22px] text-chalk xl:line-clamp-3 xl:text-base xl:leading-[25px]">
          {partial.summary}
          {status === "idle" && <span className="text-ash">The summary streams in here.</span>}
        </p>
      </section>

      <section aria-label="Action items" className="min-h-0">
        <p className="mb-2 flex justify-between text-xs text-ash">
          <span>Action items</span>
          <span className="tabular-nums">
            {items.length}/{SLOTS}
          </span>
        </p>
        <ul className="flex flex-col gap-1.5">
          {Array.from({ length: SLOTS }, (_, i) => {
            const item = items[i];
            if (!item?.task) {
              return (
                <li key={i} aria-hidden className="flex h-[52px] items-center gap-3 rounded-md border border-dashed border-rule px-3.5 xl:h-[46px]">
                  <span className="size-4 rounded border border-rule" />
                  <span className="h-2 w-2/5 rounded-full bg-white/5" />
                </li>
              );
            }
            return (
              <m.li
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
                className="flex h-[52px] items-center gap-3 rounded-md border border-rule bg-smoke px-3.5 xl:h-[46px]"
              >
                <span aria-hidden className="size-4 shrink-0 rounded border border-ember/70" />
                <span className="line-clamp-2 min-w-0 flex-1 text-sm leading-5 text-chalk">{item.task}</span>
                {item.owner && (
                  <>
                    <m.span
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={spring}
                      aria-hidden
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full border text-[10px] font-semibold",
                        i === 0 ? "border-ember bg-ember text-coal" : "border-rule bg-smoke-2 text-chalk",
                      )}
                    >
                      {initials(item.owner)}
                    </m.span>
                    <span className="hidden w-[130px] shrink-0 truncate text-xs text-ash xl:block">
                      {item.owner}
                      {item.role && ` · ${item.role}`}
                    </span>
                  </>
                )}
                <span className="hidden w-[84px] shrink-0 text-right text-[13px] font-medium text-ash xl:block">{item.dueTag}</span>
              </m.li>
            );
          })}
        </ul>
      </section>

      <p className="sr-only" aria-live="polite">
        {status === "done" && `Extraction complete: ${items.length} action items, dispatched to ${channel}.`}
      </p>
      {status === "done" && (
        <m.div
          aria-hidden
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.3 }}
          className="absolute right-[14px] bottom-[14px] flex items-center gap-3 rounded-[10px] border border-rule bg-smoke-2 py-2.5 pr-4 pl-2.5 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.6)] md:right-[18px] md:bottom-[18px]"
        >
          <span className="grid size-7 place-items-center rounded-md bg-ember text-coal">
            <Hash className="size-4" aria-hidden />
          </span>
          <span className="text-xs leading-tight">
            <span className="block text-[13px] font-semibold text-chalk">Dispatched to {channel}</span>
            <span className="block text-ash tabular-nums">
              {items.length} action items, {owners} owners, just now
            </span>
          </span>
        </m.div>
      )}
    </div>
  );
}
