import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function AboutCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { x: 100, opacity: 0, rotateY: -15 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.5,
        }
      );
    }
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="relative w-full max-w-md perspective-1000"
      whileHover={{ scale: 1.03, rotateY: 2 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Floating decorative orbs */}
      <motion.div
        className="absolute -top-6 -right-6 w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center"
        animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gold/30 to-crimson/20" />
      </motion.div>

      <motion.div
        className="absolute -bottom-4 -left-8 w-8 h-8 rounded-full border border-gold/30"
        animate={{ y: [0, 8, 0], x: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-tr from-crimson/20 to-gold/10" />
      </motion.div>

      {/* Ornate ribbon tag */}
      <div className="flex justify-center mb-[-2px] relative z-20">
        <motion.div
          className="relative"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-4 h-8 bg-gold/80 clip-ribbon-left" />
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-8 bg-gold/80 clip-ribbon-right" />

          <div className="bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-10 py-2.5 relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
              animate={{ x: ['-200%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            <span className="font-display text-sm tracking-[0.4em] text-primary-foreground uppercase font-semibold relative z-10">
              About Us
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main parchment card */}
      <div className="relative">
        <div className="absolute -top-2 left-4 right-4 h-4 bg-gradient-to-b from-cream/60 to-cream rounded-t-full blur-[1px]" />

        <div className="relative bg-gradient-to-b from-cream via-cream/95 to-cream/90 border-2 border-gold rounded-sm overflow-hidden shadow-[0_20px_60px_-15px_rgba(212,175,55,0.3)]">

          {/* CENTERED 2026 WATERMARK */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
            <span className="font-display text-[6rem] md:text-[7rem] tracking-[0.4em] text-gold/15">
              2026
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-10 pt-8">
            <motion.div
              className="absolute top-6 left-6 text-6xl font-display text-gold/20 leading-none"
              animate={{ opacity: [0.1, 0.25, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              "
            </motion.div>

            <motion.p
              className="font-body text-primary-foreground text-lg leading-relaxed text-center mt-4 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deleniti autem amet quidem hic,
              cupiditate quas minus eius quia excepturi alias culpa perspiciatis dolorem nobis quaerat?
              Ea odit ipsa voluptates nam?
            </motion.p>

            <motion.div
              className="flex items-center justify-center gap-3 my-6"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
              <motion.div
                className="w-3 h-3 rotate-45 border border-gold bg-gold/20"
                animate={{ rotate: [45, 225, 45] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold" />
            </motion.div>

            <motion.p
              className="font-body text-primary-foreground/80 text-base leading-relaxed text-center italic px-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Est sit mollitia commodi cum harum.
              Nobis at assumenda accusamus facilis quis deleniti ducimus.
            </motion.p>

            <motion.div
              className="flex justify-center mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
            >
              <svg className="w-24 h-6 text-gold/50" viewBox="0 0 100 25">
                <path
                  d="M0 12.5 Q25 0 50 12.5 Q75 25 100 12.5"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1"
                />
                <circle cx="50" cy="12.5" r="3" fill="currentColor" />
              </svg>
            </motion.div>
          </div>
        </div>

        <div className="absolute -bottom-1 left-6 right-6 h-2 bg-gradient-to-t from-black/20 to-transparent rounded-b-full blur-sm" />
      </div>
    </motion.div>
  );
}
