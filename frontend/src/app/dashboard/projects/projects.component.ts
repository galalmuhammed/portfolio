import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Project } from '../../models/models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  projectsList: Project[] = [];
  currentProject: Project = {
    projectImage: '',
    projectTitle: '',
    projectDescription: '',
    technology: {}
  };
  isEditing = false;
  editingId = '';
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  technologies: string[] = [];
  newTechnology: string = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.apiService.get<Project>('projects').subscribe({
      next: (data) => {
        this.projectsList = data;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
      }
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.createImagePreview(file);
    }
  }

  createImagePreview(file: File) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.imagePreview = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  addTechnology() {
    if (this.newTechnology.trim() && !this.technologies.includes(this.newTechnology.trim())) {
      this.technologies.push(this.newTechnology.trim());
      this.newTechnology = '';
    }
  }

  removeTechnology(tech: string) {
    this.technologies = this.technologies.filter(t => t !== tech);
  }

  addProject() {
    if (!this.selectedFile && !this.currentProject.projectImage) {
      alert('Please select an image');
      return;
    }

    if (this.technologies.length === 0) {
      alert('Please add at least one technology');
      return;
    }

    // Convert technologies array to object
    const technologyObj: any = {};
    this.technologies.forEach((tech, index) => {
      technologyObj[`tech${index + 1}`] = tech;
    });

    const formData = new FormData();
    formData.append('projectTitle', this.currentProject.projectTitle);
    formData.append('projectDescription', this.currentProject.projectDescription);
    formData.append('technology', JSON.stringify(technologyObj));
    
    if (this.selectedFile) {
      formData.append('projectImage', this.selectedFile);
    }

    this.apiService.postWithFile<Project>('projects', formData).subscribe({
      next: () => {
        this.loadProjects();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error adding project:', error);
      }
    });
  }

  editProject(project: Project) {
    this.currentProject = { ...project };
    this.isEditing = true;
    this.editingId = project._id || '';
    this.imagePreview = project.projectImage;
    this.selectedFile = null;
    this.technologies = this.getTechnologiesArray(project.technology);
  }

  updateProject() {
    if (!this.editingId) return;
    
    if (this.technologies.length === 0) {
      alert('Please add at least one technology');
      return;
    }

    // Convert technologies array to object
    const technologyObj: any = {};
    this.technologies.forEach((tech, index) => {
      technologyObj[`tech${index + 1}`] = tech;
    });

    const formData = new FormData();
    formData.append('projectTitle', this.currentProject.projectTitle);
    formData.append('projectDescription', this.currentProject.projectDescription);
    formData.append('technology', JSON.stringify(technologyObj));
    
    if (this.selectedFile) {
      formData.append('projectImage', this.selectedFile);
    }

    this.apiService.putWithFile<Project>('projects', this.editingId, formData).subscribe({
      next: () => {
        this.loadProjects();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error updating project:', error);
      }
    });
  }

  deleteProject(id: string) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.apiService.delete<Project>('projects', id).subscribe({
        next: () => {
          this.loadProjects();
        },
        error: (error) => {
          console.error('Error deleting project:', error);
        }
      });
    }
  }

  getTechnologiesArray(technology: any): string[] {
    if (typeof technology === 'object' && technology !== null) {
      return Object.values(technology);
    }
    return [];
  }

  resetForm() {
    this.currentProject = {
      projectImage: '',
      projectTitle: '',
      projectDescription: '',
      technology: {}
    };
    this.isEditing = false;
    this.editingId = '';
    this.selectedFile = null;
    this.imagePreview = null;
    this.technologies = [];
    this.newTechnology = '';
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  onSubmit() {
    if (this.isEditing) {
      this.updateProject();
    } else {
      this.addProject();
    }
  }

  removeImage() {
    this.selectedFile = null;
    this.imagePreview = null;
    this.currentProject.projectImage = '';
  }
}
