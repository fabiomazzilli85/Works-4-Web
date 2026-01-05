import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './project-form.component.html',
  styleUrls: ['./project-form.component.css']
})
export class ProjectFormComponent {
  @Output() projectSubmitted = new EventEmitter<any>();

  formData = {
    name: '',
    description: '',
    techStack: '',
    difficulty: 1,
    team: ''
  };

  onSubmit(): void {
    if (this.formData.name && this.formData.description && this.formData.techStack) {
      const project = {
        name: this.formData.name,
        description: this.formData.description,
        techStack: this.formData.techStack.split(',').map(t => t.trim()).filter(t => t),
        difficulty: this.formData.difficulty,
        team: this.formData.team || undefined
      };

      this.projectSubmitted.emit(project);
      this.resetForm();
    }
  }

  resetForm(): void {
    this.formData = {
      name: '',
      description: '',
      techStack: '',
      difficulty: 1,
      team: ''
    };
  }
}
