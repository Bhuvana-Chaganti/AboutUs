import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function BackButton() {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed top-8 left-8 z-50 w-12 h-12 rounded-full border-2 border-gold/60 bg-card/50 backdrop-blur-sm flex items-center justify-center text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300 glow-gold"
    >
      <ArrowLeft className="w-5 h-5" />
    </motion.button>
  );
}