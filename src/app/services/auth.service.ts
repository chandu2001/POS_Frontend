import { Injectable, signal, computed } from '@angular/core';

export type UserRole = 'cashier' | 'manager';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSignal = signal<UserProfile | null>(null);

  readonly user = computed(() => this.userSignal());
  readonly role = computed<UserRole | null>(() => this.userSignal()?.role ?? null);
  readonly isAuthenticated = computed(() => this.userSignal() !== null);

  login(name: string, role: UserRole) {
    const id = `u-${Math.random().toString(36).slice(2, 8)}`;
    this.userSignal.set({ id, name, role });
  }

  logout() { this.userSignal.set(null); }

  setRole(role: UserRole) {
    const current = this.userSignal();
    if (!current) return;
    this.userSignal.set({ ...current, role });
  }
}

