import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import FloatingParticles from '@/components/FloatingParticles';
import VideoSection from '@/components/VideoSection';
import AboutCard from '@/components/AboutCard';
import BackButton from '@/components/BackButton';
// imports
import EyeVideo from '@/components/Eyevideo';

const Index = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
      );
    }
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 3D Background */}
      
      
      {/* Floating Particles Overlay */}
      <FloatingParticles />
      
      {/* Back Button */}
      <BackButton />

      {/* Main Content */}
      <main className="relative z-20 min-h-screen flex flex-col">
        {/* Hero Title */}
        <motion.div 
          className="text-center pt-20 pb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 
            ref={titleRef}
            className="font-display text-5xl md:text-7xl font-bold text-gradient-gold tracking-wider"
          >
            Recstacy 2026
          </h1>
          <motion.p 
            className="font-display text-gold/80 text-xl md:text-2xl mt-4 tracking-[0.3em] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Something in the way
          </motion.p>
          
          {/* Decorative line */}
          <motion.div 
            className="decorative-line w-48 mx-auto mt-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          />
        </motion.div>

        {/* Content Section */}
        <div className="flex-1 flex items-center justify-center px-4 pb-20">
          <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
            {/* Video Section */}
            <VideoSection />
            
            {/* About Card */}
            <AboutCard />
          </div>
        </div>

        {/* Bottom Decorative Element */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold/50" />
            <div className="w-2 h-2 rotate-45 border border-gold/50" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold/50" />
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Index;