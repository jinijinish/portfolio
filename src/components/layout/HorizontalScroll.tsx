'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';

interface HorizontalScrollProps {
  children: React.ReactNode;
}

export const HorizontalScroll: React.FC<HorizontalScrollProps> = ({ children }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const panels = React.Children.toArray(children);
  const total = panels.length;

  // Slide to a given index
  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      const clamped = Math.max(0, Math.min(index, total - 1));
      if (clamped === activeIndex) return;
      setIsAnimating(true);
      setActiveIndex(clamped);
      window.setTimeout(() => setIsAnimating(false), 900);
    },
    [activeIndex, isAnimating, total]
  );

  // Map vertical wheel → horizontal panel movement
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let wheelLock = false;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (wheelLock || isAnimating) return;
      // threshold to ignore tiny trackpad jitter
      if (Math.abs(e.deltaY) < 8) return;

      wheelLock = true;
      if (e.deltaY > 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);

      window.setTimeout(() => {
        wheelLock = false;
      }, 850);
    };

    // Touch support (swipe)
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < 50) return;
      if (delta > 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);
    };

    // Keyboard
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goTo(activeIndex + 1);
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') goTo(activeIndex - 1);
    };

    track.addEventListener('wheel', onWheel, { passive: false });
    track.addEventListener('touchstart', onTouchStart, { passive: true });
    track.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);

    return () => {
      track.removeEventListener('wheel', onWheel);
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, goTo, isAnimating]);

  return (
    <div
      ref={trackRef}
      className="relative h-[100svh] w-full overflow-hidden bg-[#150203]"
      aria-roledescription="carousel"
      aria-label="Portfolio sections"
    >
      {/* Horizontal track */}
      <div
        className="flex h-full w-full transition-transform duration-[900ms] will-change-transform"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {panels.map((panel, i) => (
          <div
            key={i}
            className="h-full w-full shrink-0 overflow-hidden"
            aria-hidden={i !== activeIndex}
          >
            {panel}
          </div>
        ))}
      </div>

      {/* Side dot indicators */}
      <div className="pointer-events-none absolute right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 md:flex md:right-[76px]">
        {panels.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to section ${i + 1}`}
            className={`pointer-events-auto h-1.5 w-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex
                ? 'scale-150 bg-[#D9B48F]'
                : 'bg-[#D9B48F]/25 hover:bg-[#D9B48F]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HorizontalScroll;