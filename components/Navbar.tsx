"use client";
import { useEffect, useState, useRef } from "react";
import { products } from "@/lib/catalog";
import { inr } from "@/lib/data";
import { useBag } from "./store";
import { ArrowR, Bag, Heart, Lotus } from "./Icons";

const links = [
  ["home", "Home"],
  ["look", "Try the Look"],
  ["silk", "Pick a Piece"],
  ["rack", "The Rack"],
  ["muse", "The Muse"],
  ["bridal", "Sarees"],
  ["weave", "The Weave"],
] as const;

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <a
      href="#home"
      className={`logo ${light ? "light" : ""}`}
      aria-label="Aadai Alankara home"
    >
      <Lotus size={24} />
      <span className="logo-word">Aadai Alankara</span>
      <span className="logo-sub">ETHNIC WEAR</span>
    </a>
  );
}

export default function Navbar() {
  const { count, liked, lines, total } = useBag();
  const [panel, setPanel] = useState<"Menu" | "Bag" | "Wishlist">("Menu");
  const dialog = useRef<HTMLDialogElement>(null);
  const show = (panel: "Menu" | "Bag" | "Wishlist") => {
    setPanel(panel);
    dialog.current?.showModal();
  };
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = "home";
      for (const [id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4)
          cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <Logo />
      <nav className="nav-links">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-right">
        <button
          className="menu-trigger nav-icon"
          aria-label="Menu"
          onClick={() => show("Menu")}
        >
          ☰
        </button>
        <button
          className="nav-icon"
          aria-label="Wishlist"
          onClick={() => show("Wishlist")}
        >
          <Heart size={16} />
          {liked.size > 0 && <i className="badge">{liked.size}</i>}
        </button>
        <button
          className={`nav-icon ${bump ? "bump" : ""}`}
          aria-label="Bag"
          onClick={() => show("Bag")}
        >
          <Bag size={16} />
          {count > 0 && <i className="badge">{count}</i>}
        </button>
        <a className="btn btn-maroon nav-cta" href="https://aadaialankara.com/">
          Visit the Store
          <span className="btn-dot">
            <ArrowR size={14} />
          </span>
        </a>
      </div>
      <dialog
        ref={dialog}
        className="product-dialog edit-dialog"
        aria-labelledby="edit-panel-title"
      >
        <button
          className="sheet-close"
          aria-label="Close panel"
          onClick={() => dialog.current?.close()}
        >
          Close ×
        </button>
        <h2 id="edit-panel-title">
          {panel === "Bag" ? "Your edit bag" : panel}
        </h2>
        {panel === "Menu" &&
          links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => dialog.current?.close()}>
              {label}
            </a>
          ))}
        {panel === "Wishlist" &&
          (liked.size ? (
            products
              .filter((p) => liked.has(p.url))
              .map((p) => (
                <a key={p.url} href={p.url}>
                  {p.name} ↗
                </a>
              ))
          ) : (
            <p>Save a piece with the heart to find it here.</p>
          ))}
        {panel === "Bag" &&
          (count ? (
            <>
              {lines.map((l, i) => (
                <p key={i}>
                  {l.name} · {inr(l.price)}
                </p>
              ))}
              <strong>Total · {inr(total)}</strong>
              <p>
                Your edit is a shortlist. Choose sizes and check out on the
                official store.
              </p>
              <a href="https://aadaialankara.com/">Visit the store ↗</a>
            </>
          ) : (
            <p>Your edit bag is empty.</p>
          ))}
      </dialog>
    </header>
  );
}
