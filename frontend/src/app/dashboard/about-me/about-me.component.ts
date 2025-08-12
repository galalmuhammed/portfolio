import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AboutMe } from '../../models/models';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.css'
})
export class AboutMeComponent implements OnInit {
  currentAboutMe: AboutMe = {
    image: '',
    info: ''
  };
  isEditing = false;
  editingId = '';
  hasExistingData = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadAboutMe();
  }

  loadAboutMe() {
    this.apiService.get<AboutMe>('aboutme').subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          const existingAboutMe = data[0];
          this.currentAboutMe = { ...existingAboutMe };
          this.editingId = existingAboutMe._id || '';
          this.isEditing = true;
          this.hasExistingData = true;
          this.imagePreview = existingAboutMe.image;
        } else {
          this.resetForm();
          this.hasExistingData = false;
        }
      },
      error: (error) => {
        console.error('Error loading about me:', error);
        this.hasExistingData = false;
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

  addAboutMe() {
    if (!this.selectedFile && !this.currentAboutMe.image) {
      alert('Please select an image');
      return;
    }

    const formData = new FormData();
    formData.append('info', this.currentAboutMe.info);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.apiService.postWithFile<AboutMe>('aboutme', formData).subscribe({
      next: (data) => {
        if (data && data._id) {
          this.editingId = data._id;
          this.isEditing = true;
          this.hasExistingData = true;
          this.currentAboutMe = { ...data };
          this.imagePreview = data.image;
        }
      },
      error: (error) => {
        console.error('Error adding about me:', error);
      }
    });
  }

  updateAboutMe() {
    if (!this.editingId) return;

    const formData = new FormData();
    formData.append('info', this.currentAboutMe.info);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.apiService.putWithFile<AboutMe>('aboutme', this.editingId, formData).subscribe({
      next: (data) => {
        if (data) {
          this.currentAboutMe = { ...data };
          this.imagePreview = data.image;
        }
      },
      error: (error) => {
        console.error('Error updating about me:', error);
      }
    });
  }

  resetForm() {
    this.currentAboutMe = {
      image: '',
      info: ''
    };
    this.isEditing = false;
    this.editingId = '';
    this.hasExistingData = false;
    this.selectedFile = null;
    this.imagePreview = null;
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  onSubmit() {
    if (this.isEditing) {
      this.updateAboutMe();
    } else {
      this.addAboutMe();
    }
  }

  removeImage() {
    this.selectedFile = null;
    this.imagePreview = null;
    this.currentAboutMe.image = '';
  }
}
