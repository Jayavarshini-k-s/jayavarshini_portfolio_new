import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  depth: number;
  hue: 'cyan' | 'violet' | 'white';
}

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
  active: boolean;
  delay: number;
}

const MeshGradient: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const stars: Star[] = [];
    const starCount = Math.min(110, Math.floor((width * height) / 14000));

    const initStars = () => {
      stars.length = 0;
      const hues: Star['hue'][] = ['cyan', 'violet', 'white', 'white', 'cyan'];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.65 + 0.35,
          alpha: Math.random() * 0.65 + 0.2,
          twinkleSpeed: Math.random() * 0.018 + 0.005,
          twinkleOffset: Math.random() * Math.PI * 2,
          depth: Math.random() * 0.55 + 0.15,
          hue: hues[Math.floor(Math.random() * hues.length)],
        });
      }
    };

    const meteors: Meteor[] = Array.from({ length: 2 }, (_, idx) => ({
      x: 0,
      y: 0,
      length: 90 + Math.random() * 80,
      speed: 7 + Math.random() * 4,
      alpha: 0,
      active: false,
      delay: 140 + idx * 240,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / width - 0.5) * 24;
      pointerY = (e.clientY / height - 0.5) * 18;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frame = 0;

    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      smoothPointerX += (pointerX - smoothPointerX) * 0.04;
      smoothPointerY += (pointerY - smoothPointerY) * 0.04;

      // Multi-depth drifting starfield
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(frame * star.twinkleSpeed + star.twinkleOffset);
        const offsetX = star.x - smoothPointerX * star.depth;
        const rawY = star.y - scrollY * 0.08 * star.depth - smoothPointerY * star.depth;
        const offsetY = ((rawY % height) + height) % height;

        const color =
          star.hue === 'cyan'
            ? `rgba(125, 211, 252, ${star.alpha * twinkle})`
            : star.hue === 'violet'
            ? `rgba(216, 180, 254, ${star.alpha * twinkle})`
            : `rgba(248, 250, 252, ${star.alpha * twinkle})`;

        ctx.beginPath();
        ctx.arc(offsetX, offsetY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      // Occasional rose-pink diagonal meteors echoing the template
      if (!prefersReducedMotion) {
        for (const m of meteors) {
          if (!m.active) {
            m.delay--;
            if (m.delay <= 0) {
              m.active = true;
              m.x = width * (0.45 + Math.random() * 0.65);
              m.y = -30 + Math.random() * (height * 0.25);
              m.alpha = 0.85;
            }
            continue;
          }

          m.x -= m.speed;
          m.y += m.speed * 0.58;
          m.alpha -= 0.012;

          if (m.alpha <= 0 || m.x < -m.length || m.y > height + m.length) {
            m.active = false;
            m.delay = 260 + Math.random() * 340;
            continue;
          }

          const grad = ctx.createLinearGradient(
            m.x,
            m.y,
            m.x + m.length,
            m.y - m.length * 0.58
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
          grad.addColorStop(0.3, `rgba(244, 114, 182, ${m.alpha * 0.7})`);
          grad.addColorStop(1, 'rgba(192, 132, 252, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x + m.length, m.y - m.length * 0.58);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-2] overflow-hidden pointer-events-none bg-[#0b0618]">
      {/* Deep template-matched cosmic nebula field */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 15% 18%, rgba(107, 33, 168, 0.24), transparent 65%), radial-gradient(ellipse 75% 55% at 88% 35%, rgba(14, 116, 144, 0.18), transparent 65%), radial-gradient(ellipse 70% 50% at 50% 95%, rgba(56, 189, 248, 0.14), transparent 70%), linear-gradient(180deg, #100724 0%, #0b0618 45%, #070d20 100%)',
        }}
      />
      {/* Interactive parallax starfield + meteors */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-90" />
    </div>
  );
};

export default MeshGradient;
