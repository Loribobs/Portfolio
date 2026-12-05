"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import CopyEmail from "./CopyEmail";

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Freeze the page behind the open mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  // Logo reloads the homepage from the beginning, intro animation included
  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
    e.preventDefault();
    close();
    try { sessionStorage.setItem("loromi-intro", "1"); } catch {}
    window.scrollTo(0, 0);
    window.location.assign("/");
  };

  return (
    <header className={`nav ${open ? "is-open" : ""}`}>
      <div className="nav-bar">
        <a className="nav-logo" href="/" onClick={goHome}>
          {nav.logo}
        </a>

        <nav className="nav-links" aria-label="Primary">
          {nav.links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <CopyEmail className="nav-cta" />

        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="menu-line l1" />
          <span className="menu-line l2" />
        </button>
      </div>

      <div className="menu-sheet" hidden={!open}>
        <nav className="menu-links" aria-label="Mobile">
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
        </nav>
        <CopyEmail className="menu-cta" />
      </div>
    </header>
  );
}
