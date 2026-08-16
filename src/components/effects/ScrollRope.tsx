import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";

export function ScrollRope() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let time = 0;
    let running = true;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#7cf3a0";

    const draw = () => {
      if (!running) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      const ropeHeight = 96 + progress * (height - 120);
      const color = accent();
      const center = width * 0.58;
      const strandCount = 6;

      for (let s = 0; s < strandCount; s++) {
        const spread = (s - (strandCount - 1) / 2) * 1.8;
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.18 + s * 0.07;
        ctx.lineWidth = s === 2 || s === 3 ? 1.5 : 0.65;
        ctx.lineCap = "round";
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;

        for (let y = 8; y <= ropeHeight; y += 3) {
          const p = y / height;
          const wave =
            Math.sin(p * 14 + time * 0.9 + s * 0.55) * 6.5 +
            Math.sin(p * 4.2 + time * 0.35 + s) * 3.5;
          const x = center + spread + wave;
          if (y <= 11) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.55;
      for (let y = 70; y < ropeHeight - 40; y += 92) {
        const p = y / height;
        const base =
          center +
          Math.sin(p * 14 + time * 0.9) * 6.5 +
          Math.sin(p * 4.2 + time * 0.35) * 3.5;
        const side = y % 184 === 70 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(base, y);
        ctx.quadraticCurveTo(
          base + side * 18,
          y + 10 + Math.sin(time + y) * 4,
          base + side * 8,
          y + 26,
        );
        ctx.stroke();
      }

      const tipY = ropeHeight;
      const tipX =
        center +
        Math.sin((tipY / height) * 14 + time * 0.9) * 6.5 +
        Math.sin((tipY / height) * 4.2 + time * 0.35) * 3.5;
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      time += reduce ? 0 : 0.018;
      frame = requestAnimationFrame(draw);
    };

    size();
    window.addEventListener("resize", size);
    frame = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-screen w-12 md:block lg:w-16"
    />
  );
}
