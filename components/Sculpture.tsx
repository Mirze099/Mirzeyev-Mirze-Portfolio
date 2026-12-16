"use client";

import { useEffect, useRef } from "react";

const turn = Math.PI * 2;

// A trefoil projected as a stack of circular cross sections.
function drawKnot(canvas: HTMLCanvasElement, tilt: number, spin: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { sin, cos } = Math;
  const rings = [];
  const count = 320;
  for (let i = 0; i < count; i++) {
    const t = (turn * i) / count;
    const x = sin(t) + 2 * sin(2 * t);
    const y = cos(t) - 2 * cos(2 * t);
    const z = -sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t);
    const dy = -sin(t) + 4 * sin(2 * t);
    const dz = -3 * cos(3 * t);
    const length = Math.hypot(dx, dy, dz);
    const depth = y * sin(tilt) + z * cos(tilt);
    rings.push({
      x,
      y: y * cos(tilt) - z * sin(tilt),
      depth,
      angle: Math.atan2(dy * cos(tilt) - dz * sin(tilt), dx),
      ratio: Math.abs(dy * sin(tilt) + dz * cos(tilt)) / length,
    });
  }
  rings.sort((a, b) => a.depth - b.depth);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(canvas.width / 7.8, canvas.width / 7.8);
  ctx.rotate(spin);
  ctx.translate(-0.28, 0.18);
  ctx.lineWidth = 0.017;
  ctx.fillStyle = "rgba(238,244,255,.27)";
  for (const ring of rings) {
    ctx.strokeStyle = "hsl(227 98% " + (51 - 6 * ring.depth) + "%)";
    ctx.beginPath();
    ctx.ellipse(ring.x, ring.y, 0.76 * ring.ratio, 0.76, ring.angle, 0, turn);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let time = 0;
    let last = 0;
    let visible = false;
    let target = 0;
    let offset = 0;

    function animate(now: number) {
      if (!canvas || !visible) return;
      if (now - last > 32 || reduced.matches) {
        time += Math.min(now - last, 50) / 1000;
        last = now;
        offset += (target - offset) * 0.09;
        drawKnot(
          canvas,
          0.12 + 0.11 * Math.sin(time * 0.49) + offset,
          -0.37 + 0.15 * Math.sin(time * 0.38),
        );
      }
      if (!reduced.matches) frame = requestAnimationFrame(animate);
    }
    function restart() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(animate);
    }
    function move(event: PointerEvent) {
      if (canvas) target = (event.offsetX / canvas.clientWidth - 0.5) * 0.34;
    }
    function reset() {
      target = 0;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", restart);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="art" aria-hidden="true">
      <canvas ref={ref} width="1260" height="1260" />
    </div>
  );
}
