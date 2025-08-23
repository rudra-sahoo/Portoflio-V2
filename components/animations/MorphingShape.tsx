"use client";

import { motion } from 'framer-motion';
import { morphShape } from '@/lib/animations';

interface MorphingShapeProps {
  className?: string;
  size?: number;
  color?: string;
}

export default function MorphingShape({ 
  className = "", 
  size = 100, 
  color = "#FF6B6B" 
}: MorphingShapeProps) {
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${color}40, ${color}20)`,
        backdropFilter: 'blur(10px)',
        border: `1px solid ${color}30`,
      }}
      variants={morphShape}
      initial="hidden"
      animate="visible"
      whileHover={{
        scale: 1.2,
        rotate: 45,
        borderRadius: "50%",
        transition: { duration: 0.3 }
      }}
    />
  );
}