import Link from "next/link";
import { site } from "@/config/site";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={site.name}>
      <svg aria-hidden="true" className="brand-landscape" viewBox="0 0 72 58" fill="currentColor">
        <circle cx="43" cy="18" r="11.5" fill="#f9b536" />
        <path d="M10 35C6 34 9 20 12 12c2 1 6 21 1 22v3l-3 1zm9-4C13 30 19 6 21 2c2 0 8 28 1 29v4h-3zm9-2c-5-2 0-17 1-19 2 1 6 17 1 19v3h-2z" />
        <g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
          <path d="M3 35q17-9 32-2M15 38c10-3 20-9 31-9q13-1 23 6M6 40c23-1 34-11 61 0M11 45c22-1 28-12 51-1M19 50c14-1 22-13 37-1M28 53c10-3 14-10 20-1M36 55q5-6 7-1" />
        </g>
      </svg>
      <span className="brand-name">Sonoma<span>Lawn Games</span></span>
    </Link>
  );
}
