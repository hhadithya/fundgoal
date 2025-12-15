'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FloatingCircles = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const circles = [
    {
      size: isMobile ? 200 : 400,
      initialX: '10%',
      initialY: '15%',
      color: 'rgba(59, 130, 246, 0.15)', // Blue
      duration: 20,
    },
    {
      size: isMobile ? 150 : 300,
      initialX: '80%',
      initialY: '20%',
      color: 'rgba(139, 92, 246, 0.15)', // Purple
      duration: 25,
    },
    {
      size: isMobile ? 180 : 350,
      initialX: '70%',
      initialY: '70%',
      color: 'rgba(236, 72, 153, 0.15)', // Pink
      duration: 22,
    },
    {
      size: isMobile ? 120 : 250,
      initialX: '20%',
      initialY: '80%',
      color: 'rgba(16, 185, 129, 0.15)', // Green
      duration: 18,
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {circles.map((circle, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-3xl"
          style={{
            width: circle.size,
            height: circle.size,
            background: circle.color,
            left: circle.initialX,
            top: circle.initialY,
          }}
          animate={{
            x: [0, 50, -30, 20, 0],
            y: [0, -40, 30, -20, 0],
            scale: [1, 1.1, 0.9, 1.05, 1],
          }}
          transition={{
            duration: circle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default FloatingCircles;
