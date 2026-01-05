import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private readonly STORAGE_KEY = 'web-projects';

  constructor() { }

  getProjects(): Project[] {
    const projects = localStorage.getItem(this.STORAGE_KEY);
    if (projects) {
      return JSON.parse(projects).map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt)
      }));
    }
    return [];
  }

  addProject(project: Omit<Project, 'id' | 'createdAt'>): void {
    const projects = this.getProjects();
    const newProject: Project = {
      ...project,
      id: this.generateId(),
      createdAt: new Date()
    };
    projects.push(newProject);
    this.saveProjects(projects);
  }

  deleteProject(id: string): void {
    const projects = this.getProjects().filter(p => p.id !== id);
    this.saveProjects(projects);
  }

  private saveProjects(projects: Project[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(projects));
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
