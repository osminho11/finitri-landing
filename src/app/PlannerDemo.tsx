"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

type Plan = {
  core: string;
  supportOne: string;
  supportTwo: string;
  cue: string;
};

const emptyPlan: Plan = {
  core: "",
  supportOne: "",
  supportTwo: "",
  cue: "",
};

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function PlannerDemo() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [plan, setPlan] = useState<Plan>(emptyPlan);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const submittedTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1);

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const activeIndex = active ? focusable.indexOf(active) : -1;

      if (activeIndex === -1) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (open && submitted) submittedTitleRef.current?.focus();
  }, [open, submitted]);

  function close() {
    setOpen(false);
    setSubmitted(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!plan.core.trim()) return;
    setSubmitted(true);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)]"
      >
        Choose my Core
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-[rgba(15,22,19,.55)] p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) close();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="planner-title"
            aria-describedby="planner-description"
            tabIndex={-1}
            className="max-h-[calc(100dvh-2rem)] w-full max-w-[720px] overscroll-contain overflow-y-auto rounded-[28px] border border-white/20 bg-[var(--card)] p-5 shadow-[0_30px_100px_rgba(8,14,11,.32)] sm:rounded-[32px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">INTERACTIVE PROTOTYPE</p>
                <h3
                  ref={submitted ? submittedTitleRef : undefined}
                  id="planner-title"
                  tabIndex={submitted ? -1 : undefined}
                  className="display mt-3 text-[2.15rem] leading-[.98] outline-none sm:text-5xl"
                >
                  {submitted ? "A finite plan for a real day." : "What would make today count?"}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close planner"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-xl text-[var(--muted)] transition hover:bg-[var(--paper)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                ×
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={submit} className="mt-7 grid gap-4 sm:mt-8 sm:gap-5">
                <label className="grid gap-2">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">CORE · REQUIRED</span>
                  <input
                    autoFocus
                    required
                    value={plan.core}
                    onChange={(event) => setPlan({ ...plan, core: event.target.value })}
                    placeholder="e.g. Finish the Q3 proposal"
                    className="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-4 text-base outline-none transition placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">SUPPORT 1</span>
                    <input
                      value={plan.supportOne}
                      onChange={(event) => setPlan({ ...plan, supportOne: event.target.value })}
                      placeholder="A useful smaller task"
                      className="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-4 text-base outline-none transition placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">SUPPORT 2</span>
                    <input
                      value={plan.supportTwo}
                      onChange={(event) => setPlan({ ...plan, supportTwo: event.target.value })}
                      placeholder="Another supporting task"
                      className="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-4 text-base outline-none transition placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                    />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">START CUE</span>
                  <input
                    value={plan.cue}
                    onChange={(event) => setPlan({ ...plan, cue: event.target.value })}
                    placeholder="e.g. 09:00 · after coffee"
                    className="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-4 text-base outline-none transition placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                  />
                </label>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p id="planner-description" className="max-w-[390px] text-sm leading-6 text-[var(--muted)]">This is a front-end prototype only. Nothing you enter is stored or sent anywhere.</p>
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
                  >
                    Create today&apos;s plan
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-8">
                <p id="planner-description" className="sr-only" aria-live="polite">Your plan has been created in this front-end prototype.</p>
                <div className="rounded-[26px] bg-[var(--ink)] p-6 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em]">CORE</span>
                    <span className="text-xs text-white/55">{plan.cue || "Start when you're ready"}</span>
                  </div>
                  <p className="display mt-6 text-3xl leading-tight sm:text-4xl">{plan.core}</p>
                </div>

                {(plan.supportOne || plan.supportTwo) && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[plan.supportOne, plan.supportTwo].map((item, index) =>
                      item ? (
                        <div key={`${item}-${index}`} className="rounded-[20px] border border-[var(--line)] bg-white/55 p-4">
                          <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)]">SUPPORT {index + 1}</p>
                          <p className="mt-2 font-semibold">{item}</p>
                        </div>
                      ) : null,
                    )}
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[var(--muted)]">Everything else still exists. It just doesn&apos;t get equal claim on today.</p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="shrink-0 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-semibold transition hover:bg-[var(--paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    Edit plan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
