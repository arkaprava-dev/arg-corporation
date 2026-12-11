import React, { useEffect, useRef } from 'react';

interface ArchitecturalCanvasProps {
  className?: string;
  density?: 'hero' | 'subtle';
}

/**
 * Precision obsidian-graphite coordinate grid with restrained optical signal traces.
 * Runs cleanly at 60fps on 2D canvas without heavy WebGL shader overhead.
 */
export const ArchitecturalCanvas: React.FC<ArchitecturalCanvasProps> = ({
  className = '',
  density = 'hero'
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    interface Pulse {
      x: number;
      y: number;
      vx: number;
      vy: number;
      length: number;
      alpha: number;
    }

    const pulses: Pulse[] = [];
    const pulseCount = density === 'hero' ? 14 : 7;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const gridStep = 72;

    const initPulses = () => {
      pulses.length = 0;
      for (let i = 0; i < pulseCount; i++) {
        const horizontal = i % 2 === 0;
        pulses.push({
          x: Math.floor((Math.random() * width) / gridStep) * gridStep,
          y: Math.floor((Math.random() * height) / gridStep) * gridStep,
          vx: horizontal ? (Math.random() > 0.5 ? 0.55 : -0.55) : 0,
          vy: horizontal ? 0 : Math.random() > 0.5 ? 0.45 : -0.45,
          length: 60 + Math.random() * 90,
          alpha: 0.14 + Math.random() * 0.22
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural meridian lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)';
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }

      // Optical data traces along grid lines
      for (const p of pulses) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -120) p.x = width + 80;
          if (p.x > width + 120) p.x = -80;
          if (p.y < -120) p.y = height + 80;
          if (p.y > height + 120) p.y = -80;
        }

        const grad = ctx.createLinearGradient(
          p.x,
          p.y,
          p.x - Math.sign(p.vx) * p.length,
          p.y - Math.sign(p.vy) * p.length
        );
        grad.addColorStop(0, `rgba(59, 130, 246, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(
          p.x - Math.sign(p.vx) * p.length,
          p.y - Math.sign(p.vy) * p.length
        );
        ctx.stroke();

        ctx.fillStyle = `rgba(191, 219, 254, ${p.alpha * 1.15})`;
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    initPulses();
    draw();

    const handleResize = () => {
      resize();
      initPulses();
      if (prefersReduced) draw();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full ${className}`}
    />
  );
};
