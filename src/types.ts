export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  image: string;
  mobileImage?: string;
  techStack: string[];
  features: string[];
  architecture: string;
  problem: string;
  solution: string;
  challenges: string;
  learnings: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  period: string;
  type: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  level: number;
  experienceYears: string;
  iconName: string;
  color: string;
  codeExample?: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface GithubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  languageColor: string;
  updatedAt: string;
}

export interface DeveloperQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: 'Clean Code' | 'Architecture' | 'Passion' | 'Debugging';
  favoriteCount: number;
}

export type PageKey = 'home' | 'about' | 'experience' | 'skills' | 'projects' | 'services' | 'education' | 'contact';
