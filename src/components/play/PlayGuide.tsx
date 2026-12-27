import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/Icons";
import styles from "./PlayGuide.module.css";

type GuideProps = {
  name: string;
  rules: { title: string; body: string }[];
  extra?: ReactNode;
  children: ReactNode;
};

export function PlayGuide({ name, rules, extra, children }: GuideProps) {
  return (
    <main className={`wrap columns ${styles.guide}`}>
      <div className={styles.instructions} id="rules">
        <nav aria-label="Game navigation">
          <Link href="/play"><Arrow size={18} back /> All games</Link>
          <a href="#score">Keep score</a>
        </nav>
        <h1 className="page-heading">{name}</h1>
        <ol>
          {rules.map(({ title, body }) => (
            <li key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        {extra}
      </div>
      <div className={styles.score} id="score">
        {children}
        <a href="#rules">Back to rules</a>
      </div>
    </main>
  );
}
