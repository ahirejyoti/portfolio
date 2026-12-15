import React, { useEffect, useRef } from 'react';

interface ParticleSeamProps {
  /** Element whose left edge marks where notes turn into the finished design. */
  anchorRef: React.RefObject<HTMLElement | null>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
}

const COLORS = ['255, 91, 31', '255, 140, 90', '255, 190, 150', '140, 138, 130'];

/**
 * A thin glowing seam with drifting dots: raw research on the left
 * dissolving into the designed outcome on the right.
 */
export const ParticleSeam: React.FC<ParticleSeamProps> = ({ anchorRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let seamX = 0;
    let frame = 0;
    let running = false;
    const particles: Particle[] = [];

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seamX = anchorRef.current ? anchorRef.current.offsetLeft : width * 0.46;
    };

    const spawn = (): Particle => {
      const spread = Math.random() < 0.7 ? Math.random() * 18 : Math.random() * 70;
      return {
        x: seamX - spread,
        y: Math.random() * height,
        vx: 0.15 + Math.random() * 0.55,
        vy: (Math.random() - 0.5) * 0.12,
        life: 1,
        decay: 0.004 + Math.random() * 0.01,
        size: Math.random() < 0.8 ? 1.5 : 2.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    };

    const drawSeam = () => {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, 'rgba(255, 91, 31, 0)');
      grad.addColorStop(0.25, 'rgba(255, 91, 31, 0.9)');
      grad.addColorStop(0.75, 'rgba(255, 91, 31, 0.9)');
      grad.addColorStop(1, 'rgba(255, 91, 31, 0)');
      ctx.save();
      ctx.shadowColor = 'rgba(255, 91, 31, 0.8)';
      ctx.shadowBlur = 22;
      ctx.fillStyle = grad;
      ctx.fillRect(seamX - 1.5, 0, 3, height);
      ctx.fillRect(seamX - 1.5, 0, 3, height);
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      drawSeam();
      for (const p of particles) {
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(p.life, 0) * 0.9})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    };

    const step = () => {
      const target = Math.round(height * 1.8);
      for (let i = 0; i < 10 && particles.length < target; i++) particles.push(spawn());
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) particles.splice(i, 1);
      }
      render();
      if (running) frame = requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    measure();

    if (reduceMotion) {
      // One still frame for people who prefer less motion.
      for (let i = 0; i < height * 0.7; i++) {
        const p = spawn();
        p.x += Math.random() * 40;
        p.life = Math.random();
        particles.push(p);
      }
      render();
    }

    const resize = new ResizeObserver(() => {
      measure();
      if (reduceMotion) render();
    });
    resize.observe(host);

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });
    visibility.observe(host);

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
    };
  }, [anchorRef]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
};
