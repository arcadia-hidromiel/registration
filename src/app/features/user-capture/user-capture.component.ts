import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormField, disabled, form, maxLength, pattern, required } from '@angular/forms/signals';
import { RegistrationStepperComponent } from '../../shared/components/registration-stepper/registration-stepper.component';
import { PersonType, RegistrationStateService } from '../../core/services/registration-state.service';

interface UserCaptureModel {
  personType: PersonType;
  companyName: string;
  firstName: string;
  paternalLastName: string;
  maternalLastName: string;
  phone: string;
  email: string;
}

@Component({
  selector: 'app-user-capture',
  imports: [RegistrationStepperComponent, FormField],
  templateUrl: './user-capture.component.html',
  styleUrl: './user-capture.component.css'
})
export class UserCaptureComponent {
  private readonly router = inject(Router);
  private readonly registrationState = inject(RegistrationStateService);

  readonly captureModel = signal<UserCaptureModel>({
    personType: this.registrationState.data().personType,
    companyName: this.registrationState.data().companyName,
    firstName: this.registrationState.data().firstName,
    paternalLastName: this.registrationState.data().paternalLastName,
    maternalLastName: this.registrationState.data().maternalLastName,
    phone: this.registrationState.data().phone,
    email: this.registrationState.data().email
  });

  readonly captureForm = form(this.captureModel, (schemaPath) => {
    // Campos precargados (solo lectura / deshabilitados)
    disabled(schemaPath.firstName);
    disabled(schemaPath.paternalLastName);
    disabled(schemaPath.email);

    // Razón Social requerida únicamente para Persona Moral
    required(schemaPath.companyName, {
      message: 'La Razón Social es requerida.',
      when: ({ valueOf }) => valueOf(schemaPath.personType) === 'moral'
    });

    // Teléfono requerido (10 dígitos)
    required(schemaPath.phone, {
      message: 'El Teléfono es requerido.'
    });
    maxLength(schemaPath.phone, 10);
    pattern(schemaPath.phone, /^\d{10}$/, {
      message: 'Ingresa un número de teléfono válido de 10 dígitos.'
    });
  });

  selectPersonType(type: PersonType): void {
    this.captureModel.update((current) => ({
      ...current,
      personType: type
    }));
  }

  sanitizePhone(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digits = input.value.replace(/\D/g, '').slice(0, 10);
    if (digits !== input.value) {
      input.value = digits;
    }
    this.captureModel.update((current) => ({
      ...current,
      phone: digits
    }));
  }

  onNext(event: Event): void {
    event.preventDefault();
    if (!this.captureForm().valid()) {
      return;
    }

    const val = this.captureModel();
    this.registrationState.updateData({
      personType: val.personType,
      companyName: val.personType === 'moral' ? val.companyName.trim() : '',
      maternalLastName: val.maternalLastName.trim(),
      phone: val.phone.trim()
    });

    this.router.navigate(['/confirmation']);
  }
}
