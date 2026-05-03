import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const MESSAGES = [
  "Analyzing cognitive patterns...",
  "Synthesizing motivational structure...",
  "Mapping social learning affinity...",
  "Calculating interest coherence...",
  "Assembling your learner identity..."
];

export default function Processing({ onComplete }: { onComplete: () => void }) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 1500);

    const timer = setTimeout(() => {
      onComplete();
    }, 8000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-dis-cream flex flex-col items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md text-center">
        <div className="relative w-32 h-32 mx-auto mb-16">
          <motion.div 
            className="absolute inset-0 border-2 border-dis-red rounded-full opacity-10"
            animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div 
            className="absolute inset-4 border-2 border-dis-red rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute inset-10 bg-dis-red rounded-full"
            animate={{ scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-black text-dis-dark uppercase tracking-tighter leading-none"
          >
            {MESSAGES[messageIndex]}
          </motion.p>
        </AnimatePresence>
        
        <p className="mt-8 text-[10px] text-dis-dark/40 font-bold uppercase tracking-[0.3em]">
          Precision Synthesis in Progress
        </p>
      </div>
    </div>
  );
}
