import { Component, signal } from '@angular/core';
import { RegisterFormData } from '../../interfaces/register-form-data.interface';
import { form, FormField } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

const initialState: RegisterFormData = {
  username: '',
  age: 18,
  email: [''],
  newsletter: false,
  agreeToTermsAndConditions: false,
};

@Component({
  imports: [FormField, JsonPipe],
  selector: 'app-registration-form',
  styleUrl: './registration-form.scss',
  templateUrl: './registration-form.html',
})
export class RegistrationForm {
  protected readonly registrationModel = signal<RegisterFormData>(initialState);
  protected readonly registrationForm = form(this.registrationModel);
}
