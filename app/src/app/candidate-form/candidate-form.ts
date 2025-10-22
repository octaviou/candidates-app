import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormFieldComponent } from '../form-field/form-field';
import { CandidateService } from '../services/candidate.service';

@Component({
  selector: 'app-candidate-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, FormFieldComponent],
  templateUrl: './candidate-form.html',
  styleUrl: './candidate-form.scss'
})
export class CandidateForm {
  userForm: FormGroup;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  private readonly fb = inject(FormBuilder);
  private readonly candidateUploadService = inject(CandidateService);

  constructor() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      surname: ['', [Validators.required, Validators.minLength(2)]],
      file: [null, [Validators.required]]
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Check if file is XLS
      const allowedTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      
      if (!allowedTypes.includes(file.type) && !file.name.toLowerCase().endsWith('.xls')) {
        this.userForm.get('file')?.setErrors({ invalidFileType: true });
        return;
      }
      
      this.userForm.patchValue({ file: file });
      this.userForm.get('file')?.updateValueAndValidity();
    }
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const { file, name, surname } = this.userForm.value;
      this.candidateUploadService.postCandidate(file, name, surname).subscribe({
        next: (response) => {
          this.resetForm();
          this.candidateUploadService.addCandidate(response);
        },
        error: (error) => {
          console.error('Upload failed:', error);
        }
      });
    }
  }

  private resetForm(): void {
    this.userForm.reset();
    this.userForm.markAsPristine();
    this.userForm.markAsUntouched();
  
    Object.keys(this.userForm.controls).forEach(key => {
      this.userForm.get(key)?.setErrors(null);
    });
    
    if (this.fileInput) {
      this.fileInput.nativeElement.value = ''; // hack...
    }
  }
}
