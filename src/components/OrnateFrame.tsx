import { ReactNode } from "react";
import { motion } from "framer-motion";

interface OrnateFrameProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function OrnateFrame({
  children,
  className = "",
  delay = 0,
}: OrnateFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={`relative ${className}`}
    >
      {/* Soft outer border */}
      <div className="absolute inset-0 border border-gold/40 pointer-events-none" />

      {/* Corner accents (lighter, longer) */}
      <div className="absolute -top-2 -left-2 w-10 h-10 border-t border-l border-gold/70" />
      <div className="absolute -top-2 -right-2 w-10 h-10 border-t border-r border-gold/70" />
      <div className="absolute -bottom-2 -left-2 w-10 h-10 border-b border-l border-gold/70" />
      <div className="absolute -bottom-2 -right-2 w-10 h-10 border-b border-r border-gold/70" />

      {/* Inner ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
