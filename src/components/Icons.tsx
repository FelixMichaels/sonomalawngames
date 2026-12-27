const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

export function Arrow({ size = 22, back = false }: { size?: number; back?: boolean }) {
  return (
    <svg {...line} width={size} height={size} className="arrow">
      <path transform={back ? "rotate(180 12 12)" : undefined} d="M3 12h18m-7.5-7.5L21 12l-7.5 7.5" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg {...line} width="19" height="19">
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M7.5 3v4M16.5 3v4" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg {...line} width="25" height="25">
      <path d={open ? "M5 5l14 14M5 19 19 5" : "M2 6h20M2 12h20M2 18h20"} />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg {...line} width="19" height="19">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}

export function Chevron({ direction = "down" }: { direction?: "left" | "right" | "down" }) {
  const rotation = { left: 90, right: -90, down: 0 }[direction];
  return (
    <svg {...line} width="19" height="19">
      <path d="m6 9 6 6 6-6" transform={`rotate(${rotation} 12 12)`} />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg {...line} width="19" height="19">
      <path d="m4 12 5 5L20 6" />
    </svg>
  );
}
