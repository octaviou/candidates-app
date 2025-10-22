import { Component, Input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, AbstractControl, ControlContainer, FormGroupDirective } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss'
})
export class FormFieldComponent {
  @Input() label = '';
  @Input() controlName!: string;
  @Input() placeholder = '';
  @Input() type: 'text' = 'text';

  @Input() errorMessages: Record<string, string> = {};

  constructor(private readonly controlContainer: ControlContainer) {}

  get control(): AbstractControl | null {
    const formGroup = (this.controlContainer as FormGroupDirective)?.control;
    return formGroup ? formGroup.get(this.controlName) : null;
  }

  getFirstErrorMessage(): string | null {
    const ctrl = this.control;
    if (!ctrl || !ctrl.errors) return null;
    const errorKeys = Object.keys(ctrl.errors);
    for (const key of errorKeys) {
      if (this.errorMessages[key]) {
        return this.errorMessages[key];
      }
    }
    return null;
  }
}
