"use client";

import { ArrowUpRight, Menu, X, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const sections = ["Home", "Work", "About", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const blocks = sections.map((name) => document.getElementById(name.toLowerCase()));
    function scroll() {
      const current = blocks
        .filter((el) => el && el.getBoundingClientRect().top < innerHeight * 0.4)
        .pop();
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(bottom ? "contact" : (current?.id ?? "home"));
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  function toggleMotion() {
    document.documentElement.classList.toggle("paused", !paused);
    setPaused(!paused);
  }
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
          {sections.map((name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              onClick={() => setOpen(false)}
              aria-current={active === name.toLowerCase() ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="motion-toggle"
          onClick={toggleMotion}
          aria-label={paused ? "Play animations" : "Pause animations"}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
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
