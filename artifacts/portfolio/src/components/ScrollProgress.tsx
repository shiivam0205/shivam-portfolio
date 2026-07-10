import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[60] bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] origin-left"
      style={{ scaleX }}
      data-testid="scroll-progress"
    />
  );
};
