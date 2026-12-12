'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-[100svh] w-full overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, x: 60, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -60, filter: 'blur(10px)' }}
            transition={{ duration: 0.7, ease: LUXE_EASE }}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default PageTransition;