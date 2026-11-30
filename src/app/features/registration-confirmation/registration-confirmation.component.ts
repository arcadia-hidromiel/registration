import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RegistrationStepperComponent } from '../../shared/components/registration-stepper/registration-stepper.component';
import { RegistrationStateService } from '../../core/services/registration-state.service';

@Component({
  selector: 'app-registration-confirmation',
  imports: [RegistrationStepperComponent],
  templateUrl: './registration-confirmation.component.html',
  styleUrl: './registration-confirmation.component.css'
})
export class RegistrationConfirmationComponent {
  private readonly router = inject(Router);
  readonly registrationState = inject(RegistrationStateService);

  onEdit(): void {
    this.router.navigate(['/capture']);
  }

  onRegister(): void {
    // Pendiente de implementar por el desarrollador
  }
}
