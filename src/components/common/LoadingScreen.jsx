import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 0 }}
        exit={{ y: '-100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="w-full max-w-md px-8 text-center">
          <div className="text-8xl md:text-9xl font-black text-text font-sans mb-8 tracking-tighter shadow-brutal inline-block brutal-border bg-primary p-4 -rotate-2">
            HELLO
          </div>
          <div className="flex justify-between items-end mb-2 font-mono font-bold text-text">
            <span>LOADING...</span>
            <span className="text-2xl">{Math.min(progress, 100)}%</span>
          </div>
          
          <div className="w-full h-10 brutal-border bg-surface p-1 shadow-brutal">
            <motion.div
              className="h-full bg-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
