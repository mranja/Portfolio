import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import './Cursor.css';

const Cursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring configuration
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a') || e.target.closest('button') || e.target.classList.contains('glass-card')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="cursor-spotlight"
        style={{
          translateX: useTransform(cursorXSpring, (x) => x - 200),
          translateY: useTransform(cursorYSpring, (y) => y - 200),
        }}
      />
      <motion.div
        className={`cursor-dot ${isHovered ? 'hovered' : ''}`}
        animate={{
          scale: isHovered ? 2.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        style={{
          translateX: useTransform(cursorX, (x) => x - 4),
          translateY: useTransform(cursorY, (y) => y - 4),
        }}
      />
    </>
  );
};

export default Cursor;
