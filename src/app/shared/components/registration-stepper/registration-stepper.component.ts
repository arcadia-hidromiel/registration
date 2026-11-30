import { Component, input } from '@angular/core';

export interface RegistrationStepItem {
  number: number;
  label: string;
}

@Component({
  selector: 'app-registration-stepper',
  templateUrl: './registration-stepper.component.html',
  styleUrl: './registration-stepper.component.css'
})
export class RegistrationStepperComponent {
  readonly currentStep = input.required<number>();

  readonly steps: RegistrationStepItem[] = [
    { number: 1, label: 'Términos y Condiciones' },
    { number: 2, label: 'Aviso de Privacidad' },
    { number: 3, label: 'Captura' },
    { number: 4, label: 'Confirmación' }
  ];
}
