"use client";

import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/Hero';
import ProjectsSection from '@/components/sections/ProjectsSection';
import { useGSAPScrollAnimation } from '@/hooks/useGSAPScrollAnimation';

export default function Home() {
  // Use the GSAP scroll animation hook
  useGSAPScrollAnimation();

  const projects = [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.",
      image: "/IMG_8178.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "https://github.com/rudra-sahoo",
      liveUrl: "https://example.com"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "A collaborative task management application built with Next.js and Firebase. Real-time updates and team collaboration features.",
      image: "/IMG-8276.jpg",
      technologies: ["Next.js", "Firebase", "TypeScript", "Tailwind"],
      githubUrl: "https://github.com/rudra-sahoo",
      liveUrl: "https://example.com"
    },
    {
      id: "3",
      title: "Portfolio Website",
      description: "Modern portfolio website with smooth animations and responsive design. Built with React and Framer Motion.",
      image: "/IMG_8178.jpg",
      technologies: ["React", "Framer Motion", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/rudra-sahoo",
      liveUrl: "https://example.com"
    }
  ];

  return (
    <div className="portfolio-wrapper" style={{ margin: 0, padding: 0, backgroundColor: 'var(--gray-800)' }}>
      <Navigation />
      
      {/* Hero/About Section */}
      <HeroSection />
      
      {/* Projects Section */}
      <ProjectsSection projects={projects} />
      
      {/* Footer - no gap */}
      <Footer />
    </div>
  );
}