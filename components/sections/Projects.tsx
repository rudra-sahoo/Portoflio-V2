"use client";

import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import { projects as fallbackProjects } from '@/data/portfolio';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { Project } from '@/types';

interface AnimatedProjectProps {
  project: Project;
  index: number;
  totalProjects: number;
  scrollProgress: any;
  onSelect: (project: Project) => void;
}

function AnimatedProject({ project, index, totalProjects, scrollProgress, onSelect }: AnimatedProjectProps) {
  // Calculate when this specific card should start animating
  const cardStartProgress = index / totalProjects;
  const cardEndProgress = Math.min((index + 1) / totalProjects, 0.8);
  
  // Stack offset calculations - make cards more visible in the stack
  const stackOffsetX = (totalProjects - index - 1) * 15; // Increased offset for better visibility
  const stackOffsetY = (totalProjects - index - 1) * 8; // More Y offset for depth
  const stackRotation = (totalProjects - index - 1) * 3; // More rotation for visibility
  
  // X position: from right side stack to left side final position
  const x = useTransform(scrollProgress, 
    [0, cardStartProgress, cardEndProgress, 1], 
    [280 + stackOffsetX, 280 + stackOffsetX, -80, -80]
  );
  
  // Y position: maintains stacked offset until animation, then centers
  const y = useTransform(scrollProgress,
    [0, cardStartProgress, cardEndProgress, 1],
    [stackOffsetY, stackOffsetY, 0, 0]
  );
  
  // Opacity animation - make stacked cards more visible
  const opacity = useTransform(scrollProgress, 
    [0, cardStartProgress - 0.05, cardStartProgress + 0.1], 
    [0.85 + (index * 0.05), 0.85 + (index * 0.05), 1] // Higher base opacity for visibility
  );
  
  // Scale animation - less dramatic scaling for better visibility
  const scale = useTransform(scrollProgress, 
    [0, cardStartProgress, cardEndProgress], 
    [0.88 - (index * 0.02), 0.88 - (index * 0.02), 1] // Less dramatic scaling
  );
  
  // Z-index - top cards have higher z-index
  const zIndex = totalProjects - index;
  
  // Rotation animation - from stacked rotation to flat
  const rotateZ = useTransform(scrollProgress, 
    [0, cardStartProgress, cardEndProgress], 
    [stackRotation, stackRotation, 0]
  );
  
  // 3D rotation for peel-off effect - reduced for better visibility
  const rotateY = useTransform(scrollProgress, 
    [cardStartProgress, cardEndProgress], 
    [15, 0] // Less dramatic 3D rotation
  );
  
  // Enhanced shadow for depth
  const shadowBlur = useTransform(scrollProgress,
    [0, cardStartProgress, cardEndProgress],
    [6 + (index * 3), 6 + (index * 3), 16]
  );

  return (
    <motion.div
      style={{
        x,
        y,
        opacity,
        scale,
        rotateZ,
        rotateY,
        zIndex,
        transformStyle: "preserve-3d",
        transformOrigin: "center center",
      }}
      className="transform-gpu absolute inset-0"
    >
      <motion.div
        style={{
          filter: `drop-shadow(0px ${4 + index * 2}px ${shadowBlur}px rgba(0,0,0,0.4))`,
        }}
        className="h-full"
      >
        <GlassCard className="group h-full overflow-hidden backdrop-blur-xl bg-white/8 border-2 border-white/20 hover:bg-white/12 hover:border-white/30 transition-all duration-500 cursor-pointer">
          {/* Project Image */}
          <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              whileHover={{ scale: 1.05 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Card Number Badge - shows stacking order */}
            <div className="absolute top-3 right-3 w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
              <span className="text-sm font-bold text-white drop-shadow-sm">{index + 1}</span>
            </div>
            
            {/* Deck indicator for stacked cards */}
            <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full">
              <span className="text-xs text-white font-medium">
                {index + 1} / {totalProjects}
              </span>
            </div>
            
            {/* Overlay Buttons */}
            <div className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <motion.button
                onClick={() => onSelect(project)}
                className="p-3 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors border border-white/40"
                whileHover={{ scale: 1.15, rotateZ: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <ExternalLink size={20} className="text-white drop-shadow-sm" />
              </motion.button>
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors border border-white/40"
                  whileHover={{ scale: 1.15, rotateZ: -10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Github size={20} className="text-white drop-shadow-sm" />
                </motion.a>
              )}
            </div>
          </div>

          {/* Project Content */}
          <div className="space-y-4 p-2">
            <div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors line-clamp-1">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors line-clamp-2">
                {project.description}
              </p>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1">
              {project.technologies.slice(0, 3).map((tech: string) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-green-400/20 text-green-300 text-xs rounded-full border border-green-400/30 group-hover:bg-green-400/30 group-hover:border-green-400/50 transition-all"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="px-2 py-1 bg-blue-400/20 text-blue-300 text-xs rounded-full border border-blue-400/30">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [isLoading, setIsLoading] = useState(true);

  // Scroll progress for 3D animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate scroll progress for sticky effect
  const stickyProgress = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);
  
  // 3D perspective transforms (removed zoom in/out)
  const rotateX = useTransform(stickyProgress, [0, 1], [5, -5]);
  const opacity = useTransform(stickyProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // GitHub API configuration
  const GITHUB_USERNAME = 'rudra-sahoo'; // Replace with your GitHub username
  const CACHE_KEY = 'github_projects_cache';
  const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  // Function to fetch projects from GitHub API
  const fetchGitHubProjects = async (): Promise<Project[]> => {
    try {
      const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`);
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      const repos = await response.json();
      
      // Transform GitHub repos to Project format
      const githubProjects: Project[] = repos
        .filter((repo: any) => !repo.fork && repo.description) // Filter out forks and repos without description
        .slice(0, 12) // Limit to 12 projects
        .map((repo: any, index: number) => ({
          id: repo.id.toString(),
          title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
          description: repo.description || 'No description available',
          image: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repo.name}`, // GitHub's auto-generated social image
          technologies: repo.topics || ['GitHub'], // Use topics as technologies
          category: repo.language?.toLowerCase() === 'javascript' || repo.language?.toLowerCase() === 'typescript' ? 'web' : 
                   repo.language?.toLowerCase() === 'python' ? 'fullstack' :
                   repo.language?.toLowerCase() === 'java' || repo.language?.toLowerCase() === 'kotlin' ? 'mobile' : 'web',
          githubUrl: repo.html_url,
          liveUrl: repo.homepage || undefined,
          featured: index < 6 // Mark first 6 as featured
        }));

      return githubProjects;
    } catch (error) {
      console.error('Error fetching GitHub projects:', error);
      return fallbackProjects; // Return fallback data on error
    }
  };

  // Function to get cached data
  const getCachedProjects = (): { data: Project[] | null; isExpired: boolean } => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return { data: null, isExpired: true };
      
      const { data, timestamp } = JSON.parse(cached);
      const isExpired = Date.now() - timestamp > CACHE_EXPIRY;
      
      return { data: isExpired ? null : data, isExpired };
    } catch (error) {
      console.error('Error reading cache:', error);
      return { data: null, isExpired: true };
    }
  };

  // Function to cache projects data
  const cacheProjects = (projectsData: Project[]) => {
    try {
      const cacheData = {
        data: projectsData,
        timestamp: Date.now()
      };
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error caching projects:', error);
    }
  };

  // Load projects on component mount
  useEffect(() => {
    const loadProjects = async () => {
      setIsLoading(true);
      
      // Check cache first
      const { data: cachedData, isExpired } = getCachedProjects();
      
      if (cachedData && !isExpired) {
        // Use cached data
        setProjects(cachedData);
        setIsLoading(false);
        console.log('Loaded projects from cache');
        return;
      }
      
      // Fetch from GitHub API
      console.log('Fetching projects from GitHub API...');
      const githubProjects = await fetchGitHubProjects();
      
      // Cache the fetched data
      cacheProjects(githubProjects);
      setProjects(githubProjects);
      setIsLoading(false);
    };

    loadProjects();
  }, []);

  // Use all projects without filtering

  return (
    <div ref={containerRef} className="relative">
      {/* Spacer for scroll effect - creates the sticky area */}
      <div className="h-[400vh] relative"> {/* 4x viewport height for scroll effect */}
        
        <section 
          id="projects" 
          ref={sectionRef} 
          className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
        >
          {/* Background Elements with 3D effect */}
          <motion.div 
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(34,197,94,0.1),transparent_50%)]"
            style={{ 
              rotateX,
            }}
          />
          <motion.div 
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_70%,rgba(59,130,246,0.08),transparent_50%)]"
            style={{ 
              rotateX: useTransform(rotateX, (value) => -value),
            }}
          />
          
          <motion.div 
            className="max-w-7xl mx-auto px-6 relative z-10 w-full"
            style={{
              opacity,
              rotateX,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="space-y-16"
            >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-teal-300 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A showcase of my latest work, featuring innovative solutions and creative approaches 
              to complex problems.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mx-auto" />
            {isLoading && (
              <div className="flex items-center justify-center space-x-2 mt-4">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-400"></div>
                <span className="text-gray-400 text-sm">Loading projects from GitHub...</span>
              </div>
            )}
          </motion.div>

          {/* Projects Container with Stacked Layout */}
          <motion.div className="relative">
            {/* Container for stacked cards */}
            <div className="relative h-[500px] max-w-sm mx-auto lg:max-w-md">
              <AnimatePresence mode="wait">
                {projects.map((project: Project, index: number) => (
                  <AnimatedProject
                    key={project.id}
                    project={project}
                    index={index}
                    totalProjects={projects.length}
                    scrollProgress={stickyProgress}
                    onSelect={setSelectedProject}
                  />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
            </motion.div>
          </motion.div>
        </section>
      </div>

    {/* Project Modal */}
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />
          
          {/* Modal Content */}
          <motion.div
            className="relative max-w-4xl w-full max-h-[90vh] overflow-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <GlassCard className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors z-10"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  
                  <div className="flex space-x-4">
                    {selectedProject.liveUrl && (
                      <motion.a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg text-center font-semibold hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-lg shadow-green-500/25"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        View Live
                      </motion.a>
                    )}
                    {selectedProject.githubUrl && (
                      <motion.a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-6 py-3 border border-green-400 text-green-400 rounded-lg text-center font-semibold hover:bg-green-500 hover:text-white transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        View Code
                      </motion.a>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-midnight dark:text-cream mb-4">
                      {selectedProject.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-midnight dark:text-cream mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech: string) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-blue-400/10 text-blue-400 text-sm rounded-full border border-blue-400/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-midnight dark:text-cream mb-3">Project Highlights</h4>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start space-x-2">
                        <span className="text-orange mt-1">•</span>
                        <span>Responsive design optimized for all devices</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-orange mt-1">•</span>
                        <span>Modern tech stack with best practices</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-orange mt-1">•</span>
                        <span>Optimized for performance and accessibility</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-orange mt-1">•</span>
                        <span>Clean, maintainable code structure</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
  );
}