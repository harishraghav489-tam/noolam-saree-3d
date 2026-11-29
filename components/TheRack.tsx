"use client";
import { useRef, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { products } from "@/lib/catalog";
import { inr } from "@/lib/data";
import Photo from "./Photo";
import { useBag } from "./store";

const filters = ["All pieces", ...new Set(products.map((p) => p.group))];
export default function TheRack() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = products.filter(
    (p) => filter === filters[0] || p.group === filter,
  );
  const [index, setIndex] = useState(0);
  const [alternate, setAlternate] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const item = visible[index];
  const { add, liked, toggleLike } = useBag();
  function select(i: number) {
    setIndex((i + visible.length) % visible.length);
    setAlternate(false);
  }
  return (
    <MotionConfig reducedMotion="user">
      <section id="rack" className="section rack">
        <div className="rack-head">
          <span className="eyebrow center">The collection</span>
          <h2>
            On the <em>rail.</em>
          </h2>
          <div className="chips">
            {filters.map((f) => (
              <button
                key={f}
                aria-pressed={f === filter}
                className={`chip ${f === filter ? "on" : ""}`}
                onClick={() => {
                  select(0);
                  setFilter(f);
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="catalog-rail" aria-label="Product rack">
          {visible.map((p, i) => (
            <motion.button
              key={p.url}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                select(i);
                dialog.current?.showModal();
              }}
            >
              <Photo src={p.image} alt={p.name} />
              <small>{p.group}</small>
              <strong>{p.name}</strong>
              <span>{inr(p.price)}</span>
            </motion.button>
          ))}
        </div>
        <div className="rack-foot">
          <span>{visible.length} pieces</span>
          <span>Swipe or scroll the rail →</span>
        </div>
        <dialog
          ref={dialog}
          className="product-dialog"
          aria-labelledby="piece-title"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") select(index + 1);
            if (e.key === "ArrowLeft") select(index - 1);
          }}
        >
          <div className="product-sheet">
            <Photo src={alternate ? item.detail : item.image} alt={item.name} />
            <div className="sheet-copy">
              <button
                className="sheet-close"
                onClick={() => dialog.current?.close()}
                aria-label="Close product details"
              >
                Close ×
              </button>
              <span className="eyebrow">{item.group}</span>
              <h3 id="piece-title">{item.name}</h3>
              <strong>{inr(item.price)}</strong>
              {item.detail !== item.image && (
                <button
                  className="chip"
                  onClick={() => setAlternate(!alternate)}
                >
                  {alternate ? "Show first photo" : "View second photo"}
                </button>
              )}
              <button
                className="chip"
                aria-pressed={liked.has(item.url)}
                onClick={() => toggleLike(item.url)}
              >
                {liked.has(item.url) ? "♥ Saved" : "♡ Save piece"}
              </button>
              <button
                className="chip"
                onClick={() => add(item.name, item.price)}
              >
                Add to edit bag
              </button>
              <a className="btn btn-maroon" href={item.url}>
                Shop sizes & availability ↗
              </a>
              <div className="sheet-nav">
                <button onClick={() => select(index - 1)}>← Previous</button>
                <button onClick={() => select(index + 1)}>Next →</button>
              </div>
            </div>
          </div>
        </dialog>
      </section>
    </MotionConfig>
  );
}
