export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  difficulty: number;
  team?: string;
  createdAt: Date;
}
