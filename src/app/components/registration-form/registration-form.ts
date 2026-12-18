import { Component, inject, signal } from '@angular/core';
import { RegisterFormData } from '../../interfaces/register-form-data.interface';
import { form, FormField, schema } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { RegistrationService } from '../../services/registration.service';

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
  protected readonly registrationForm = form(
    this.registrationModel,
    schema(() => {
      /*TODO Schema*/
    }),
    {
      submission: {
        action: async (form) => {
          await this.#registrationService.registerUser(form().value);
          console.log('Registration successful!');
          this.resetForm();
        },
      },
    },
  );
  readonly #registrationService = inject(RegistrationService);

  protected addEmail(): void {
    this.registrationForm.email().value.update((items: string[]) => [...items, '']);
  }

  protected removeEmail(removeIndex: number): void {
    this.registrationForm
      .email()
      .value.update((items: string[]) => items.filter((_, index) => index !== removeIndex));
  }

  protected resetForm() {
    this.registrationModel.set(initialState);
    this.registrationForm().reset();
  }
}
