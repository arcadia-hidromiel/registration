import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RegistrationStepperComponent } from '../../shared/components/registration-stepper/registration-stepper.component';
import { RegistrationStateService } from '../../core/services/registration-state.service';

@Component({
  selector: 'app-terms-and-conditions',
  imports: [RegistrationStepperComponent],
  templateUrl: './terms-and-conditions.component.html',
  styleUrl: './terms-and-conditions.component.css'
})
export class TermsAndConditionsComponent {
  private readonly router = inject(Router);
  private readonly registrationState = inject(RegistrationStateService);

  blockClipboard(event: Event): void {
    event.preventDefault();
  }

  onReject(): void {
    // Pendiente de implementar por el desarrollador
  }

  onAccept(): void {
    this.registrationState.updateData({ termsAccepted: true });
    this.router.navigate(['/privacy']);
  }
}
