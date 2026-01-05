import { Component, OnInit } from '@angular/core';
import { ProjectFormComponent } from './components/project-form/project-form.component';
import { ProjectListComponent } from './components/project-list/project-list.component';
import { ProjectService } from './services/project.service';
import { Project } from './models/project.model';

@Component({
  selector: 'app-root',
  imports: [ProjectFormComponent, ProjectListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  projects: Project[] = [];

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projects = this.projectService.getProjects();
  }

  onProjectSubmitted(projectData: any): void {
    this.projectService.addProject(projectData);
    this.loadProjects();
  }

  onProjectDeleted(projectId: string): void {
    this.projectService.deleteProject(projectId);
    this.loadProjects();
  }
}
