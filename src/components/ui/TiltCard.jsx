import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { damping: 20, stiffness: 200 }); // Invert to rotate
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { damping: 20, stiffness: 200 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const cursorX = (e.clientX - left) / width - 0.5;
    const cursorY = (e.clientY - top) / height - 0.5;
    x.set(cursorX);
    y.set(cursorY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX, // Perspective tilt
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`glass-card relative overflow-hidden transition-all duration-300 ${className}`}
    >
      <div 
        style={{ transform: 'translateZ(50px)' }} // Lift content for 3D effect
        className="z-10 relative"
      >
        {children}
      </div>
      
      {/* Glossy overlay effect */}
      <motion.div
         className="absolute inset-0 bg-white opacity-0 transition-opacity duration-300 pointer-events-none"
         style={{
           opacity: useTransform(x, [-0.5, 0, 0.5], [0, 0.1, 0]),
           background: `radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 60%)`,
           translateX: useTransform(x, [-0.5, 0.5], ['-20%', '20%']),
           translateY: useTransform(y, [-0.5, 0.5], ['-20%', '20%']),
         }}
      />
    </motion.div>
  );
};

export default TiltCard;
