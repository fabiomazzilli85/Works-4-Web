import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-modal.component.html',
  styleUrls: ['./project-modal.component.css']
})
export class ProjectModalComponent {
  @Input() project: Project | null = null;
  @Input() isOpen: boolean = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() deleteProject = new EventEmitter<string>();

  showDeleteConfirm: boolean = false;

  close(): void {
    this.showDeleteConfirm = false;
    this.closeModal.emit();
  }

  shareWhatsApp(): void {
    if (!this.project) return;

    const message = `
🚀 *${this.project.name}*

📝 ${this.project.description}

💻 *Stack Tecnologici:*
${this.project.techStack.map(tech => `• ${tech}`).join('\n')}

⭐ *Difficoltà:* ${this.project.difficulty}/5

${this.project.team ? `👥 *Team:* ${this.project.team}` : ''}

📅 Creato il: ${new Date(this.project.createdAt).toLocaleDateString('it-IT')}
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  }

  exportPDF(): void {
    if (!this.project) return;

    // Create a simple HTML content for PDF
    const content = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${this.project.name}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
          h1 { color: #1f2937; border-bottom: 3px solid #3b82f6; padding-bottom: 10px; }
          .section { margin: 20px 0; }
          .label { font-weight: bold; color: #374151; margin-top: 15px; }
          .tech-stack { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
          .tech-badge { background: #dbeafe; color: #1e40af; padding: 4px 12px; border-radius: 12px; font-size: 14px; }
          .stars { color: #fbbf24; font-size: 20px; }
          .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>${this.project.name}</h1>

        <div class="section">
          <div class="label">Descrizione:</div>
          <p>${this.project.description}</p>
        </div>

        <div class="section">
          <div class="label">Stack Tecnologici:</div>
          <div class="tech-stack">
            ${this.project.techStack.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
          </div>
        </div>

        <div class="section">
          <div class="label">Difficoltà:</div>
          <div class="stars">${'★'.repeat(this.project.difficulty)}${'☆'.repeat(5 - this.project.difficulty)} (${this.project.difficulty}/5)</div>
        </div>

        ${this.project.team ? `
        <div class="section">
          <div class="label">Team:</div>
          <p>${this.project.team}</p>
        </div>
        ` : ''}

        <div class="section">
          <div class="label">Data di creazione:</div>
          <p>${new Date(this.project.createdAt).toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
        </div>

        <div class="footer">
          Generato da Web Projects Manager - Fabio Mazzilli
        </div>
      </body>
      </html>
    `;

    // Open in new window for printing
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(content);
      printWindow.document.close();
      printWindow.focus();

      // Wait for content to load then print
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  }

  confirmDelete(): void {
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
  }

  executeDelete(): void {
    if (this.project) {
      this.deleteProject.emit(this.project.id);
      this.showDeleteConfirm = false;
      this.close();
    }
  }

  getDifficultyStars(difficulty: number): string[] {
    return Array(5).fill('').map((_, i) => i < difficulty ? 'filled' : 'empty');
  }
}
