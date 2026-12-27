"use client";

import Image, { getImageProps } from "next/image";
import { useRef, useState } from "react";
import { Arrow } from "@/components/Icons";
import styles from "./LawnGallery.module.css";

const views = [
  { image: "on-the-lawn", alt: "Wooden cornhole on the lawn at a vineyard wedding" },
  { image: "giant-jenga", alt: "A guest sliding a block from a Giant Jenga tower" },
  { image: "giant-connect-four", alt: "Giant Connect Four on the grass under string lights" },
];

function LawnView() {
  const common = { alt: views[0].alt, sizes: "100vw" };
  const { props: mobile } = getImageProps({
    ...common, width: 1024, height: 1536, src: "/images/on-the-lawn-mobile.webp",
  });
  const { props } = getImageProps({
    ...common, sizes: "(max-width: 1100px) 1110px, 100vw",
    width: 1881, height: 836, src: "/images/on-the-lawn.webp",
    loading: "eager", fetchPriority: "high",
  });
  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
      <img {...props} alt={common.alt} />
    </picture>
  );
}

export function LawnGallery() {
  const [active, setActive] = useState(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  function change(by: number) {
    setActive((current) => (current + by + views.length) % views.length);
  }

  return (
    <section
      className={styles.hero}
      aria-label="Lawn games"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        swipe.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        if (!swipe.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - swipe.current.x;
        const dy = touch.clientY - swipe.current.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) change(dx < 0 ? 1 : -1);
        swipe.current = null;
      }}
    >
      {views.map(({ image, alt }, index) => (
        <div key={image} className={styles.view} aria-hidden={active !== index}>
          {index === 0 ? <LawnView /> : (
            <Image src={`/images/${image}.webp`} alt={alt} fill fetchPriority="low" sizes="(max-width: 700px) 850px, (max-width: 980px) 980px, 100vw" />
          )}
        </div>
      ))}
      <div className={`wrap ${styles.content}`}>
        <div>
          <h1>Lawn game rentals<br /> in Sonoma County</h1>
          <p>Handcrafted wooden games for weddings, winery gatherings, and backyard parties.</p>
          <a className="button sun" href="#packages">
            View packages <Arrow />
          </a>
        </div>
        <div className={styles.controls}>
          <button type="button" className="circle-button" aria-label="Previous photo" onClick={() => change(-1)}>
            <Arrow back size={20} />
          </button>
          <button type="button" className="circle-button" aria-label="Next photo" onClick={() => change(1)}>
            <Arrow size={20} />
          </button>
          <span aria-live="polite" aria-atomic="true" className={styles.counter}>
            <span className="sr-only">Photo {active + 1} of {views.length}. {views[active].alt}</span>
            <span aria-hidden>0{active + 1}</span>
            <span aria-hidden className={styles.track}>
              <span style={{ transform: `translateX(${active * 100}%)` }} />
            </span>
            <span aria-hidden>0{views.length}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
