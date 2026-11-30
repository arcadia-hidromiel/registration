import { Injectable, computed, signal } from '@angular/core';

export type PersonType = 'fisica' | 'moral';

export interface UserRegistrationData {
  personType: PersonType;
  companyName: string;
  firstName: string;
  paternalLastName: string;
  maternalLastName: string;
  phone: string;
  email: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
}

const INITIAL_PRELOADED_DATA: UserRegistrationData = {
  personType: 'fisica',
  companyName: '',
  firstName: 'Jorge',
  paternalLastName: 'Mendoza',
  maternalLastName: '',
  phone: '',
  email: 'contacto@hidromiel.mx',
  termsAccepted: false,
  privacyAccepted: false
};

@Injectable({
  providedIn: 'root'
})
export class RegistrationStateService {
  readonly data = signal<UserRegistrationData>({ ...INITIAL_PRELOADED_DATA });

  readonly fullName = computed(() => {
    const d = this.data();
    return [d.firstName, d.paternalLastName, d.maternalLastName]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(' ');
  });

  updateData(partial: Partial<UserRegistrationData>): void {
    this.data.update((current) => ({ ...current, ...partial }));
  }

  reset(): void {
    this.data.set({ ...INITIAL_PRELOADED_DATA });
  }
}
