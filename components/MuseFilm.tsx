"use client";
import { useState } from "react";
import { products } from "@/lib/catalog";
import Photo from "./Photo";

const stories = [products[9], products[10], products[13], products[14]];
function Column({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="muse-col" aria-hidden>
      <div className={`muse-col-track ${reverse ? "down" : "up"}`}>
        {[...stories, ...stories].map((p, i) => (
          <div className="muse-tile" key={i}>
            <Photo src={reverse ? p.detail : p.image} />
          </div>
        ))}
      </div>
    </div>
  );
}
export default function MuseFilm() {
  const [index, setIndex] = useState(0);
  const p = stories[index];
  return (
    <section id="muse" className="section muse">
      <Column />
      <div className="muse-center">
        <span className="eyebrow center">The muse · Contact sheets</span>
        <h2>
          Feel the <em>drape.</em>
        </h2>
        <div className="film-frame">
          <div className="contact-sheet" key={p.url}>
            <Photo src={p.image} alt={p.name} />
            <Photo src={p.detail} alt="Alternate view" />
          </div>
        </div>
        <div className="sheet-nav">
          <button
            aria-label="Previous story"
            onClick={() =>
              setIndex((index + stories.length - 1) % stories.length)
            }
          >
            ←
          </button>
          <a href={p.url}>{p.name} ↗</a>
          <button
            aria-label="Next story"
            onClick={() => setIndex((index + 1) % stories.length)}
          >
            →
          </button>
        </div>
      </div>
      <Column reverse />
    </section>
  );
}
