import { Component, Inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatStepperModule } from '@angular/material/stepper';
import { MatCardModule } from '@angular/material/card';
import { CartItem } from '../../services/cart.service';

export interface PaymentDialogData {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  tableNumber?: number;
}

export interface PaymentResult {
  success: boolean;
  customerDetails: {
    name: string;
    phone: string;
    email?: string;
  };
  paymentMethod: 'cash' | 'card' | 'digital';
  tableNumber?: number;
  orderNotes?: string;
}

@Component({
  selector: 'app-payment-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule,
    MatIconModule,
    MatDividerModule,
    MatStepperModule,
    MatCardModule
  ],
  template: `
    <div class="payment-dialog">
      <mat-dialog-content>
        <h2 mat-dialog-title>
          <mat-icon>payment</mat-icon>
          Complete Payment
        </h2>

        <mat-stepper #stepper [linear]="true" orientation="vertical">
          <!-- Step 1: Customer Details -->
          <mat-step [stepControl]="customerForm" label="Customer Details">
            <form [formGroup]="customerForm" class="customer-form">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Customer Name</mat-label>
                <input matInput formControlName="name" placeholder="Enter customer name" required>
                <mat-icon matSuffix>person</mat-icon>
                <mat-error *ngIf="customerForm.get('name')?.hasError('required')">
                  Customer name is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Phone Number</mat-label>
                <input matInput formControlName="phone" placeholder="Enter phone number" required>
                <mat-icon matSuffix>phone</mat-icon>
                <mat-error *ngIf="customerForm.get('phone')?.hasError('required')">
                  Phone number is required
                </mat-error>
                <mat-error *ngIf="customerForm.get('phone')?.hasError('pattern')">
                  Please enter a valid phone number
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email (Optional)</mat-label>
                <input matInput formControlName="email" placeholder="Enter email address" type="email">
                <mat-icon matSuffix>email</mat-icon>
                <mat-error *ngIf="customerForm.get('email')?.hasError('email')">
                  Please enter a valid email address
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width" *ngIf="data.tableNumber">
                <mat-label>Table Number</mat-label>
                <input matInput [value]="data.tableNumber" readonly>
                <mat-icon matSuffix>table_restaurant</mat-icon>
              </mat-form-field>

              <div class="step-actions">
                <button mat-flat-button color="primary" matStepperNext [disabled]="!customerForm.valid">
                  Next
                  <mat-icon>arrow_forward</mat-icon>
                </button>
              </div>
            </form>
          </mat-step>

          <!-- Step 2: Order Summary -->
          <mat-step label="Order Summary">
            <div class="order-summary">
              <h3>Order Items</h3>
              <div class="order-items">
                <div *ngFor="let item of data.items" class="order-item">
                  <div class="item-details">
                    <span class="item-name">{{ item.name }}</span>
                    <span class="item-quantity">Qty: {{ item.quantity }}</span>
                  </div>
                  <span class="item-total">\${{ (item.price * item.quantity) | number:'1.2-2' }}</span>
                </div>
              </div>

              <mat-divider></mat-divider>

              <div class="order-totals">
                <div class="total-line">
                  <span>Subtotal:</span>
                  <span>\${{ data.subtotal | number:'1.2-2' }}</span>
                </div>
                <div class="total-line">
                  <span>Tax:</span>
                  <span>\${{ data.tax | number:'1.2-2' }}</span>
                </div>
                <div class="total-line total-final">
                  <span>Total:</span>
                  <span>\${{ data.total | number:'1.2-2' }}</span>
                </div>
              </div>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Order Notes (Optional)</mat-label>
                <textarea matInput formControlName="orderNotes" rows="3" placeholder="Any special instructions..."></textarea>
                <mat-icon matSuffix>note</mat-icon>
              </mat-form-field>

              <div class="step-actions">
                <button mat-stroked-button matStepperPrevious>
                  <mat-icon>arrow_back</mat-icon>
                  Back
                </button>
                <button mat-flat-button color="primary" matStepperNext>
                  Continue to Payment
                  <mat-icon>arrow_forward</mat-icon>
                </button>
              </div>
            </div>
          </mat-step>

          <!-- Step 3: Payment Method -->
          <mat-step [stepControl]="paymentForm" label="Payment">
            <form [formGroup]="paymentForm" class="payment-form">
              <h3>Select Payment Method</h3>
              
              <mat-radio-group formControlName="paymentMethod" class="payment-methods">
                <mat-card class="payment-option" 
                         [class.selected]="paymentForm.get('paymentMethod')?.value === 'cash'">
                  <mat-radio-button value="cash">
                    <div class="payment-content">
                      <mat-icon>payments</mat-icon>
                      <div>
                        <h4>Cash Payment</h4>
                        <p>Pay with cash at the counter</p>
                      </div>
                    </div>
                  </mat-radio-button>
                </mat-card>

                <mat-card class="payment-option"
                         [class.selected]="paymentForm.get('paymentMethod')?.value === 'card'">
                  <mat-radio-button value="card">
                    <div class="payment-content">
                      <mat-icon>credit_card</mat-icon>
                      <div>
                        <h4>Card Payment</h4>
                        <p>Credit or Debit Card</p>
                      </div>
                    </div>
                  </mat-radio-button>
                </mat-card>

                <mat-card class="payment-option"
                         [class.selected]="paymentForm.get('paymentMethod')?.value === 'digital'">
                  <mat-radio-button value="digital">
                    <div class="payment-content">
                      <mat-icon>smartphone</mat-icon>
                      <div>
                        <h4>Digital Payment</h4>
                        <p>Mobile payment or UPI</p>
                      </div>
                    </div>
                  </mat-radio-button>
                </mat-card>
              </mat-radio-group>

              <div class="payment-summary">
                <div class="amount-to-pay">
                  <h3>Amount to Pay: \${{ data.total | number:'1.2-2' }}</h3>
                </div>
              </div>

              <div class="step-actions">
                <button mat-stroked-button matStepperPrevious>
                  <mat-icon>arrow_back</mat-icon>
                  Back
                </button>
                <button mat-flat-button color="primary" 
                        [disabled]="!paymentForm.valid" 
                        (click)="processPayment()">
                  <mat-icon>check_circle</mat-icon>
                  Complete Payment
                </button>
              </div>
            </form>
          </mat-step>
        </mat-stepper>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-stroked-button (click)="cancel()">Cancel</button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .payment-dialog {
      width: 600px;
      max-width: 90vw;
    }

    .customer-form, .payment-form {
      padding: 16px;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .step-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 20px;
    }

    .order-summary {
      padding: 16px;
    }

    .order-items {
      margin-bottom: 16px;
    }

    .order-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #eee;
    }

    .item-details {
      display: flex;
      flex-direction: column;
    }

    .item-name {
      font-weight: 500;
    }

    .item-quantity {
      font-size: 0.9em;
      color: #666;
    }

    .item-total {
      font-weight: 500;
    }

    .order-totals {
      margin-top: 16px;
    }

    .total-line {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    .total-final {
      font-weight: bold;
      font-size: 1.2em;
      padding-top: 8px;
      border-top: 2px solid #2196F3;
    }

    .payment-methods {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin: 16px 0;
    }

    .payment-option {
      padding: 16px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 2px solid transparent;
    }

    .payment-option:hover {
      background-color: #f5f5f5;
    }

    .payment-option.selected {
      border-color: #2196F3;
      background-color: #e3f2fd;
    }

    .payment-content {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
    }

    .payment-content mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #2196F3;
    }

    .payment-content h4 {
      margin: 0 0 4px 0;
      font-weight: 500;
    }

    .payment-content p {
      margin: 0;
      color: #666;
      font-size: 0.9em;
    }

    .payment-summary {
      margin: 20px 0;
      text-align: center;
    }

    .amount-to-pay {
      background: #e3f2fd;
      padding: 16px;
      border-radius: 8px;
      border-left: 4px solid #2196F3;
    }

    .amount-to-pay h3 {
      margin: 0;
      color: #1976D2;
    }

    h2[mat-dialog-title] {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 20px;
    }

    mat-stepper {
      background: transparent;
    }
  `]
})
export class PaymentDialogComponent {
  customerForm: FormGroup;
  paymentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<PaymentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: PaymentDialogData
  ) {
    this.customerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[\+]?[\d\s\-\(\)]{10,}$/)]],
      email: ['', [Validators.email]]
    });

    this.paymentForm = this.fb.group({
      paymentMethod: ['', Validators.required],
      orderNotes: ['']
    });
  }

  public processPayment(): void {
    if (this.customerForm.valid && this.paymentForm.valid) {
      const result: PaymentResult = {
        success: true,
        customerDetails: {
          name: this.customerForm.value.name,
          phone: this.customerForm.value.phone,
          email: this.customerForm.value.email || undefined
        },
        paymentMethod: this.paymentForm.value.paymentMethod,
        tableNumber: this.data.tableNumber,
        orderNotes: this.paymentForm.value.orderNotes || undefined
      };

      this.dialogRef.close(result);
    }
  }

  public cancel(): void {
    this.dialogRef.close({ success: false });
  }
}