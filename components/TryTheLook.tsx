"use client";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/catalog";
import { inr } from "@/lib/data";
import Photo from "./Photo";
import { useBag } from "./store";
import { ArrowL, ArrowR, Cart, Heart, Plus } from "./Icons";

const looks = products.slice(0, 8);
const N = looks.length;
const SPACING = 205;
const wrap = (o: number) => ((((o + N / 2) % N) + N) % N) - N / 2;
const mod = (i: number) => ((i % N) + N) % N;

export default function TryTheLook() {
  const { add, liked, toggleLike } = useBag();
  const [pos, setPos] = useState(0); // "7 of 8 · Ivory Elephant"
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const wheelAcc = useRef(0);
  const stage = useRef<HTMLDivElement>(null);

  const active = mod(Math.round(pos));
  const look = looks[active];
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // keep vertical page scroll
      e.preventDefault();
      wheelAcc.current += e.deltaX;
      if (Math.abs(wheelAcc.current) > 70) {
        const dir = Math.sign(wheelAcc.current);
        wheelAcc.current = 0;
        setPos((p) => Math.round(p) + dir);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, p: pos, moved: false };
    setDragging(true);
    // Keep the tapped portrait as the click target while dragging outside it.
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    setPos(drag.current.p - dx / SPACING);
  };
  const onUp = () => {
    setDragging(false);
    setPos((p) => Math.round(p));
    setTimeout(() => (drag.current = null), 0);
  };

  return (
    <section id="look" className="section look">
      <div className="look-stage-wrap">
        <div className="look-head" data-reveal>
          <span className="eyebrow">Styled head to toe</span>
          <h2>
            Try the <span className="maroon">Look.</span>
          </h2>
          <p className="sub">
            Eight looks, styled head to toe. Tap a look to see the pieces.
          </p>
        </div>
        <div
          ref={stage}
          className={`look-stage ${dragging ? "dragging" : ""}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {looks.map((l, i) => {
            const o = wrap(i - pos);
            const a = Math.abs(o);
            const blur = Math.max(0, a - 1.1) * 4;
            const scale = 1 - Math.min(a, 3) * 0.06;
            const opacity = a > 3.4 ? 0 : 1 - Math.max(0, a - 2) * 0.45;
            return (
              <div
                key={l.url}
                className="look-model"
                style={{
                  transform: `translateX(calc(-50% + ${o * SPACING}px)) scale(${scale})`,
                  filter: blur ? `blur(${blur}px)` : undefined,
                  opacity,
                  zIndex: 20 - Math.round(a * 2),
                }}
                onClick={() =>
                  !drag.current?.moved &&
                  setPos((p) => Math.round(p) + Math.round(o))
                }
              >
                <Photo src={l.image} alt={l.name} />
              </div>
            );
          })}
        </div>
        <div className="look-controls">
          <button
            className="ghost-arrow"
            onClick={() => setPos((p) => Math.round(p) - 1)}
            aria-label="Previous look"
          >
            <ArrowL size={18} />
          </button>
          <span className="look-count">
            {active + 1} of {N} · {look.name}
          </span>
          <span className="look-progress">
            <i
              style={{ width: `${100 / N}%`, left: `${(active * 100) / N}%` }}
            />
          </span>
          <span className="look-hint">✦ Scroll or drag</span>
          <button
            className="ghost-arrow"
            onClick={() => setPos((p) => Math.round(p) + 1)}
            aria-label="Next look"
          >
            <ArrowR size={18} />
          </button>
        </div>
      </div>

      <aside className="look-panel" data-reveal>
        <span className="eyebrow">
          Look {active + 1} / {N}
        </span>
        <h4>{look.name}</h4>
        <Photo
          className="look-detail-photo"
          src={look.detail}
          alt={`Closer look at ${look.name}`}
        />
        <p>
          {look.group} · {inr(look.price)}
        </p>
        <div className="look-actions">
          <button
            className="btn btn-maroon"
            onClick={() => add(look.name, look.price)}
          >
            Add to edit bag <Cart size={15} />
          </button>
          <button
            className="circle-btn"
            aria-label="Save look"
            aria-pressed={liked.has(look.url)}
            onClick={() => toggleLike(look.url)}
          >
            <Heart size={16} filled={liked.has(look.url)} />
          </button>
        </div>
        <a className="campaign-link" href={look.url}>
          Shop this look ↗
        </a>
      </aside>
    </section>
  );
}
