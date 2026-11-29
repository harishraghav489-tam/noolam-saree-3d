"use client";
import { useState } from "react";
import { products } from "@/lib/catalog";
import { inr } from "@/lib/data";
import Photo from "./Photo";
import { useBag } from "./store";
import { ArrowL, ArrowR, Heart } from "./Icons";

const bridal = products.filter((p) => p.group === "Sarees");
const N = bridal.length;
const wrap = (o: number) => ((((o + N / 2) % N) + N) % N) - N / 2;
const mod = (i: number) => ((i % N) + N) % N;

export default function Bridal() {
  const { add, liked, toggleLike } = useBag();
  const [pos, setPos] = useState(3);
  const active = mod(pos);
  const b = bridal[active];
  const price = b.price;
  return (
    <section id="bridal" className="section bridal">
      <div className="rack-head" data-reveal>
        <span className="eyebrow center">The occasion edit</span>
        <h2>
          The Saree <span className="maroon">Collection</span>
        </h2>
      </div>
      <div className="bridal-arc" data-reveal>
        {bridal.map((c, i) => {
          const k = wrap(i - pos);
          const a = Math.abs(k);
          return (
            <div
              key={c.url}
              className={`bridal-card ${k === 0 ? "centre" : ""}`}
              style={{
                transform: `translateX(calc(-50% + ${k * 162}px)) translateY(${a * a * 9 + a * 18}px) rotate(${k * 8}deg) scale(${1 - a * 0.08})`,
                opacity: a > 3.4 ? 0 : 1 - a * 0.14,
                zIndex: 20 - a,
              }}
              onClick={() => setPos((p) => p + k)}
            >
              <Photo src={c.image} alt={c.name} />
            </div>
          );
        })}
      </div>
      <div className="bridal-info" key={active}>
        <h3>{b.name}</h3>
        <small>
          <a href={b.url}>Shop this saree ↗</a>
        </small>
        <span className="gold-price">{inr(price)}</span>
      </div>
      <div className="bridal-ctrls">
        <button
          className="circle-btn"
          onClick={() => setPos((p) => p - 1)}
          aria-label="Previous"
        >
          <ArrowL size={16} />
        </button>
        <button className="btn btn-maroon" onClick={() => add(b.name, price)}>
          Add to cart
        </button>
        <button
          className={`circle-btn sm ${liked.has(b.url) ? "on" : ""}`}
          onClick={() => toggleLike(b.url)}
          aria-label="Wishlist"
        >
          <Heart size={14} filled={liked.has(b.url)} />
        </button>
        <button
          className="circle-btn"
          onClick={() => setPos((p) => p + 1)}
          aria-label="Next"
        >
          <ArrowR size={16} />
        </button>
      </div>
    </section>
  );
}
