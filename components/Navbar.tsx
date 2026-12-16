"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="container bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true" />
          Mirze<span>.dev</span>
        </a>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Main">
          <a href="#work" onClick={() => setOpen(false)}>
            Work
          </a>
          <a href="#about" onClick={() => setOpen(false)}>
            About
          </a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>
        <a
          className="talk button"
          href="https://wa.me/994503765575"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Let’s talk <ArrowUpRight size={17} />
        </a>
        <button
          type="button"
          className="menu"
          aria-label="Toggle navigation"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
