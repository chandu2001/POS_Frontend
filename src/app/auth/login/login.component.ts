import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Router } from '@angular/router';
import { AuthService, UserRole } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDividerModule,
    MatCheckboxModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly isLoading = signal(false);
  readonly showPassword = signal(false);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    role: ['cashier' as UserRole, Validators.required],
    rememberMe: [false]
  });

  // Quick login options for demo purposes
  readonly quickLoginOptions = [
    {
      name: 'John Manager',
      role: 'manager' as UserRole,
      icon: 'admin_panel_settings',
      description: 'Full access to all features'
    },
    {
      name: 'Sarah Cashier',
      role: 'cashier' as UserRole,
      icon: 'point_of_sale',
      description: 'Billing and order management'
    }
  ];

  readonly roleDescriptions = {
    manager: {
      icon: 'admin_panel_settings',
      features: ['Product Management', 'Sales Reports', 'Analytics Dashboard', 'Staff Management']
    },
    cashier: {
      icon: 'point_of_sale',
      features: ['Order Processing', 'Payment Handling', 'Customer Service', 'Receipt Printing']
    }
  };

  async login() {
    if (this.form.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.isLoading.set(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const { name, role, rememberMe } = this.form.getRawValue();
      this.auth.login(name!, role!);
      
      this.snackBar.open(`Welcome ${name}! Logged in as ${role}`, 'Close', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });

      // Navigate based on role
      const route = role === 'manager' ? '/products' : '/billing';
      this.router.navigateByUrl(route);
      
    } catch (error) {
      this.snackBar.open('Login failed. Please try again.', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  quickLogin(option: { name: string; role: UserRole }) {
    this.form.patchValue({
      name: option.name,
      role: option.role
    });
    this.login();
  }

  togglePasswordVisibility() {
    this.showPassword.update(show => !show);
  }

  private markFormGroupTouched() {
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      control?.markAsTouched();
    });
  }

  getFieldErrorMessage(fieldName: string): string {
    const control = this.form.get(fieldName);
    if (control?.errors && control.touched) {
      if (control.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (control.errors['minlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors['minlength'].requiredLength} characters`;
      }
    }
    return '';
  }
}
