
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-rose-50 dark:bg-zinc-950 overflow-hidden">
      {/* Background circles */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute w-[300px] h-[300px] rounded-full border border-rose-300 dark:border-rose-800"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
        className="absolute w-[450px] h-[450px] rounded-full border border-rose-200 dark:border-rose-900"
      />

      {/* Breathing Content */}
      <div className="relative flex flex-col items-center gap-8">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-24 h-24 bg-rose-200 dark:bg-rose-900/50 rounded-full flex items-center justify-center backdrop-blur-sm"
        >
          <div className="w-16 h-16 border-2 border-rose-400 dark:border-rose-700 rounded-full" />
        </motion.div>

        <div className="h-12 overflow-hidden text-center">
          <motion.div
            animate={{
              y: [0, -48, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="flex flex-col gap-4 text-2xl md:text-3xl font-serif text-rose-800 dark:text-rose-200"
          >
            <span>Inspira</span>
            <span>Expira</span>
            <span>Inspira</span>
          </motion.div>
        </div>
        
        <p className="text-sm tracking-[0.2em] uppercase text-rose-500/60 dark:text-rose-400/40">
          Shakti Shala
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
