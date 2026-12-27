"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { CalendarIcon, Chevron } from "./Icons";
import {
  addUtcDays,
  isWeekendRentalDate,
  nextWeekendRentalDate,
  previousWeekendRentalDate,
  sonomaToday,
  weekendDates,
} from "@/lib/dates";
import styles from "./Calendar.module.css";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const shortMonth = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const weekendRange = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

function iso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function inMonth(date: Date, offset: number) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + offset;
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(last, date.getUTCDate())));
}

function weekendLabel(value: string) {
  const [friday, , sunday] = weekendDates(value);
  return `${weekendRange.format(new Date(friday))} through ${weekendRange.format(new Date(sunday))}`;
}

type CalendarProps = {
  error?: string;
  onSelect: () => void;
  price: string;
  editPackage: () => void;
};

export function EventCalendar({ error, onSelect, price, editPackage }: CalendarProps) {
  const [today] = useState(sonomaToday);
  const firstOpen = nextWeekendRentalDate(today);
  const [cursor, setCursor] = useState(firstOpen);
  const [selected, setSelected] = useState("");
  const [browseYear, setBrowseYear] = useState<number | null>(null);
  const days = useRef<HTMLDivElement>(null);
  const monthHeading = useRef<HTMLHeadingElement>(null);
  const [summary, setSummary] = useState<HTMLElement | null>(null);
  const highlighted = weekendDates(selected || firstOpen);

  // Use the existing header space once the calendar heading scrolls out of view.
  useEffect(() => {
    const heading = monthHeading.current;
    const slot = document.getElementById("rental-summary");
    const header = slot?.closest("header");
    if (!heading || !slot || !header) return;
    let observer: IntersectionObserver;
    const resize = new ResizeObserver(() => {
      observer?.disconnect();
      observer = new IntersectionObserver(([entry]) => {
        setSummary(entry.boundingClientRect.top < header.offsetHeight ? slot : null);
      }, { rootMargin: `-${header.offsetHeight}px 0px 0px`, threshold: 1 });
      observer.observe(heading);
    });
    resize.observe(header);
    return () => {
      observer?.disconnect();
      resize.disconnect();
    };
  }, []);

  function editDate() {
    setBrowseYear(null);
    setCursor(selected || firstOpen);
    requestAnimationFrame(() => {
      days.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    });
  }

  const current = new Date(`${cursor}T00:00:00Z`);
  const year = current.getUTCFullYear();
  const month = current.getUTCMonth();
  const offset = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const choosingMonth = browseYear !== null;

  function selectableFrom(value: string, direction: 1 | -1 = 1) {
    if (value < today) return firstOpen;
    if (isWeekendRentalDate(value)) return value;
    if (direction < 0) return previousWeekendRentalDate(value, today) ?? firstOpen;
    return nextWeekendRentalDate(value);
  }

  function step(by: number) {
    if (choosingMonth) setBrowseYear(browseYear + by);
    else show(inMonth(current, by));
  }

  function show(date: Date, focus = false, direction: 1 | -1 = 1) {
    setCursor(selectableFrom(iso(date), direction));
    if (focus) {
      requestAnimationFrame(() => days.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus());
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7,
      Home: -current.getUTCDay(), End: 6 - current.getUTCDay(),
    };
    if (event.key === "PageUp" || event.key === "PageDown") {
      const months = event.shiftKey ? 12 : 1;
      show(inMonth(current, event.key === "PageUp" ? -months : months), true, event.key === "PageUp" ? -1 : 1);
    } else if (Object.hasOwn(moves, event.key)) {
      const delta = moves[event.key];
      show(new Date(`${addUtcDays(cursor, delta)}T00:00:00Z`), true, delta < 0 ? -1 : 1);
    } else {
      return;
    }
    event.preventDefault();
  }

  return (
    <div className={styles.wrap}>
      {summary && createPortal(
        <div className={styles.summary}>
          <button
            type="button"
            onClick={editDate}
            aria-label={selected ? `Change weekend, ${weekendLabel(selected)}` : "Choose a weekend date"}
          >
            <CalendarIcon />
            {selected ? shortDate.format(new Date(`${selected}T00:00:00Z`)) : "Pick weekend"}
          </button>
          <button type="button" onClick={editPackage} aria-label={`Edit package, ${price}`}>
            {price}
          </button>
        </div>,
        summary,
      )}
      <input name="eventDate" type="hidden" value={selected} />
      <div className={styles.calendar} role="group" aria-label="Weekend rental date">
        <div className={styles.month}>
          <h2 ref={monthHeading} aria-live="polite">
            <button
              type="button"
              aria-expanded={choosingMonth}
              aria-describedby={error && choosingMonth ? "error-eventDate" : undefined}
              onClick={() => setBrowseYear(choosingMonth ? null : year)}
            >
              {browseYear ?? monthLabel.format(current)} <Chevron />
            </button>
          </h2>
          <button
            type="button"
            disabled={choosingMonth ? browseYear === Number(today.slice(0, 4)) : cursor.slice(0, 7) === today.slice(0, 7)}
            onClick={() => step(-1)}
            aria-label={choosingMonth ? "Previous year" : "Previous month"}
          ><Chevron direction="left" /></button>
          <button type="button" onClick={() => step(1)} aria-label={choosingMonth ? "Next year" : "Next month"}>
            <Chevron direction="right" />
          </button>
        </div>
        {choosingMonth && (
          <div className={styles.months}>
            {Array.from({ length: 12 }, (_, index) => {
              const first = new Date(Date.UTC(browseYear, index, 1));
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={monthLabel.format(first)}
                  disabled={iso(first).slice(0, 7) < today.slice(0, 7)}
                  aria-pressed={year === browseYear && month === index}
                  onClick={() => {
                    setBrowseYear(null);
                    show(first, true);
                  }}
                >
                  {shortMonth.format(first)}
                </button>
              );
            })}
          </div>
        )}
        <div ref={days} className={styles.grid} hidden={choosingMonth}>
          {weekdays.map((day, index) => (
            <span key={day} aria-hidden data-weekday={index >= 1 && index <= 4 ? "true" : undefined}>{day}</span>
          ))}
          {Array.from({ length: count }, (_, index) => {
            const day = index + 1;
            const date = new Date(Date.UTC(year, month, day));
            const value = iso(date);
            const weekend = isWeekendRentalDate(value);
            const unavailable = value < today || !weekend;
            const inHighlightedWeekend = highlighted.includes(value);
            return (
              <button
                key={value}
                type="button"
                className={styles.day}
                style={day === 1 ? { gridColumnStart: offset + 1 } : undefined}
                aria-label={
                  value < today
                    ? `${dateLabel.format(date)}, past date`
                    : weekend
                      ? `${dateLabel.format(date)}, reserves the Friday through Sunday weekend`
                      : `${dateLabel.format(date)}, weekday, unavailable`
                }
                disabled={unavailable}
                tabIndex={value === cursor ? 0 : -1}
                aria-current={value === today ? "date" : undefined}
                aria-pressed={selected === value}
                data-weekend={inHighlightedWeekend ? "true" : undefined}
                aria-describedby={error && !choosingMonth && cursor === value ? "error-eventDate" : undefined}
                onClick={() => {
                  setCursor(value);
                  setSelected(value);
                  onSelect();
                }}
                onKeyDown={onKeyDown}
              >
                {day}
              </button>
            );
          })}
        </div>
        <div className={styles.selection} aria-live="polite">
          <CalendarIcon />
          <span>
            {selected
              ? weekendLabel(selected)
              : "Select a Friday, Saturday, or Sunday"}
            <small>Any of those dates reserves the whole weekend, Friday evening through Sunday evening.</small>
          </span>
        </div>
      </div>
      {error && <p id="error-eventDate" className={styles.error}>{error}</p>}
    </div>
  );
}
