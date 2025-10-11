import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatMenuModule } from '@angular/material/menu';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RestaurantDataService, Order } from '../../services/restaurant-data.service';

export interface Sale {
  id: string;
  orderNumber: string;
  customerName: string;
  date: Date;
  time: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'digital';
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  status: 'completed' | 'refunded' | 'cancelled';
  cashier: string;
}

export interface SaleItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  category: string;
}

export interface SalesSummary {
  totalSales: number;
  totalOrders: number;
  averageOrder: number;
  cashSales: number;
  cardSales: number;
  digitalSales: number;
  dineInOrders: number;
  takeawayOrders: number;
  deliveryOrders: number;
  topSellingItems: { name: string; quantity: number; revenue: number }[];
}

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule,
    MatTabsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatInputModule,
    MatChipsModule,
    MatProgressBarModule,
    MatMenuModule,
    ReactiveFormsModule
  ],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SalesComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dataService = inject(RestaurantDataService);
  
  readonly displayedColumns = ['orderNumber', 'customer', 'time', 'items', 'payment', 'total', 'actions'] as const;
  
  // Filter form
  readonly filterForm = this.fb.group({
    dateRange: ['today'],
    paymentMethod: ['all'],
    orderType: ['all'],
    status: ['all']
  });
  
  // Convert completed orders to sales records
  private readonly salesData = computed((): Sale[] => {
    const completedOrders = this.dataService.completedOrdersToday();
    return completedOrders.map(order => ({
      id: `S-${order.id}`,
      orderNumber: order.orderNumber,
      customerName: order.customerName || 'Walk-in Customer',
      date: order.timestamp,
      time: order.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      items: order.items.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        category: item.category
      })),
      subtotal: order.subtotal,
      tax: order.tax,
      total: order.total,
      paymentMethod: order.paymentMethod || 'cash',
      orderType: order.orderType,
      status: 'completed' as const,
      cashier: order.cashier || 'System'
    }));
  });
  
  private readonly salesSignal = computed(() => this.salesData());
  
  // Computed properties for filtered data
  readonly filteredSales = computed(() => {
    const filters = this.filterForm.value;
    let filtered = this.salesData();
    
    // Date range filter
    if (filters.dateRange === 'today') {
      const today = new Date();
      filtered = filtered.filter(sale => 
        sale.date.toDateString() === today.toDateString()
      );
    } else if (filters.dateRange === 'yesterday') {
      const yesterday = new Date(Date.now() - 86400000);
      filtered = filtered.filter(sale => 
        sale.date.toDateString() === yesterday.toDateString()
      );
    }
    
    // Payment method filter
    if (filters.paymentMethod && filters.paymentMethod !== 'all') {
      filtered = filtered.filter(sale => sale.paymentMethod === filters.paymentMethod);
    }
    
    // Order type filter
    if (filters.orderType && filters.orderType !== 'all') {
      filtered = filtered.filter(sale => sale.orderType === filters.orderType);
    }
    
    // Status filter
    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(sale => sale.status === filters.status);
    }
    
    return filtered;
  });
  
  // Total for filtered sales
  readonly filteredSalesTotal = computed(() => {
    return this.filteredSales().reduce((sum, sale) => sum + sale.total, 0);
  });
  
  // Summary calculations
  readonly salesSummary = computed((): SalesSummary => {
    const sales = this.filteredSales();
    
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalOrders = sales.length;
    const averageOrder = totalOrders > 0 ? totalSales / totalOrders : 0;
    
    const cashSales = sales.filter(s => s.paymentMethod === 'cash').reduce((sum, s) => sum + s.total, 0);
    const cardSales = sales.filter(s => s.paymentMethod === 'card').reduce((sum, s) => sum + s.total, 0);
    const digitalSales = sales.filter(s => s.paymentMethod === 'digital').reduce((sum, s) => sum + s.total, 0);
    
    const dineInOrders = sales.filter(s => s.orderType === 'dine-in').length;
    const takeawayOrders = sales.filter(s => s.orderType === 'takeaway').length;
    const deliveryOrders = sales.filter(s => s.orderType === 'delivery').length;
    
    // Calculate top selling items
    const itemMap = new Map<string, { quantity: number; revenue: number }>();
    sales.forEach(sale => {
      sale.items.forEach(item => {
        const existing = itemMap.get(item.name) || { quantity: 0, revenue: 0 };
        itemMap.set(item.name, {
          quantity: existing.quantity + item.quantity,
          revenue: existing.revenue + (item.price * item.quantity)
        });
      });
    });
    
    const topSellingItems = Array.from(itemMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
    
    return {
      totalSales,
      totalOrders,
      averageOrder,
      cashSales,
      cardSales,
      digitalSales,
      dineInOrders,
      takeawayOrders,
      deliveryOrders,
      topSellingItems
    };
  });
  
  readonly sales = computed(() => this.salesSignal());
  readonly grandTotal = computed(() => this.sales().reduce((s, r) => s + r.total, 0));
  
  // Methods
  viewSaleDetails(sale: Sale) {
    console.log('Viewing sale details:', sale);
    // Implement modal or navigation to detailed view
  }
  
  printReceipt(sale: Sale) {
    console.log('Printing receipt for:', sale.orderNumber);
    // Implement receipt printing
  }
  
  refundSale(sale: Sale) {
    console.log('Processing refund for:', sale.orderNumber);
    // Implement refund logic
  }
  
  exportData() {
    console.log('Exporting sales data');
    // Implement data export functionality
  }
  
  getPaymentMethodIcon(method: string): string {
    switch (method) {
      case 'cash': return 'payments';
      case 'card': return 'credit_card';
      case 'digital': return 'account_balance_wallet';
      default: return 'payment';
    }
  }
  
  getOrderTypeIcon(type: string): string {
    switch (type) {
      case 'dine-in': return 'restaurant';
      case 'takeaway': return 'takeout_dining';
      case 'delivery': return 'delivery_dining';
      default: return 'restaurant_menu';
    }
  }
  
  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return 'primary';
      case 'refunded': return 'warn';
      case 'cancelled': return 'accent';
      default: return '';
    }
  }
}
