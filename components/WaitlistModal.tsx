"use client";

import { Check, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { seedOf } from "@/lib/replay";
import { cn } from "@/lib/cn";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Native <dialog>: focus trap, Esc, inert page and top-layer stacking come from the browser. */
export function WaitlistModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState<"form" | "sending" | "done">("form");

  useEffect(() => {
    const open = () => dialog.current?.showModal();
    window.addEventListener("brevity:waitlist", open);
    return () => window.removeEventListener("brevity:waitlist", open);
  }, []);

  const valid = EMAIL.test(email.trim());
  const showError = touched && !valid;

  const reset = () => {
    if (state !== "done") return;
    setState("form");
    setEmail("");
    setTouched(false);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="waitlist-title"
      onClose={reset}
      // The inner div fills the dialog, so a click whose target is the dialog itself landed on the backdrop.
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="modal m-auto w-[calc(100%-2rem)] max-w-[440px] rounded-2xl border border-rule bg-smoke p-0 text-chalk shadow-[0_40px_100px_-20px_rgb(0_0_0/0.7)]"
    >
      <div className="relative p-8">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="absolute top-5 right-5 grid size-9 place-items-center rounded-full border border-rule text-ash transition-colors hover:text-chalk focus-visible:outline-2 focus-visible:outline-ember"
        >
          <X className="size-4" aria-hidden />
        </button>

        {state === "done" ? (
          <div role="status">
            <span className="grid size-11 place-items-center rounded-full bg-ember text-coal">
              <Check className="size-5" aria-hidden />
            </span>
            <h2 id="waitlist-title" className="mt-5 text-2xl font-semibold tracking-[-0.01em]">
              Done. Spot saved.
            </h2>
            <p className="mt-2 text-sm leading-[22px] text-ash">
              Spot <span className="text-chalk tabular-nums">#{(1200 + (seedOf(email.trim().toLowerCase()) % 800)).toLocaleString("en-US")}</span> in line. If Brevity were real, a note would land in{" "}
              <span className="text-chalk">{email.trim()}</span> once the workspace was ready.
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => dialog.current?.close()}
              className="mt-6 h-10 w-full rounded-full bg-smoke-2 text-sm font-semibold transition-colors hover:bg-[#3a3a3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setTouched(true);
              if (!valid) return input.current?.focus();
              setState("sending");
              setTimeout(() => setState("done"), 700); // simulated request
            }}
          >
            <h2 id="waitlist-title" className="text-2xl font-semibold tracking-[-0.01em]">
              Start free
            </h2>
            <p className="mt-2 text-sm leading-[22px] text-ash">Join the waitlist. First 10 meetings are on the house.</p>

            <label htmlFor="waitlist-email" className="mt-7 block text-[13px] font-medium text-chalk">
              Work email
            </label>
            <div className="relative mt-2.5">
              <input
                ref={input}
                id="waitlist-email"
                type="email"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => email && setTouched(true)}
                aria-invalid={showError}
                aria-describedby="waitlist-hint"
                placeholder="name@company.com"
                className={cn(
                  "h-[50px] w-full rounded-full border bg-coal px-5 pr-11 text-sm text-chalk placeholder:text-ash/70 focus-visible:outline-2",
                  showError ? "border-ember focus-visible:outline-ember" : "border-rule focus-visible:outline-ember/70",
                )}
              />
              {valid && <Check className="absolute top-1/2 right-5 size-4 -translate-y-1/2 text-ember" aria-hidden />}
            </div>
            {/* Always rendered at a fixed height, so the error appearing never moves the button. */}
            <p id="waitlist-hint" className={cn("mt-2.5 h-5 text-xs", showError ? "text-ember" : "text-ash")}>
              {showError ? "That email looks off. Try name@company.com." : "No spam. Just one email, once the doors open."}
            </p>

            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-5 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-ember text-sm font-semibold text-coal transition-colors hover:bg-[#ff7d38] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              {state === "sending" && <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden />}
              {state === "sending" ? "Joining…" : "Join the waitlist"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
