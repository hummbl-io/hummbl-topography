import { useEffect, useRef } from "react";
import { CHROMA } from "@/lib/atlas/colors";
import { useTerrainStore } from "@/lib/topography/store";

function colorAt(t: number): [number, number, number] {
  const x = Math.max(0, Math.min(0.999, t)) * (CHROMA.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = hex(CHROMA[i] ?? CHROMA[0]!);
  const b = hex(CHROMA[i + 1] ?? a);
  return [
    Math.round(a[0] + (b[0] - a[0]) * f),
    Math.round(a[1] + (b[1] - a[1]) * f),
    Math.round(a[2] + (b[2] - a[2]) * f),
  ];
}

function hex(c: string): [number, number, number] {
  const n = Number.parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toScreen(u: number, v: number, w: number, h: number): [number, number] {
  return [u * w, (1 - v) * h];
}

export function Terrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const field = useTerrainStore((s) => s.field);
  const shade = useTerrainStore((s) => s.shade);
  const contours = useTerrainStore((s) => s.contours);
  const marks = useTerrainStore((s) => s.marks);
  const selectedId = useTerrainStore((s) => s.selectedId);
  const hoverId = useTerrainStore((s) => s.hoverId);
  const select = useTerrainStore((s) => s.select);
  const hover = useTerrainStore((s) => s.hover);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const img = ctx.createImageData(field.width, field.height);
      const span = field.zMax - field.zMin || 1;
      for (let i = 0; i < field.values.length; i += 1) {
        const t = (field.values[i]! - field.zMin) / span;
        const [r, g, b] = colorAt(t);
        const s = shade[i] ?? 1;
        const o = i * 4;
        img.data[o] = Math.round(r * s);
        img.data[o + 1] = Math.round(g * s);
        img.data[o + 2] = Math.round(b * s);
        img.data[o + 3] = 255;
      }
      const tmp = document.createElement("canvas");
      tmp.width = field.width;
      tmp.height = field.height;
      const tctx = tmp.getContext("2d");
      if (!tctx) return;
      tctx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(tmp, 0, h, w, -h);

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(236,236,228,0.22)";
      for (const band of contours) {
        ctx.beginPath();
        for (const line of band.lines) {
          const a = line[0];
          const b = line[1];
          if (!a || !b) continue;
          const [x0, y0] = toScreen(a.u, a.v, w, h);
          const [x1, y1] = toScreen(b.u, b.v, w, h);
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
        }
        ctx.stroke();
      }

      for (const m of marks) {
        const [x, y] = toScreen(m.projected.u, m.projected.v, w, h);
        const on = m.id === selectedId;
        const over = m.id === hoverId;
        const observed = m.provenance.status === "observed";
        ctx.beginPath();
        ctx.arc(x, y, observed ? 6.5 : on ? 5.5 : over ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = observed
          ? "#8fafa0"
          : on
            ? "#ecece4"
            : over
              ? "#d5ebe2"
              : "rgba(236,236,228,0.72)";
        ctx.fill();
        if (observed) {
          ctx.strokeStyle = "#ecece4";
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
        if (on || over || observed) {
          ctx.font = "500 12px Figtree, sans-serif";
          ctx.fillStyle = "#ecece4";
          ctx.fillText(m.name, x + 8, y + 4);
        }
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [field, shade, contours, marks, selectedId, hoverId]);

  function pick(ev: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const u = (ev.clientX - rect.left) / rect.width;
    const v = 1 - (ev.clientY - rect.top) / rect.height;
    let best: { id: string; d2: number } | null = null;
    for (const m of marks) {
      const du = m.projected.u - u;
      const dv = m.projected.v - v;
      const d2 = du * du + dv * dv;
      if (!best || d2 < best.d2) best = { id: m.id, d2 };
    }
    if (best && best.d2 < 0.0018) {
      if (ev.type === "mousemove") hover(best.id);
      else select(best.id === selectedId ? null : best.id);
    } else if (ev.type === "mousemove") {
      hover(null);
    } else {
      select(null);
    }
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      onClick={pick}
      onMouseMove={pick}
      onMouseLeave={() => hover(null)}
    />
  );
}
