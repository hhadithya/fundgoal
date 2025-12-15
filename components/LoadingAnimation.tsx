'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const LoadingAnimation = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    timeline
      .fromTo(
        logoRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: 'back.out(1.7)' }
      )
      .fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.3'
      )
      .to(
        [logoRef.current, textRef.current],
        { opacity: 0, duration: 0.5 },
        '+=0.8'
      )
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.6 },
        '-=0.3'
      )
      .set(overlayRef.current, { display: 'none' });
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-[#0a0a0a] z-50 flex items-center justify-center"
    >
      <div className="text-center">
        <div ref={logoRef} className="mb-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <div ref={textRef}>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Fund Goal Tracker
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Supporting Our Community
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
