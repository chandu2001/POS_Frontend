import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { MenuItem } from '../../data/menu-items';
import { PaymentDialogComponent, PaymentResult } from '../../shared/payment-dialog/payment-dialog.component';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './billing.component.html',
  styleUrl: './billing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BillingComponent {
  private readonly cart = inject(CartService);
  private readonly dataService = inject(RestaurantDataService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  // Category and search handling
  searchQuery = signal('');
  currentCategory = signal('all');
  currentOrderNumber = '000056';

  // Menu items with images
  menuItems = this.dataService.menuItems;

  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (!img) return;
    
    console.log('Image failed to load:', img.src);
    
    // Get the filename from the URL
    const currentSrc = img.src;
    const fileName = decodeURIComponent(currentSrc.split('/').pop() || '');
    
    // Store original attempt count
    const attempts = parseInt(img.getAttribute('data-attempts') || '0', 10);
    
    if (attempts === 0) {
      // First fallback: try with URL encoded spaces
      img.setAttribute('data-attempts', '1');
      img.src = `/images/${encodeURIComponent(fileName)}`;
      console.log('Trying encoded path:', img.src);
    } else if (attempts === 1) {
      // Second fallback: try without leading slash
      img.setAttribute('data-attempts', '2');
      img.src = `images/${encodeURIComponent(fileName)}`;
      console.log('Trying relative encoded path:', img.src);
    } else if (attempts === 2) {
      // Third fallback: try with manual space encoding
      img.setAttribute('data-attempts', '3');
      img.src = `/images/${fileName.replace(/ /g, '%20')}`;
      console.log('Trying manual space encoding:', img.src);
    } else {
      // All attempts failed - show placeholder
      console.error('All image loading attempts failed for:', fileName);
      img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjYwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDI2MCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjI2MCIgaGVpZ2h0PSIxODAiIGZpbGw9IiNGM0Y0RjYiLz48cGF0aCBkPSJNMTA1IDc1TDEyNSA5NUwxNTUgNjVMMTk1IDEwNVYxNDVINjVWNzVIMTA1WiIgZmlsbD0iI0QxRDVEQiIvPjxjaXJjbGUgY3g9IjE0NSIgY3k9IjY1IiByPSIxMCIgZmlsbD0iI0QxRDVEQiIvPjx0ZXh0IHg9IjEzMCIgeT0iMTYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiPkltYWdlPC90ZXh0Pjwvc3ZnPg==';
    }
  }

  // Computed filtered menu
  readonly filteredMenu = computed(() => {
    const cat = this.currentCategory();
    const q = this.searchQuery().toLowerCase().trim();
    return this.menuItems().filter(m => (cat === 'all' || m.category === cat) && (!q || m.name.toLowerCase().includes(q)));
  });

  // cart details enriched with menu metadata (thumbnail)
  readonly cartDetails = computed(() => {
    const allMenuItems = this.dataService.menuItems();
    return this.items().map(i => {
      const meta = allMenuItems.find(m => m.id === i.id) || allMenuItems.find(m => m.name === i.name);
      return {
        ...i,
        imageUrl: meta?.imageUrl ?? '',
        displayName: i.name ?? meta?.name ?? 'Item'
      };
    });
  });

  addToOrder(item: MenuItem) {
    this.cart.addItem(item, 1);
  }

  // expose signals as getters for template
  readonly items = this.cart.items;
  readonly subtotal = this.cart.subtotal;
  readonly tax = this.cart.tax;
  readonly total = this.cart.total;
  // expose taxRate for template display
  readonly taxRate = this.cart.taxRate;

  readonly displayedColumns = ['name', 'price', 'quantity', 'lineTotal', 'actions'] as const;

  // mock quick-add catalog items
  readonly quickItems = [
    { id: 'P-1001', name: 'Margherita Pizza', price: 8.99 },
    { id: 'P-1002', name: 'Pepperoni Pizza', price: 10.49 },
    { id: 'P-1004', name: 'Lemonade', price: 2.75 },
    { id: 'P-1005', name: 'Chocolate Cake', price: 4.25 }
  ];

  addQuick(item: { id: string; name: string; price: number }) {
    this.cart.addItem({ ...item, imageUrl: '/images/placeholder.svg' }, 1);
  }

  inc(id: string) {
    const it = this.items().find(i => i.id === id);
    if (it) this.cart.updateQuantity(id, it.quantity + 1);
  }

  dec(id: string) {
    const it = this.items().find(i => i.id === id);
    if (it) this.cart.updateQuantity(id, it.quantity - 1);
  }

  remove(id: string) {
    this.cart.removeItem(id);
  }

  clear() { this.cart.clear(); }

  checkout() {
    // Guard: require items in cart
    if (this.items().length === 0) {
      this.snackBar.open('Please add items before checkout', 'OK', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
      return;
    }

    const dialogRef = this.dialog.open(PaymentDialogComponent, {
      width: '700px',
      maxWidth: '90vw',
      disableClose: true,
      data: {
        items: this.items(),
        subtotal: this.subtotal(),
        tax: this.tax(),
        total: this.total()
      }
    });

    dialogRef.afterClosed().subscribe((result: PaymentResult | undefined) => {
      if (!result || !result.success) return;

      // Build order items with category/image from product catalog
      const orderItems = this.items().map(i => {
        const product = this.dataService.getProductById(i.id);
        return {
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          category: product?.category ?? 'uncategorized',
          imageUrl: i.imageUrl
        };
      });

      const newOrderNumber = String(Math.floor(100000 + Math.random() * 900000));
      const newOrder = {
        id: `ORD-${Date.now()}`,
        orderNumber: newOrderNumber,
        customerName: result.customerDetails.name,
        items: orderItems,
        status: 'pending' as const,
        timestamp: new Date(),
        subtotal: this.subtotal(),
        tax: this.tax(),
        total: this.total(),
        paymentMethod: result.paymentMethod,
        orderType: 'takeaway' as const,
        cashier: 'Sarah Cashier',
        notes: result.orderNotes ?? ''
      };

      this.dataService.addOrder(newOrder);

      // Update current order number display
      this.currentOrderNumber = newOrderNumber;

      // Clear cart
      this.clear();

      const snack = this.snackBar.open(
        `Payment successful! Order ${newOrderNumber} created for ${result.customerDetails.name}`,
        'View in Orders',
        {
          duration: 6000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        }
      );
      snack.onAction().subscribe(() => {
        // Optionally pass order number as fragment for highlight
        this.router.navigate(['/orders'], { fragment: newOrder.id });
      });
    });
  }
}
