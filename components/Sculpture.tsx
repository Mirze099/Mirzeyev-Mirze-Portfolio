"use client";

import { useEffect, useRef } from "react";

export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    import("./cube").then(({ mountCube }) => {
      if (!disposed && ref.current) cleanup = mountCube(ref.current);
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <div className="art" aria-hidden="true">
      <div className="horizon" />
      <div className="orbit" />
      <div className="embers">
        {Array.from({ length: 56 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 41) % 97) + "%",
              top: ((i * 23) % 89) + "%",
              animationDelay: -(i * 0.75) + "s",
              animationDuration: 4 + (i % 6) + "s",
            }}
          />
        ))}
      </div>
      <div className="cube-fallback" />
      <canvas ref={ref} />
    </div>
  );
}
