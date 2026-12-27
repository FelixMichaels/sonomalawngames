"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { FulfillmentId, PackageId } from "@/config/pricing";
import { QuoteForm, type QuoteDefaults } from "@/components/QuoteForm";

type QuoteContextValue = {
  openQuote: (defaults?: QuoteDefaults) => void;
  closeQuote: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote() {
  const value = useContext(QuoteContext);
  if (!value) {
    throw new Error("useQuote must be used within QuoteProvider");
  }
  return value;
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [defaults, setDefaults] = useState<QuoteDefaults>({});

  const openQuote = useCallback((next?: QuoteDefaults) => {
    setDefaults(next ?? {});
    setOpen(true);
  }, []);

  const closeQuote = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeQuote();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, closeQuote]);

  const value = useMemo(() => ({ openQuote, closeQuote }), [openQuote, closeQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-forest/50 p-0 sm:items-center sm:p-6"
          role="presentation"
          onClick={closeQuote}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-dialog-title"
            className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-linen p-5 shadow-none sm:max-w-xl sm:rounded-3xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-oak">
                  Availability
                </p>
                <h2
                  id="quote-dialog-title"
                  className="mt-1 font-serif text-3xl text-forest"
                >
                  Request a date
                </h2>
              </div>
              <button
                type="button"
                onClick={closeQuote}
                className="rounded-full border border-line px-3 py-1 text-sm text-forest"
              >
                Close
              </button>
            </div>
            <QuoteForm defaults={defaults} compact />
          </div>
        </div>
      ) : null}
    </QuoteContext.Provider>
  );
}

export function QuoteButton({
  children,
  className,
  defaults,
}: {
  children: ReactNode;
  className?: string;
  defaults?: QuoteDefaults;
}) {
  const { openQuote } = useQuote();
  return (
    <button type="button" className={className} onClick={() => openQuote(defaults)}>
      {children}
    </button>
  );
}

export type { FulfillmentId, PackageId, QuoteDefaults };
