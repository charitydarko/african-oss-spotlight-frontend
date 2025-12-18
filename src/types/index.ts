// Core types for African OSS Spotlight

export interface Creator {
  id: string;
  name: string;
  handle: string; // GitHub username
  avatar: string;
  country: string;
  region: AfricanRegion;
  bio: string;
  techStack: string[];
  socialLinks: {
    github: string;
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  projects: string[]; // Project IDs
  featuredProjectId?: string;
  verified: boolean;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  repositoryUrl: string;
  techStack: string[];
  license: string;
  creatorId: string;
  stars: number;
  forks: number;
  language: string;
  topics: string[];
  createdAt: string;
  updatedAt: string;
}

export type AfricanRegion =
  | 'West Africa'
  | 'East Africa'
  | 'North Africa'
  | 'Southern Africa'
  | 'Central Africa';

export interface Country {
  name: string;
  code: string;
  region: AfricanRegion;
  flag: string;
}

export interface NominationForm {
  creatorName: string;
  githubHandle: string;
  reason: string;
  nominator: {
    name: string;
    email: string;
  };
}

export interface FilterOptions {
  regions: AfricanRegion[];
  countries: string[];
  techStack: string[];
  searchQuery: string;
}
