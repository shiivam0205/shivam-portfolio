import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const PageLoader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      data-testid="page-loader"
    >
      <div className="relative flex items-center justify-center">
        <motion.div 
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#7C3AED] blur-xl opacity-50"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.h1 
          className="relative z-10 text-5xl font-bold text-white tracking-tighter"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          ST
        </motion.h1>
      </div>
    </motion.div>
  );
};
