"use client";

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Compare } from '@/components/ui/compare';
import { ContainerTextFlip } from '@/components/ui/container-text-flip';

export default function Hero() {
  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-midnight via-midnight/95 to-midnight/90">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,95,191,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,140,66,0.08),transparent_50%)]" />
      
      <div className="max-w-4xl mx-auto px-6 z-10">
        {/* Main Content - Responsive Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Profile Image Compare */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0 order-1 lg:order-1"
          >
            <div className="relative">
              <Compare
                firstImage="/IMG_8178.jpg"
                secondImage="/IMG-8276.jpg"
                firstImageClassName="object-cover object-center rounded-full"
                secondImageClassname="object-cover object-center rounded-full"
                className="h-[250px] w-[250px] md:h-[300px] md:w-[300px] lg:h-[400px] lg:w-[400px] rounded-full shadow-2xl overflow-hidden"
                slideMode="hover"
                initialSliderPercentage={70}
              />
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple/20 via-orange/20 to-cream/20 blur-xl -z-10" />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left space-y-6 order-2 lg:order-2"
          >
            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-light text-cream drop-shadow-lg whitespace-nowrap tracking-tight">
                <span className="font-thin text-cream/80">Hey,</span>{" "}
                <span className="font-medium bg-gradient-to-r from-cream via-white to-cream/90 bg-clip-text text-transparent">I'm</span>{" "}
                <span className="font-bold bg-gradient-to-r from-purple via-orange to-cream bg-clip-text text-transparent">Rudra</span>
                <span className="text-orange font-light">.</span>
              </h1>
              <div className="text-lg sm:text-xl lg:text-2xl text-gray-300 flex flex-col sm:flex-row items-center justify-center lg:justify-start">
                <span className="mb-2 sm:mb-0">I'm a</span>
                <ContainerTextFlip
                  words={[
                    "Tech Enthusiast",
                    "Full Stack Developer", 
                    "Startup Enthusiast",
                    "DevOps Expert",
                    "Problem Solver",
                    "Tech Innovator"
                  ]}
                  interval={2500}
                  className="!bg-gradient-to-b !from-midnight/90 !to-midnight/70 !shadow-lg !shadow-purple/20 !border !border-purple/30 text-lg sm:text-xl lg:text-2xl ml-0 sm:ml-2 !backdrop-blur-sm !text-white [&>*]:!text-white"
                  textClassName="!bg-gradient-to-r !from-purple !via-orange !to-cream !bg-clip-text !text-transparent font-semibold"
                  animationDuration={800}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center text-gray-400"
        >
          <span className="text-sm mb-2">Scroll down</span>
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}