"use client";

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { FloatingDock } from '@/components/ui/floating-dock';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const socialLinks = [
    { title: 'GitHub', icon: <Github size={20} />, href: 'https://github.com/rudra' },
    { title: 'LinkedIn', icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/rudra' },
    { title: 'Twitter', icon: <Twitter size={20} />, href: 'https://twitter.com/rudra' },
    { title: 'Email', icon: <Mail size={20} />, href: 'mailto:rudra@example.com' },
  ];

  return (
    <footer ref={ref} className="relative mt-0" style={{ backgroundColor: 'var(--gray-800)' }}>
      {/* Get in Touch Section - Centered */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-center">
          <div className="text-center space-y-6">
            <h4 className="text-2xl font-semibold text-cream">Get in Touch</h4>
            <div className="flex justify-center">
              <FloatingDock 
                items={socialLinks}
                desktopClassName="bg-white/5 border border-white/10"
                mobileClassName=""
              />
            </div>
            <p className="text-lg text-gray-400">
              hello@rudrasahoo.dev
            </p>
          </div>
        </div>
      </div>

      {/* Large Name at Bottom - PAISANA Style */}
      <div className="relative overflow-hidden pb-0 mb-0">
        <div className="px-4 pb-0">
          <div className="text-center space-y-4 overflow-x-auto">
            {/* Hey, I'm Rudra - Single Line */}
            <div className="flex justify-center px-2">
              <h2 className="text-sm sm:text-lg md:text-2xl lg:text-3xl xl:text-4xl font-light tracking-normal text-cream/90 font-serif italic mb-6 whitespace-nowrap inline-block min-w-0">
                Hey, I'm Rudra
              </h2>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-gray-600 to-gray-500 select-none uppercase leading-none mb-0">
              RUDRA SAHOO
            </h1>
          </div>
        </div>
      </div>
    </footer>
  );
}
