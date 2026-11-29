"use client";
import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { products } from "@/lib/catalog";
import { inr } from "@/lib/data";
import { useBag } from "./store";
const weaveSilks = products.filter((p) => p.group === "Sarees");
export default function Weave() {
  const { add } = useBag();
  const [picked, setPicked] = useState([0, 2, 4]);
  const pick = (i: number) =>
    setPicked((p) => {
      if (p.includes(i)) return p;
      return [...p.slice(1), i];
    });

  const total = picked.reduce((s, i) => s + weaveSilks[i].price, 0);
  const name = picked.map((i) => weaveSilks[i].name.split(" ")[0]).join(" · ");

  return (
    <section id="weave" className="section weave">
      <div className="weave-top">
        <span className="eyebrow">Seer Varisai</span>
        <span className="weave-kicker">Any three sarees, one edit</span>
      </div>
      <h2 className="weave-title" data-reveal>
        Three sarees, <span className="grad-text">one edit.</span>
      </h2>
      <MotionConfig reducedMotion="user">
        <div className="weave-triptych">
          {picked.map((i) => (
            <motion.a
              layout
              key={weaveSilks[i].url}
              href={weaveSilks[i].url}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
            >
              <img
                loading="lazy"
                src={weaveSilks[i].image}
                alt={weaveSilks[i].name}
              />
            </motion.a>
          ))}
        </div>
      </MotionConfig>
      <div className="weave-bottom">
        <ul className="weave-list">
          {picked.map((i, n) => (
            <li key={n}>
              {weaveSilks[i].name} <span>{inr(weaveSilks[i].price)}</span>
            </li>
          ))}
        </ul>
        <div className="weave-pick">
          <small>Choose a photograph to add to your trio</small>
          <div className="swatches">
            {weaveSilks.map((s, i) => (
              <button
                key={s.url}
                className={`swatch ${picked.includes(i) ? "on" : ""}`}
                style={{ background: `center / cover url(${s.image})` }}
                onClick={() => pick(i)}
                aria-label={s.name}
                title={s.name}
              />
            ))}
          </div>
          <span className="weave-name">{name} edit</span>
        </div>
        <div className="weave-price">
          <span className="gold-chip">Seer set</span>
          <b>{inr(total)}</b>
          <button
            className="btn btn-maroon"
            onClick={() => add(`${name} seer set`, total, 3)}
          >
            Add trio to edit bag
          </button>
        </div>
      </div>
    </section>
  );
}
