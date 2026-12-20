import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const trailing = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('reticle-enabled');

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="button"], input, textarea, [data-focus-target]');
      setIsHovering(Boolean(interactive));
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => setVisible(false);

    const tick = () => {
      trailing.current.x += (mouse.current.x - trailing.current.x) * 0.16;
      trailing.current.y += (mouse.current.y - trailing.current.y) * 0.16;
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${trailing.current.x}px, ${trailing.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('reticle-enabled');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  const size = isPressed ? 26 : isHovering ? 46 : 30;
  const cornerColor = isHovering ? 'border-earth-cyan' : 'border-galaxy-violet/80';

  return (
    <>
      {/* Center precision dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[120] -ml-1 -mt-1 w-2 h-2 rounded-full transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${isHovering ? 'bg-earth-cyan shadow-[0_0_10px_#38bdf8]' : 'bg-white'}`}
      />

      {/* Viewfinder corner-bracket reticle matching the template's CLICK TO OPEN motif */}
      <div
        ref={reticleRef}
        className={`fixed top-0 left-0 pointer-events-none z-[119] transition-[width,height,margin,opacity] duration-150 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          marginLeft: `${-size / 2}px`,
          marginTop: `${-size / 2}px`,
        }}
      >
        <span className={`absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 transition-colors duration-150 ${cornerColor}`} />
        <span className={`absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 transition-colors duration-150 ${cornerColor}`} />
        <span className={`absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 transition-colors duration-150 ${cornerColor}`} />
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 transition-colors duration-150 ${cornerColor}`} />
      </div>
    </>
  );
};

export default CustomCursor;
