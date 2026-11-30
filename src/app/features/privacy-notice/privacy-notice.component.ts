import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RegistrationStepperComponent } from '../../shared/components/registration-stepper/registration-stepper.component';
import { RegistrationStateService } from '../../core/services/registration-state.service';

@Component({
  selector: 'app-privacy-notice',
  imports: [RegistrationStepperComponent],
  templateUrl: './privacy-notice.component.html',
  styleUrl: './privacy-notice.component.css'
})
export class PrivacyNoticeComponent {
  private readonly router = inject(Router);
  private readonly registrationState = inject(RegistrationStateService);

  readonly privacyUrl =
    'https://www.americanexpress.com/mx/empresa/avisos-de-privacidad.html?inav=mx_legalfooter_privacy';

  blockClipboard(event: Event): void {
    event.preventDefault();
  }

  onReject(): void {
    // Pendiente de implementar por el desarrollador
  }

  onAccept(): void {
    this.registrationState.updateData({ privacyAccepted: true });
    this.router.navigate(['/capture']);
  }
}
