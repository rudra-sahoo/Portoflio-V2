"use client";

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { skills } from '@/data/portfolio';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skillCategories = [
    { name: 'Frontend', key: 'frontend', color: '#FF6B6B' },
    { name: 'Backend', key: 'backend', color: '#4ECDC4' },
    { name: 'Design', key: 'design', color: '#45B7D1' },
    { name: 'Tools', key: 'tools', color: '#96CEB4' },
  ];

  return (
    <section id="skills" ref={ref} className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-midnight to-purple bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical skills and areas of expertise, 
              constantly evolving with the latest technologies.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-purple to-cream rounded-full mx-auto" />
          </motion.div>

          {/* Skills by Category */}
          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => {
              const categorySkills = skills.filter(skill => skill.category === category.key);
              
              return (
                <motion.div
                  key={category.key}
                  variants={fadeInUp}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <h3 className="text-2xl font-bold text-midnight dark:text-cream">
                      {category.name}
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categorySkills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ 
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                          duration: 0.6 
                        }}
                      >
                        <GlassCard className="text-center space-y-4">
                          <div className="text-3xl">{skill.icon}</div>
                          <div>
                            <h4 className="font-semibold text-midnight dark:text-cream mb-2">
                              {skill.name}
                            </h4>
                            
                            {/* Skill Progress Bar */}
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Proficiency</span>
                                <span className="text-purple font-semibold">{skill.level}%</span>
                              </div>
                              
                              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ 
                                    background: `linear-gradient(90deg, ${category.color}, ${category.color}cc)` 
                                  }}
                                  initial={{ width: 0 }}
                                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                                  transition={{
                                    delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                                    duration: 1,
                                    ease: "easeOut"
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Skills Summary */}
          <motion.div variants={fadeInUp} className="text-center">
            <GlassCard className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple">5+</div>
                  <div className="text-midnight dark:text-cream font-semibold">Years Experience</div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Continuous learning and growth
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple">{skills.length}</div>
                  <div className="text-midnight dark:text-cream font-semibold">Technologies</div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Constantly expanding toolkit
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple">50+</div>
                  <div className="text-midnight dark:text-cream font-semibold">Projects Built</div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Real-world application
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}