"use client";

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, MapPin, Award, Users } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import { timeline } from '@/data/portfolio';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '@/lib/animations';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: Calendar, label: 'Years Experience', value: '5+' },
    { icon: Award, label: 'Projects Completed', value: '50+' },
    { icon: Users, label: 'Happy Clients', value: '30+' },
    { icon: MapPin, label: 'Based In', value: 'San Francisco' },
  ];

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <motion.div variants={fadeInLeft} className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-midnight to-purple bg-clip-text text-transparent">
                About Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-purple to-cream rounded-full" />
            </motion.div>

            <motion.div variants={fadeInLeft} className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                I'm a passionate full-stack developer and designer with over 5 years of experience 
                creating digital solutions that combine beautiful design with powerful functionality. 
                My journey began with a curiosity for how things work and evolved into a deep love 
                for crafting experiences that matter.
              </p>
              
              <p>
                I specialize in modern web technologies like React, Next.js, and Node.js, while 
                maintaining a strong focus on user experience and visual design. I believe that 
                great software is not just functional—it's intuitive, accessible, and delightful to use.
              </p>

              <p>
                When I'm not coding, you can find me exploring new design trends, contributing to 
                open-source projects, or experimenting with emerging technologies. I'm always 
                excited to take on new challenges and collaborate with others who share my passion 
                for innovation.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={fadeInLeft} className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => (
                <GlassCard key={stat.label} className="text-center p-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                  >
                    <stat.icon size={32} className="mx-auto text-purple mb-2" />
                    <div className="text-2xl font-bold text-midnight dark:text-cream">{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </motion.div>
                </GlassCard>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Timeline */}
          <motion.div variants={fadeInRight} className="space-y-8">
            <h3 className="text-2xl font-bold text-midnight dark:text-cream">My Journey</h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple to-cream" />
              
              {timeline.map((event, index) => (
                <motion.div
                  key={event.date}
                  className="relative pl-16 pb-8 last:pb-0"
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    className={`absolute left-4 w-4 h-4 rounded-full border-2 ${
                      event.type === 'work' ? 'bg-purple border-purple' :
                      event.type === 'education' ? 'bg-cream border-cream' :
                      'bg-midnight border-midnight'
                    }`}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  />
                  
                  <GlassCard className="hover:bg-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-purple font-semibold">{event.date}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        event.type === 'work' ? 'bg-purple/20 text-purple' :
                        event.type === 'education' ? 'bg-cream/20 text-amber-700' :
                        'bg-midnight/20 text-midnight dark:text-cream'
                      }`}>
                        {event.type}
                      </span>
                    </div>
                    <h4 className="font-semibold text-midnight dark:text-cream mb-1">
                      {event.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {event.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}