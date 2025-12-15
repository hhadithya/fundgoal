'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const LoadingAnimation = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dotRef1 = useRef<HTMLDivElement>(null);
  const dotRef2 = useRef<HTMLDivElement>(null);
  const dotRef3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    // Simple dot pulse animation
    timeline
      .fromTo(
        [dotRef1.current, dotRef2.current, dotRef3.current],
        { opacity: 0.3, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.6,
          stagger: 0.15,
          repeat: 2,
          yoyo: true,
          ease: 'power1.inOut'
        }
      )
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.4 },
        '+=0.2'
      )
      .set(overlayRef.current, { display: 'none' });
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-[#0a0a0a] z-50 flex items-center justify-center"
    >
      <div className="flex gap-3">
        <div 
          ref={dotRef1}
          className="w-3 h-3 rounded-full bg-blue-400"
        />
        <div 
          ref={dotRef2}
          className="w-3 h-3 rounded-full bg-cyan-400"
        />
        <div 
          ref={dotRef3}
          className="w-3 h-3 rounded-full bg-indigo-400"
        />
      </div>
    </div>
  );
};

export default LoadingAnimation;
