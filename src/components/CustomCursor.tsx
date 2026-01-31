'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const rippleId = useRef(0);

  useEffect(() => {
    // Only show custom cursor on non-touch desktop devices
    if (typeof window === 'undefined') return;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      // Add ripple
      rippleId.current += 1;
      setRipples(prev => [...prev, { id: rippleId.current, x: e.clientX, y: e.clientY }]);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Track hoverable elements
    const setupHoverTracking = () => {
      const hoverables = document.querySelectorAll('a, button, [role="button"], input, textarea, select, [data-hoverable]');
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    setupHoverTracking();

    const observer = new MutationObserver(setupHoverTracking);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
    };
  }, [isVisible]);

  // Remove old ripples
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples(prev => prev.slice(1));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <>
      {/* Main Cursor - Perfect Water Droplet */}
      <motion.div
        className="fixed pointer-events-none z-[10000] hidden md:block"
        style={{
          left: position.x,
          top: position.y,
          x: '-50%',
          y: '-30%',
        }}
        animate={{
          scale: isClicking ? 0.75 : isHovering ? 1.3 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
      >
        {/* Outer Ambient Glow */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '60px',
            height: '60px',
            left: '-20px',
            top: '-10px',
            background: 'radial-gradient(circle, rgba(218, 165, 32, 0.25), transparent 70%)',
            filter: 'blur(10px)',
          }}
          animate={{
            scale: isHovering ? 1.4 : 1,
            opacity: isHovering ? 1 : 0.6,
          }}
          transition={{ duration: 0.2 }}
        />

        {/* Water Drop SVG - Realistic */}
        <svg
          width="24"
          height="36"
          viewBox="0 0 24 36"
          className="relative drop-shadow-lg"
          style={{
            filter: 'drop-shadow(0 4px 12px rgba(218, 165, 32, 0.5)) drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
          }}
        >
          <defs>
            {/* Main gradient - golden chai color */}
            <linearGradient id="dropletMainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE4A0" />
              <stop offset="25%" stopColor="#FFD700" />
              <stop offset="50%" stopColor="#DAA520" />
              <stop offset="75%" stopColor="#B8860B" />
              <stop offset="100%" stopColor="#8B6914" />
            </linearGradient>

            {/* Highlight gradient - for shine effect */}
            <linearGradient id="dropletHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            {/* Radial gradient for depth */}
            <radialGradient id="dropletDepth" cx="30%" cy="30%" r="70%" fx="30%" fy="30%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
            </radialGradient>

            {/* Filter for glossy effect */}
            <filter id="dropletGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Main droplet shape - teardrop */}
          <path
            d="M12 0 
               C12 0 12 0 12 0 
               C6 10 0 18 0 24 
               C0 30.6 5.4 36 12 36 
               C18.6 36 24 30.6 24 24 
               C24 18 18 10 12 0 Z"
            fill="url(#dropletMainGradient)"
            filter="url(#dropletGlow)"
          />

          {/* Depth overlay */}
          <path
            d="M12 0 
               C12 0 12 0 12 0 
               C6 10 0 18 0 24 
               C0 30.6 5.4 36 12 36 
               C18.6 36 24 30.6 24 24 
               C24 18 18 10 12 0 Z"
            fill="url(#dropletDepth)"
          />

          {/* Main highlight - large shine */}
          <ellipse
            cx="8"
            cy="20"
            rx="4"
            ry="6"
            fill="url(#dropletHighlight)"
            opacity="0.7"
          />

          {/* Secondary highlight - small bright spot */}
          <ellipse
            cx="7"
            cy="16"
            rx="2"
            ry="2.5"
            fill="rgba(255,255,255,0.9)"
          />

          {/* Tiny sparkle */}
          <circle
            cx="6"
            cy="14"
            r="1"
            fill="white"
          />

          {/* Bottom reflection hint */}
          <ellipse
            cx="14"
            cy="30"
            rx="3"
            ry="2"
            fill="rgba(255,255,255,0.15)"
          />
        </svg>
      </motion.div>

      {/* Click Ripples - Water Ripple Effect */}
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.div
            key={ripple.id}
            className="fixed pointer-events-none z-[9999] hidden md:block"
            style={{
              left: ripple.x,
              top: ripple.y,
              x: '-50%',
              y: '-50%',
            }}
            initial={{ scale: 0.3, opacity: 1 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            {/* Outer ripple ring */}
            <div
              className="absolute w-16 h-16 rounded-full"
              style={{
                left: '-32px',
                top: '-32px',
                border: '2px solid rgba(218, 165, 32, 0.6)',
                boxShadow: '0 0 20px rgba(218, 165, 32, 0.3), inset 0 0 10px rgba(218, 165, 32, 0.2)',
              }}
            />
            {/* Inner ripple ring */}
            <motion.div
              className="absolute w-10 h-10 rounded-full"
              style={{
                left: '-20px',
                top: '-20px',
                border: '1.5px solid rgba(218, 165, 32, 0.4)',
              }}
              initial={{ scale: 0.5, opacity: 0.8 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Subtle Trail Effect */}
      <motion.div
        className="fixed pointer-events-none z-[9998] hidden md:block"
        style={{
          left: position.x,
          top: position.y,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          opacity: isVisible ? 0.4 : 0,
        }}
        transition={{ duration: 0.08, ease: 'linear' }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(218, 165, 32, 0.6), transparent 70%)',
            filter: 'blur(3px)',
          }}
        />
      </motion.div>
    </>
  );
}
