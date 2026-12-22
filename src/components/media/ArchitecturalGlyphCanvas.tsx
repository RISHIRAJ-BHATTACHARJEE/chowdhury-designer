'use client';

import { useEffect, useRef, useState } from 'react';

interface ArchitecturalGlyphCanvasProps {
  src: string;
  alt: string;
  className?: string;
}

const CHARS = ' .·:+|─┼▪';

export function ArchitecturalGlyphCanvas({
  src,
  alt,
  className = 'h-full w-full',
}: ArchitecturalGlyphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let observer: IntersectionObserver | null = null;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(240, Math.floor(rect.width || 420));
      const height = Math.max(320, Math.floor(rect.height || 540));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cell = 8;
      const cols = Math.floor(width / cell);
      const rows = Math.floor(height / cell);

      const sample = document.createElement('canvas');
      sample.width = cols;
      sample.height = rows;
      const sampler = sample.getContext('2d', { willReadFrequently: true });
      if (!sampler) return;

      // Cover-fit image into cols x rows
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = cols / rows;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (imgAspect > boxAspect) {
        sw = img.naturalHeight * boxAspect;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / boxAspect;
        sy = (img.naturalHeight - sh) / 2;
      }
      sampler.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const pixels = sampler.getImageData(0, 0, cols, rows).data;

      // Pre-bake glyph atlas in Champagne (#B69A70) & Ivory (#F5F1E8)
      const atlas = document.createElement('canvas');
      atlas.width = cell * CHARS.length;
      atlas.height = cell;
      const pen = atlas.getContext('2d');
      if (!pen) return;
      pen.font = `500 ${cell + 1}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      pen.textAlign = 'center';
      pen.textBaseline = 'middle';
      pen.fillStyle = '#B69A70';
      [...CHARS].forEach((ch, idx) => {
        pen.fillText(ch, idx * cell + cell / 2, cell / 2);
      });

      const cells: Array<{ x: number; y: number; light: number; seed: number }> = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const light =
            (0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]) / 255;
          if (light >= 0.08) {
            cells.push({ x, y, light, seed: Math.random() });
          }
        }
      }

      const draw = (step: number) => {
        ctx.fillStyle = '#151513';
        ctx.fillRect(0, 0, width, height);
        for (const c of cells) {
          const jitter = !reducedMotion && Math.sin(c.seed * 999 + step * 0.6) > 0.92 ? 1 : 0;
          const pick = Math.min(CHARS.length - 1, Math.floor(c.light * CHARS.length) + jitter);
          ctx.globalAlpha = 0.35 + c.light * 0.65;
          ctx.drawImage(atlas, pick * cell, 0, cell, cell, c.x * cell, c.y * cell, cell, cell);
        }
        ctx.globalAlpha = 1;
      };

      setReady(true);
      draw(0);

      if (reducedMotion) return;

      let visible = true;
      let last = 0;
      let step = 0;
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      observer.observe(canvas);

      const loop = (now: number) => {
        rafId = requestAnimationFrame(loop);
        if (!visible || now - last < 125) return; // 8 fps subtle drafting shimmer
        last = now;
        draw(++step);
      };
      rafId = requestAnimationFrame(loop);
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [src]);

  return (
    <div className={`relative bg-charcoal ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`h-full w-full transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
