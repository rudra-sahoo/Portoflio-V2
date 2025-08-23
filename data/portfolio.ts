import { Project, Skill, TimelineEvent } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce platform with advanced features including real-time inventory, payment processing, and analytics dashboard.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'fullstack'
  },
  {
    id: '2',
    title: 'AI-Powered Analytics Dashboard',
    description: 'Comprehensive analytics dashboard with machine learning insights and real-time data visualization.',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'D3.js', 'Python', 'TensorFlow', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'web'
  },
  {
    id: '3',
    title: 'Mobile Fitness App',
    description: 'Cross-platform fitness app with workout tracking, nutrition planning, and social features.',
    image: 'https://images.pexels.com/photos/196667/pexels-photo-196667.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'mobile'
  },
  {
    id: '4',
    title: 'Brand Identity Design',
    description: 'Complete brand identity design including logo, color palette, typography, and marketing materials.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Figma', 'Adobe Illustrator', 'Photoshop'],
    liveUrl: '#',
    category: 'design'
  },
  {
    id: '5',
    title: 'Real-Time Collaboration Tool',
    description: 'Web-based collaboration platform with real-time editing, video calls, and project management.',
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'Socket.io', 'WebRTC', 'MongoDB', 'Express'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'fullstack'
  },
  {
    id: '6',
    title: 'Cryptocurrency Trading Bot',
    description: 'Automated trading bot with advanced algorithms, risk management, and performance analytics.',
    image: 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Python', 'TensorFlow', 'APIs', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'fullstack'
  }
];

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'frontend', icon: '⚛️' },
  { name: 'Next.js', level: 90, category: 'frontend', icon: '🔺' },
  { name: 'TypeScript', level: 88, category: 'frontend', icon: '📘' },
  { name: 'Tailwind CSS', level: 92, category: 'frontend', icon: '🎨' },
  { name: 'Framer Motion', level: 85, category: 'frontend', icon: '🎭' },
  { name: 'Node.js', level: 87, category: 'backend', icon: '🟢' },
  { name: 'Python', level: 83, category: 'backend', icon: '🐍' },
  { name: 'PostgreSQL', level: 80, category: 'backend', icon: '🐘' },
  { name: 'MongoDB', level: 85, category: 'backend', icon: '🍃' },
  { name: 'AWS', level: 78, category: 'backend', icon: '☁️' },
  { name: 'Figma', level: 90, category: 'design', icon: '🎨' },
  { name: 'Adobe Creative Suite', level: 85, category: 'design', icon: '🎭' },
  { name: 'UI/UX Design', level: 88, category: 'design', icon: '✨' },
  { name: 'Git', level: 92, category: 'tools', icon: '📝' },
  { name: 'Docker', level: 75, category: 'tools', icon: '🐳' },
  { name: 'Webpack', level: 80, category: 'tools', icon: '📦' }
];

export const timeline: TimelineEvent[] = [
  {
    date: '2024',
    title: 'Senior Full-Stack Developer',
    description: 'Leading development of next-generation web applications with focus on performance and user experience.',
    type: 'work'
  },
  {
    date: '2023',
    title: 'Full-Stack Developer',
    description: 'Developed and maintained multiple client projects using modern web technologies and best practices.',
    type: 'work'
  },
  {
    date: '2022',
    title: 'Frontend Developer',
    description: 'Specialized in creating responsive and interactive user interfaces with React and modern CSS.',
    type: 'work'
  },
  {
    date: '2021',
    title: 'Computer Science Degree',
    description: 'Graduated with honors from University with a focus on software engineering and web technologies.',
    type: 'education'
  },
  {
    date: '2020',
    title: 'Freelance Web Developer',
    description: 'Started freelancing and built websites for local businesses and startups.',
    type: 'project'
  },
  {
    date: '2019',
    title: 'First Web Development Project',
    description: 'Created my first professional website and discovered my passion for web development.',
    type: 'project'
  }
];