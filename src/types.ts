export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags?: string[];
  isCustom?: boolean;
  url?: string;
  github?: string;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  duration: string;
  thumbnail: string;
  isCustom?: boolean;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  createdAt: string;
}

export interface PortfolioData {
  projects: Project[];
  videos: Video[];
  stats: Stat[];
  contacts: ContactMessage[];
}
