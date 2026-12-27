"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { CheckIcon, Chevron } from "./Icons";
import styles from "./Quote.module.css";

type ChoiceProps<T extends string> = {
  label: string;
  name?: string;
  value: T;
  options: ReadonlyArray<{ value: T; label: string }>;
  onChange: (value: T) => void;
  error?: string;
};

export function ChoiceField<T extends string>({
  name, label, value, options, onChange, error,
}: ChoiceProps<T>) {
  const id = useId();
  const selected = options.findIndex((opt) => opt.value === value);
  const [active, setActive] = useState<number | null>(null);
  const search = useRef({ last: 0, text: "" });
  const expanded = active !== null;
  const control = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const field = control.current;
    const menu = list.current;
    if (!expanded || !field || !menu) return;
    const viewport = window.visualViewport;
    const header = document.querySelector(".site-header");

    function positionMenu() {
      if (!field || !menu) return;
      const rect = field.getBoundingClientRect();
      const top = viewport?.offsetTop ?? 0;
      const above = rect.top - Math.max(top, header?.getBoundingClientRect().bottom ?? 0) - 14;
      const below = top + (viewport?.height ?? window.innerHeight) - rect.bottom - 14;
      const flip = below < menu.scrollHeight + 2 && above > below;
      menu.toggleAttribute("data-above", flip);
      menu.style.maxHeight = Math.max(56, flip ? above : below) + "px";
    }

    function dismiss(event: PointerEvent) {
      if (!field?.contains(event.target as Node)) setActive(null);
    }

    positionMenu();
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("resize", positionMenu);
    viewport?.addEventListener("resize", positionMenu);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("resize", positionMenu);
      viewport?.removeEventListener("resize", positionMenu);
    };
  }, [expanded]);

  // Keep keyboard navigation inside the menu without scrolling the entire form.
  useLayoutEffect(() => {
    const menu = list.current;
    if (active === null || !menu) return;
    const item = menu.children[active] as HTMLElement;
    if (item.offsetTop < menu.scrollTop) menu.scrollTop = item.offsetTop;
    const bottom = item.offsetTop + item.offsetHeight;
    if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight;
  }, [active]);

  function choose(index: number) {
    onChange(options[index].value);
    setActive(null);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown":
        setActive(expanded ? Math.min(last, active + 1) : selected);
        break;
      case "ArrowUp":
        setActive(expanded ? Math.max(0, active - 1) : selected);
        break;
      case "Home":
        setActive(0);
        break;
      case "End":
        setActive(last);
        break;
      case " ":
      case "Enter":
        if (expanded) choose(active);
        else setActive(selected);
        break;
      case "Escape":
        setActive(null);
        break;
      case "Tab":
        if (expanded) choose(active);
        return;
      default: {
        if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.altKey) return;
        const now = event.timeStamp;
        const prefix = now - search.current.last < 600 ? search.current.text : "";
        const text = prefix + event.key.toLowerCase();
        search.current = { last: now, text };
        const match = options.findIndex((opt) => opt.label.toLowerCase().startsWith(text));
        if (match !== -1) setActive(match);
      }
    }
    event.preventDefault();
  }

  return (
    <div className={styles.choice}>
      <span id={id}>{label}</span>
      {name && <input type="hidden" name={name} value={value} />}
      <div className={styles.control} ref={control}>
        <button
          type="button"
          id={name}
          role="combobox"
          aria-labelledby={id}
          aria-expanded={expanded}
          aria-controls={expanded ? id + "-list" : undefined}
          aria-activedescendant={expanded ? id + "-option-" + active : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? id + "-error" : undefined}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setActive(expanded ? null : selected);
          }}
          onKeyDown={onKeyDown}
          onBlur={() => setActive(null)}
        >
          {options[selected].label}
          <Chevron />
        </button>
        {expanded && (
          <ul
            ref={list}
            role="listbox"
            onMouseDown={(event) => event.preventDefault()}
            id={id + "-list"}
            aria-labelledby={id}
          >
            {options.map((option, index) => (
              <li
                id={id + "-option-" + index}
                role="option"
                aria-selected={index === selected}
                className={active === index ? styles.highlight : undefined}
                key={option.value}
                onClick={() => choose(index)}
              >
                {option.label} {index === selected && <CheckIcon />}
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && <span className={styles.error} id={id + "-error"}>{error}</span>}
    </div>
  );
}
