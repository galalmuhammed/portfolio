import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Education } from '../../models/models';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent implements OnInit {
  educationList: Education[] = [];
  currentEducation: Education = {
    universityName: '',
    startingYear: new Date().getFullYear(),
    endingYear: new Date().getFullYear(),
    major: '',
    studying: ''
  };
  isEditing = false;
  editingId = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadEducation();
  }

  loadEducation() {
    this.apiService.get<Education>('education').subscribe({
      next: (data) => {
        this.educationList = data;
      },
      error: (error) => {
        console.error('Error loading education:', error);
      }
    });
  }

  addEducation() {
    this.apiService.post<Education>('education', this.currentEducation).subscribe({
      next: () => {
        this.loadEducation();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error adding education:', error);
      }
    });
  }

  editEducation(education: Education) {
    this.currentEducation = { ...education };
    this.isEditing = true;
    this.editingId = education._id || '';
  }

  updateEducation() {
    if (!this.editingId) return;
    
    this.apiService.put<Education>('education', this.editingId, this.currentEducation).subscribe({
      next: () => {
        this.loadEducation();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error updating education:', error);
      }
    });
  }

  deleteEducation(id: string) {
    if (confirm('Are you sure you want to delete this education entry?')) {
      this.apiService.delete<Education>('education', id).subscribe({
        next: () => {
          this.loadEducation();
        },
        error: (error) => {
          console.error('Error deleting education:', error);
        }
      });
    }
  }

  resetForm() {
    this.currentEducation = {
      universityName: '',
      startingYear: new Date().getFullYear(),
      endingYear: new Date().getFullYear(),
      major: '',
      studying: ''
    };
    this.isEditing = false;
    this.editingId = '';
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  onSubmit() {
    if (this.isEditing) {
      this.updateEducation();
    } else {
      this.addEducation();
    }
  }
}
