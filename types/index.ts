export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: 'web' | 'mobile' | 'design' | 'fullstack';
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'design' | 'tools';
  icon: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  type: 'work' | 'education' | 'project';
}

export interface AnimationVariants {
  [key: string]: any;
  hidden: any;
  visible: any;
  exit?: any;
}

export interface ParticleConfig {
  count: number;
  size: number;
  speed: number;
  color: string;
}