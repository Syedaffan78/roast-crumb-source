import { useEffect, useRef } from "react";
import type { PageRoute } from "../lib/cart";

interface CoffeeStoryBackgroundProps {
  currentPage: PageRoute;
}

/**
 * Pre-renders photorealistic shaded 3D coffee bean & glossy liquid espresso droplet
 * sprites onto tiny offscreen canvases once on mount. During scroll, blits sprites
 * with drawImage() in <0.25ms/frame and sleeps completely when scroll settles (zero idle CPU).
 */
function createBeanSprite(size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const cx = size / 2;
  const cy = size / 2;
  const rx = size * 0.36;
  const ry = size * 0.25;

  ctx.save();
  ctx.translate(cx, cy);

  // Soft warm ambient shadow
  ctx.fillStyle = "rgba(43, 27, 23, 0.10)";
  ctx.beginPath();
  ctx.ellipse(2, 3, rx * 1.02, ry * 1.02, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3D Roasted Arabica body gradient
  const bodyGrad = ctx.createRadialGradient(
    -rx * 0.3,
    -ry * 0.35,
    ry * 0.1,
    0,
    0,
    rx * 1.1
  );
  bodyGrad.addColorStop(0, "#7a4930");
  bodyGrad.addColorStop(0.45, "#46261a");
  bodyGrad.addColorStop(0.85, "#2b1b17");
  bodyGrad.addColorStop(1, "#1c100d");

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Specular roast oil sheen
  const sheenGrad = ctx.createLinearGradient(-rx * 0.6, -ry * 0.8, rx * 0.2, 0);
  sheenGrad.addColorStop(0, "rgba(250, 244, 235, 0.28)");
  sheenGrad.addColorStop(1, "rgba(250, 244, 235, 0)");
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.ellipse(-rx * 0.12, -ry * 0.28, rx * 0.58, ry * 0.34, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Signature S-curve center crease
  ctx.strokeStyle = "#170c09";
  ctx.lineWidth = Math.max(1.5, size * 0.038);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-rx * 0.82, ry * 0.08);
  ctx.bezierCurveTo(
    -rx * 0.25,
    -ry * 0.32,
    rx * 0.25,
    ry * 0.32,
    rx * 0.82,
    -ry * 0.08
  );
  ctx.stroke();

  // Warm chaff highlight inside crease
  ctx.strokeStyle = "rgba(217, 166, 115, 0.38)";
  ctx.lineWidth = Math.max(0.8, size * 0.016);
  ctx.beginPath();
  ctx.moveTo(-rx * 0.76, ry * 0.11);
  ctx.bezierCurveTo(
    -rx * 0.25,
    -ry * 0.26,
    rx * 0.25,
    ry * 0.36,
    rx * 0.76,
    -ry * 0.04
  );
  ctx.stroke();

  ctx.restore();
  return canvas;
}

function createDropletSprite(size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = Math.round(size * 1.35);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const cx = size / 2;
  const cy = size * 0.76;
  const r = size * 0.34;

  ctx.save();
  // Teardrop silhouette
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.12);
  ctx.bezierCurveTo(
    cx + r * 0.95,
    cy - r * 0.55,
    cx + r * 1.08,
    cy + r * 0.85,
    cx,
    cy + r * 0.95
  );
  ctx.bezierCurveTo(
    cx - r * 1.08,
    cy + r * 0.85,
    cx - r * 0.95,
    cy - r * 0.55,
    cx,
    size * 0.12
  );
  ctx.closePath();

  // Subsurface amber-crema to dark espresso gradient
  const dropGrad = ctx.createRadialGradient(
    cx - r * 0.22,
    cy - r * 0.2,
    r * 0.08,
    cx,
    cy,
    r * 1.15
  );
  dropGrad.addColorStop(0, "#d99252");
  dropGrad.addColorStop(0.38, "#8c3b1e");
  dropGrad.addColorStop(0.78, "#381c14");
  dropGrad.addColorStop(1, "#23120e");
  ctx.fillStyle = dropGrad;
  ctx.fill();

  // Crisp liquid catchlight
  ctx.fillStyle = "rgba(255, 250, 242, 0.62)";
  ctx.beginPath();
  ctx.ellipse(
    cx - r * 0.32,
    cy - r * 0.18,
    r * 0.14,
    r * 0.28,
    -0.25,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.restore();
  return canvas;
}

interface StoryParticle {
  xNorm: number; // 0..1 horizontal anchor
  yWorld: number; // normalized vertical world offset 0..1
  depth: number; // 0.4..1.15 parallax factor
  rotation: number;
  rotSpeed: number;
  kind: "bean" | "drop";
  swayAmp: number;
  swayPhase: number;
}

export default function CoffeeStoryBackground({
  currentPage,
}: CoffeeStoryBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const beanSprite = createBeanSprite(Math.round(44 * dpr));
    const dropSprite = createDropletSprite(Math.round(34 * dpr));

    const count = isMobile ? 8 : 16;
    const particles: StoryParticle[] = Array.from({ length: count }, (_, i) => {
      // Keep particles predominantly near left & right editorial margins so text stays 100% legible
      const onRight = i % 2 === 0;
      const marginBand = onRight
        ? 0.84 + ((i * 37) % 13) * 0.01
        : 0.03 + ((i * 29) % 13) * 0.01;
      return {
        xNorm: marginBand,
        yWorld: (i / count + ((i * 17) % 10) * 0.012) % 1,
        depth: 0.55 + ((i * 23) % 6) * 0.11,
        rotation: ((i * 53) % 360) * (Math.PI / 180),
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.8 + (i % 4) * 0.35),
        kind: i % 3 === 0 ? "drop" : "bean",
        swayAmp: 10 + (i % 4) * 6,
        swayPhase: i * 1.1,
      };
    });

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let docMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      docMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let targetScroll = window.scrollY;
    let smoothScroll = window.scrollY;
    let rafId: number | null = null;

    const updateStageBadge = (progress: number) => {
      if (!stageLabelRef.current) return;
      let nextText = "01 · ORIGIN & HARVEST";
      if (progress >= 0.72) {
        nextText = "04 · VELVET CREMA CUP";
      } else if (progress >= 0.42) {
        nextText = "03 · 9-BAR EXTRACTION";
      } else if (progress >= 0.18) {
        nextText = "02 · SMALL-BATCH ROAST";
      }
      if (stageLabelRef.current.textContent !== nextText) {
        stageLabelRef.current.textContent = nextText;
      }
    };

    const renderFrame = () => {
      const delta = targetScroll - smoothScroll;
      smoothScroll += delta * 0.14;
      const velocity = Math.max(-45, Math.min(45, delta * 0.14));

      docMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      );
      const progress = Math.max(0, Math.min(1, smoothScroll / docMaxScroll));
      updateStageBadge(progress);

      ctx.clearRect(0, 0, vw, vh);

      // 1. Subtle continuous golden-crema story thread winding down the right editorial margin
      if (!isMobile) {
        const spineX = vw - 38;
        ctx.save();
        ctx.strokeStyle = "rgba(184, 41, 47, 0.10)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let y = 0; y <= vh; y += 24) {
          const wave =
            Math.sin((y + smoothScroll * 0.45) * 0.012) * 9 +
            Math.cos((y - smoothScroll * 0.2) * 0.006) * 4;
          if (y === 0) ctx.moveTo(spineX + wave, y);
          else ctx.lineTo(spineX + wave, y);
        }
        ctx.stroke();

        // Active falling liquid espresso bead along the story spine
        const beadY = 110 + progress * (vh - 190);
        const beadWave =
          Math.sin((beadY + smoothScroll * 0.45) * 0.012) * 9 +
          Math.cos((beadY - smoothScroll * 0.2) * 0.006) * 4;

        ctx.strokeStyle = "rgba(184, 41, 47, 0.42)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(spineX + beadWave, Math.max(80, beadY - 46));
        ctx.lineTo(spineX + beadWave, beadY);
        ctx.stroke();

        ctx.drawImage(
          dropSprite,
          spineX + beadWave - 10,
          beadY - 12,
          20,
          27
        );
        ctx.restore();
      }

      // 2. Scroll-driven 3D beans & falling espresso droplets
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // As user scrolls down past 35%, more beans morph into falling liquid espresso droplets
        const useDrop =
          p.kind === "drop" || (progress > 0.36 && i % 2 === 1);

        const travel = (smoothScroll * 0.00048 * p.depth + p.yWorld) % 1;
        const wrappedY = travel < 0 ? travel + 1 : travel;
        // Falling downward as you scroll!
        const y = wrappedY * (vh + 120) - 60;
        const x =
          p.xNorm * vw +
          Math.sin(smoothScroll * 0.003 * p.depth + p.swayPhase) * p.swayAmp;

        const alpha = isMobile ? 0.22 : 0.34 * Math.min(1, p.depth);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);

        if (useDrop) {
          // Stretch droplet realistically with scroll velocity (surface tension)
          const stretch = 1 + Math.min(0.38, Math.abs(velocity) * 0.012);
          const tilt = velocity * 0.004;
          ctx.rotate(tilt);
          ctx.scale(1 / Math.sqrt(stretch), stretch);
          const w = 24 * p.depth;
          const h = 32 * p.depth;
          ctx.drawImage(dropSprite, -w / 2, -h / 2, w, h);
        } else {
          const angle =
            p.rotation + smoothScroll * 0.0028 * p.rotSpeed;
          ctx.rotate(angle);
          const s = 32 * p.depth;
          ctx.drawImage(beanSprite, -s / 2, -s / 2, s, s);
        }
        ctx.restore();
      }

      if (!prefersReducedMotion && Math.abs(targetScroll - smoothScroll) > 0.12) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    };

    const wakeUp = () => {
      targetScroll = window.scrollY;
      if (rafId === null && !prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    // Render initial static state immediately
    renderFrame();

    window.addEventListener("scroll", wakeUp, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    // Refresh height once images settle
    const settleTimer = window.setTimeout(() => {
      resize();
      wakeUp();
    }, 350);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", wakeUp);
      window.removeEventListener("resize", resize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [currentPage]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
      />
      {/* Subtle Desktop Scroll Story Telemetry */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-6 right-5 z-[20] hidden items-center gap-2 rounded-full border border-[#d9c9ba]/80 bg-[#faf4eb]/92 px-3.5 py-1.5 shadow-[0_6px_20px_rgba(43,27,23,0.06)] xl:flex"
      >
        <span className="size-2 rounded-full bg-[#b8292f]" />
        <span
          ref={stageLabelRef}
          className="font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.08em] text-[#755d54]"
        >
          01 · ORIGIN &amp; HARVEST
        </span>
      </div>
    </>
  );
}
