import { Reveal } from "@/components/utils/Reveal"; 
import styles from "./hero.module.scss";
import ReactTypingEffect from 'react-typing-effect';
import Image from "next/image";
import { BsChevronDown } from "react-icons/bs";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas dimensions
    const setCanvasDimensions = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);
    
    // Create particles
    const particlesArray: any[] = [];
    const numberOfParticles = 50;
    
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      
      constructor() {
        // Add null checks for canvas
        this.x = Math.random() * (canvas?.width ?? window.innerWidth);
        this.y = Math.random() * (canvas?.height ?? window.innerHeight);
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.color = `rgba(255, 255, 255, ${Math.random() * 0.1})`;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Add null checks for canvas dimensions
        const width = canvas?.width ?? window.innerWidth;
        const height = canvas?.height ?? window.innerHeight;
        
        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;
      }
      
      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const init = () => {
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };
    
    init();
    
    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', setCanvasDimensions);
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className={styles.particleCanvas}
    />
  );
};

export const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };
  
  // Mouse parallax effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setMousePosition({ x, y });
    }
  };
  
  // Motion values for smooth animation
  const x = useSpring(useMotionValue(0), { stiffness: 400, damping: 90 });
  const y = useSpring(useMotionValue(0), { stiffness: 400, damping: 90 });
  
  // Transform mouse position to rotation values
  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5]);
  
  // Update motion values when mouse position changes
  useEffect(() => {
    x.set(mousePosition.x);
    y.set(mousePosition.y);
  }, [mousePosition.x, mousePosition.y, x, y]);

  return (
    <section 
      className={`section-wrapper ${styles.hero}`}
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      <ParticleBackground />
      <div className={styles.heroContent}>
        <motion.div 
          className={styles.imageContainer}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            perspective: 1000
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            >
              <Image 
                src="/IMG_8178.jpg" 
                alt="Rudra Sahoo" 
                width={300} 
                height={300}
                className={styles.profileImage}
                style={{ transform: "translateZ(20px)" }}
              />
            </motion.div>
          </Reveal>
        </motion.div>
        
        <div className={styles.copyWrapper}>
          <Reveal>
            <motion.h1 
              className={styles.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Hey, I&apos;m Rudra<motion.span
                animate={{ 
                  color: ["#6366f1", "#a855f7", "#6366f1"],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >.</motion.span>
            </motion.h1>
          </Reveal>
          <Reveal>
            <motion.h2 
              className={styles.subTitle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              I&apos;m a <span className={styles.typingWrapper}><ReactTypingEffect
                text={[
                  "Full Stack Developer.",
                  "Startup Enthusiast.",
                  "DevOps Engineer.",
                  "Creative Problem Solver.",
                  "Tech Innovator."
                ]}
                speed={40}
                eraseSpeed={40}
                eraseDelay={900}
                typingDelay={300}
              /></span>
            </motion.h2>
          </Reveal>
          
          <Reveal>
            <motion.div 
              className={styles.heroButtons}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.button
                className={styles.primaryButton}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View My Work
              </motion.button>
              <motion.button
                className={styles.secondaryButton}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get In Touch
              </motion.button>
            </motion.div>
          </Reveal>
        </div>
      </div>
      <motion.div 
        className={styles.scrollIndicator} 
        onClick={scrollToAbout}
        whileHover={{ scale: 1.1, y: -5 }}
        transition={{ duration: 0.3 }}
        animate={{ y: [0, -10, 0] }}
        style={{ 
          animationDuration: "2s",
          animationIterationCount: "infinite",
          animationTimingFunction: "ease-in-out"
        }}
      >
        <BsChevronDown />
        <span>Scroll down</span>
      </motion.div> 
    </section>
  );
};
