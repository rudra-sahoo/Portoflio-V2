"use client";

import { motion } from 'framer-motion';
import { textReveal, staggerContainer } from '@/lib/animations';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function TextReveal({ text, className = "", delay = 0 }: TextRevealProps) {
  const words = text.split(' ');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={`overflow-hidden ${className}`}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-2">
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={charIndex}
              variants={textReveal}
              className="inline-block"
              custom={wordIndex * 0.1 + charIndex * 0.05 + delay}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  delay: wordIndex * 0.1 + charIndex * 0.05 + delay,
                  duration: 0.6,
                  ease: [0.25, 0.25, 0.25, 0.75]
                }
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.div>
  );
}