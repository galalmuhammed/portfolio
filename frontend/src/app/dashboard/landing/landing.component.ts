import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Landing } from '../../models/models';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit {
  currentLanding: Landing = {
    name: '',
    title: '',
    tagline: ''
  };
  isEditing = false;
  editingId = '';
  hasExistingData = false;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadLanding();
  }

  loadLanding() {
    this.apiService.get<Landing>('landing').subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          const existingLanding = data[0];
          this.currentLanding = { ...existingLanding };
          this.editingId = existingLanding._id || '';
          this.isEditing = true;
          this.hasExistingData = true;
        } else {
          this.resetForm();
          this.hasExistingData = false;
        }
      },
      error: (error) => {
        console.error('Error loading landing:', error);
        this.hasExistingData = false;
      }
    });
  }

  addLanding() {
    this.apiService.post<Landing>('landing', this.currentLanding).subscribe({
      next: (data) => {
        if (data && data._id) {
          this.editingId = data._id;
          this.isEditing = true;
          this.hasExistingData = true;
        }
      },
      error: (error) => {
        console.error('Error adding landing:', error);
      }
    });
  }

  updateLanding() {
    if (!this.editingId) return;

    this.apiService.put<Landing>('landing', this.editingId, this.currentLanding).subscribe({
      next: () => {
      },
      error: (error) => {
        console.error('Error updating landing:', error);
      }
    });
  }

  resetForm() {
    this.currentLanding = {
      name: '',
      title: '',
      tagline: ''
    };
    this.isEditing = false;
    this.editingId = '';
    this.hasExistingData = false;
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  onSubmit() {
    if (this.isEditing) {
      this.updateLanding();
    } else {
      this.addLanding();
    }
  }
}
