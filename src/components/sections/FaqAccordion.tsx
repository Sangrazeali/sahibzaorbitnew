"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

/** Accessible FAQ accordion with smooth height (CSS grid-rows) + icon rotate. */
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map((faq) => (
        <FaqRow key={faq.question} faq={faq} />
      ))}
    </div>
  );
}

function FaqRow({ faq }: { faq: FaqItem }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-line">
      <h3>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-accent"
        >
          <span className="font-display text-lg font-medium tracking-tight text-ink">
            {faq.question}
          </span>
          <span
            className={cn(
              "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink transition-transform duration-300 ease-[var(--ease-expo)] motion-reduce:transition-none",
              open && "rotate-45 border-accent text-accent",
            )}
          >
            <Plus size={16} />
          </span>
        </button>
      </h3>
      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows] duration-400 ease-[var(--ease-expo)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}
