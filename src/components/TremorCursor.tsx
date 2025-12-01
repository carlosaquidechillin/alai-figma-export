import { useEffect, useState } from 'react';

export function TremorCursor() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [tremorOffset, setTremorOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Track actual mouse position
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    // Generate random tremor/jitter
    const tremorInterval = setInterval(() => {
      // Random offset between -8px and +8px for realistic hand tremor
      const offsetX = (Math.random() - 0.5) * 16;
      const offsetY = (Math.random() - 0.5) * 16;
      setTremorOffset({ x: offsetX, y: offsetY });
    }, 50); // Update every 50ms for visible jitter

    window.addEventListener('mousemove', handleMouseMove);

    // Hide native cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(tremorInterval);
      document.body.style.cursor = 'auto';
    };
  }, []);

  // Final cursor position with tremor applied
  const displayX = cursorPos.x + tremorOffset.x;
  const displayY = cursorPos.y + tremorOffset.y;

  return (
    <>
      {/* Hide all native cursors */}
      <style dangerouslySetInnerHTML={{
        __html: `
          *, *::before, *::after {
            cursor: none !important;
          }
        `
      }} />

      {/* Custom cursor with tremor */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[99999] transition-none"
        style={{
          transform: `translate(${displayX}px, ${displayY}px)`,
          willChange: 'transform',
        }}
      >
        {/* Cursor pointer */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: 'translate(-2px, -2px)' }}
        >
          {/* White outline */}
          <path
            d="M5.5 3.21V20.8L11.5 14.8L14.5 20.8L16.5 19.8L13.5 13.8L20.5 12.8L5.5 3.21Z"
            fill="white"
            stroke="black"
            strokeWidth="1.5"
          />
          {/* Black cursor */}
          <path
            d="M5.5 3.21V20.8L11.5 14.8L14.5 20.8L16.5 19.8L13.5 13.8L20.5 12.8L5.5 3.21Z"
            fill="black"
          />
        </svg>

        {/* Tremor indicator - subtle dot showing instability */}
        <div
          className="absolute top-0 left-0 w-1 h-1 bg-red-500 rounded-full opacity-60"
          style={{
            transform: `translate(${-tremorOffset.x * 0.5}px, ${-tremorOffset.y * 0.5}px)`,
          }}
        />
      </div>
    </>
  );
}
