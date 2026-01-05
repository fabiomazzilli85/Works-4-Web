import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Project } from '../../models/project.model';
import { ProjectModalComponent } from '../project-modal/project-modal.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProjectModalComponent],
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnChanges {
  @Input() projects: Project[] = [];
  @Output() projectDeleted = new EventEmitter<string>();

  filteredProjects: Project[] = [];
  searchTerm: string = '';
  sortByDifficulty: string = 'none';
  selectedStacks: Set<string> = new Set();
  availableStacks: string[] = [];

  // Modal state
  selectedProject: Project | null = null;
  isModalOpen: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['projects']) {
      this.updateAvailableStacks();
      this.applyFilters();
    }
  }

  updateAvailableStacks(): void {
    const stacksSet = new Set<string>();
    this.projects.forEach(project => {
      project.techStack.forEach(stack => stacksSet.add(stack));
    });
    this.availableStacks = Array.from(stacksSet).sort();
  }

  toggleStack(stack: string): void {
    if (this.selectedStacks.has(stack)) {
      this.selectedStacks.delete(stack);
    } else {
      this.selectedStacks.add(stack);
    }
    this.applyFilters();
  }

  isStackSelected(stack: string): boolean {
    return this.selectedStacks.has(stack);
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onSortChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.projects];

    // Filter by search term
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(term));
    }

    // Filter by selected stacks
    if (this.selectedStacks.size > 0) {
      result = result.filter(project => {
        return project.techStack.some(stack => this.selectedStacks.has(stack));
      });
    }

    // Sort by difficulty
    if (this.sortByDifficulty === 'asc') {
      result.sort((a, b) => a.difficulty - b.difficulty);
    } else if (this.sortByDifficulty === 'desc') {
      result.sort((a, b) => b.difficulty - a.difficulty);
    }

    this.filteredProjects = result;
  }

  getDifficultyStars(difficulty: number): string[] {
    return Array(5).fill('').map((_, i) => i < difficulty ? 'filled' : 'empty');
  }

  openModal(project: Project): void {
    this.selectedProject = project;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedProject = null;
  }

  onDeleteProject(projectId: string): void {
    this.projectDeleted.emit(projectId);
  }
}
