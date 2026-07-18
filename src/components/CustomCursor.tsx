import React, { useEffect, useState, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  
  // For smooth trailing effect
  const mousePos = useRef({ x: -100, y: -100 });
  const trailingPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Determine if on a touch device
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const updateTrailingCursor = () => {
      const { x, y } = mousePos.current;
      // Lerp (Linear Interpolation) for smooth follow
      trailingPos.current.x += (x - trailingPos.current.x) * 0.15;
      trailingPos.current.y += (y - trailingPos.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0)`;
      }

      requestAnimationFrame(updateTrailingCursor);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over interactive elements
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    
    // Start animation loop
    const animationFrameId = requestAnimationFrame(updateTrailingCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Small dot (instant) */}
      <div 
        className={`fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${isHovering ? 'opacity-0' : 'opacity-100'}`}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
      {/* Large trailing ring */}
      <div 
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[99] transform -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ease-out border-2 ${
          isHovering 
            ? 'w-16 h-16 bg-cyan-400/20 border-cyan-400 backdrop-blur-sm' 
            : 'w-8 h-8 border-cyan-400/50'
        }`}
        style={{ 
          // Center the ring correctly (transform takes care of the offset but we need margins since translate3d overrides translation)
          marginLeft: isHovering ? '-32px' : '-16px',
          marginTop: isHovering ? '-32px' : '-16px',
        }}
      />
    </>
  );
};

export default CustomCursor;
