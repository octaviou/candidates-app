import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormFieldComponent } from './form-field';

@Component({
  selector: 'app-host-component',
  template: `
    <form [formGroup]="form">
      <app-form-field label="Test" controlName="test" />
    </form>
  `,
  standalone: true,
  imports: [ReactiveFormsModule, FormFieldComponent]
})
class HostComponent {
  form = new FormGroup({ test: new FormControl('') });
}

describe('FormFieldComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render inside a form and create successfully', () => {
    expect(host).toBeTruthy();
  });
});
