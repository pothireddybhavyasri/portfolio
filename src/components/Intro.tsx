import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Intro() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-display font-bold text-white tracking-widest text-center"
            >
              BHAVYA SRI
            </motion.h1>
          </div>
          
          <div className="overflow-hidden mt-6 h-[40px]">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
              className="text-lg md:text-xl text-text-secondary font-light tracking-wide text-center"
            >
              Computer Science Engineering Student
            </motion.div>
          </div>

          <div className="overflow-hidden mt-2 h-[30px]">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.5, ease: "easeOut" }}
              className="text-sm md:text-base text-accent font-medium tracking-[0.2em] text-center uppercase"
            >
              MERN Stack • AI • DSA
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
