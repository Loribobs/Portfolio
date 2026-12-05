"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

  // Logo goes to the homepage; if you're already there it scrolls back to the top
  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    close();
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) history.replaceState(null, "", "/");
    }
  };

  return (
    <header className={`nav ${open ? "is-open" : ""}`}>
      <div className="nav-bar">
        <Link className="nav-logo" href="/" onClick={goHome}>
          {nav.logo}
        </Link>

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
