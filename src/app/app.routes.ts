import { Routes } from '@angular/router';
import { TermsAndConditionsComponent } from './features/terms-and-conditions/terms-and-conditions.component';
import { PrivacyNoticeComponent } from './features/privacy-notice/privacy-notice.component';
import { UserCaptureComponent } from './features/user-capture/user-capture.component';
import { RegistrationConfirmationComponent } from './features/registration-confirmation/registration-confirmation.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'terms' },
  { path: 'terms', component: TermsAndConditionsComponent },
  { path: 'privacy', component: PrivacyNoticeComponent },
  { path: 'capture', component: UserCaptureComponent },
  { path: 'confirmation', component: RegistrationConfirmationComponent },
  { path: '**', redirectTo: 'terms' }
];
