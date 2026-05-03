import React from 'react';
import { motion } from 'motion/react';

interface MatchScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function MatchScore({ score, size = 'md' }: MatchScoreProps) {
  const getColor = (s: number) => {
    if (s >= 90) return 'text-dis-red';
    if (s >= 75) return 'text-dis-coral';
    if (s >= 60) return 'text-dis-green';
    return 'text-dis-dark/40';
  };

  const getBgColor = (s: number) => {
    if (s >= 90) return 'bg-dis-red/5 border-dis-red/10';
    if (s >= 75) return 'bg-dis-coral/5 border-dis-coral/10';
    if (s >= 60) return 'bg-dis-green/5 border-dis-green/10';
    return 'bg-dis-dark/5 border-dis-dark/10';
  };

  const sizes = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-xl',
    lg: 'w-24 h-24 text-3xl',
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`flex items-center justify-center font-bold rounded-full border-2 ${sizes[size]} ${getBgColor(score)} ${getColor(score)}`}
    >
      {score}
    </motion.div>
  );
}
