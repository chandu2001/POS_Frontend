import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RestaurantDataService } from '../../services/restaurant-data.service';

export interface DailySales {
  date: Date;
  total: number;
  orders: number;
  customers: number;
}

export interface ReportMetric {
  label: string;
  value: number | string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: string;
  color: string;
}

export interface TopItem {
  name: string;
  category: string;
  quantity: number;
  revenue: number;
  trend: number;
}

export interface HourlyData {
  hour: string;
  orders: number;
  revenue: number;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatDividerModule, 
    MatListModule, 
    MatProgressBarModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatInputModule,
    MatTableModule,
    MatChipsModule,
    MatMenuModule,
    ReactiveFormsModule
  ],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dataService = inject(RestaurantDataService);
  
  // Real-time data from shared service
  readonly todayRevenue = this.dataService.totalRevenueToday;
  readonly currentOrders = this.dataService.currentOrders;
  readonly menuItems = this.dataService.menuItems;
  readonly occupiedTables = this.dataService.occupiedTables;
  
  // Mock sales data with more comprehensive information
  readonly sales = signal<DailySales[]>([
    { date: new Date(Date.now() - 6 * 86400000), total: 120.35, orders: 15, customers: 12 },
    { date: new Date(Date.now() - 5 * 86400000), total: 186.20, orders: 22, customers: 18 },
    { date: new Date(Date.now() - 4 * 86400000), total: 240.10, orders: 28, customers: 24 },
    { date: new Date(Date.now() - 3 * 86400000), total: 150.00, orders: 18, customers: 15 },
    { date: new Date(Date.now() - 2 * 86400000), total: 310.50, orders: 35, customers: 31 },
    { date: new Date(Date.now() - 1 * 86400000), total: 195.75, orders: 24, customers: 20 },
    { date: new Date(), total: 275.40, orders: 32, customers: 28 }
  ]);

  // Top selling items mock data
  readonly topItems = signal<TopItem[]>([
    { name: 'Cheese Burger', category: 'meals', quantity: 45, revenue: 675, trend: 12 },
    { name: 'Pasta Bolognese', category: 'meals', quantity: 32, revenue: 960, trend: 8 },
    { name: 'Chicken Wings', category: 'meals', quantity: 28, revenue: 504, trend: -5 },
    { name: 'French Fries', category: 'sides', quantity: 52, revenue: 416, trend: 15 },
    { name: 'Coca Cola', category: 'drinks', quantity: 67, revenue: 234.5, trend: 3 },
    { name: 'Chocolate Cake', category: 'desserts', quantity: 18, revenue: 144, trend: 22 },
    { name: 'Garlic Bread', category: 'sides', quantity: 35, revenue: 210, trend: -2 },
    { name: 'Lemonade', category: 'drinks', quantity: 24, revenue: 96, trend: 18 }
  ]);

  // Hourly performance data
  readonly hourlyData = signal<HourlyData[]>([
    { hour: '09:00', orders: 2, revenue: 35.50 },
    { hour: '10:00', orders: 5, revenue: 78.25 },
    { hour: '11:00', orders: 8, revenue: 142.75 },
    { hour: '12:00', orders: 15, revenue: 285.50 },
    { hour: '13:00', orders: 18, revenue: 342.25 },
    { hour: '14:00', orders: 12, revenue: 198.75 },
    { hour: '15:00', orders: 9, revenue: 156.50 },
    { hour: '16:00', orders: 7, revenue: 128.25 },
    { hour: '17:00', orders: 10, revenue: 185.75 },
    { hour: '18:00', orders: 16, revenue: 298.50 },
    { hour: '19:00', orders: 22, revenue: 425.25 },
    { hour: '20:00', orders: 19, revenue: 365.75 },
    { hour: '21:00', orders: 14, revenue: 248.25 },
    { hour: '22:00', orders: 8, revenue: 142.50 }
  ]);

  // Filter form
  readonly filterForm = this.fb.group({
    period: ['week'],
    startDate: [''],
    endDate: ['']
  });

  // Computed properties
  readonly dailyTotal = computed(() => this.sales().at(-1)?.total ?? 0);
  readonly dailyOrders = computed(() => this.sales().at(-1)?.orders ?? 0);
  readonly dailyCustomers = computed(() => this.sales().at(-1)?.customers ?? 0);
  
  readonly weeklyTotal = computed(() => this.sales().reduce((s, d) => s + d.total, 0));
  readonly weeklyOrders = computed(() => this.sales().reduce((s, d) => s + d.orders, 0));
  readonly weeklyCustomers = computed(() => this.sales().reduce((s, d) => s + d.customers, 0));
  
  readonly averageOrderValue = computed(() => {
    const total = this.weeklyTotal();
    const orders = this.weeklyOrders();
    return orders > 0 ? total / orders : 0;
  });
  
  readonly bestDay = computed(() => 
    this.sales().reduce((max, d) => (d.total > max.total ? d : max), this.sales()[0])
  );
  
  readonly worstDay = computed(() => 
    this.sales().reduce((min, d) => (d.total < min.total ? d : min), this.sales()[0])
  );

  readonly progressPct = computed(() => {
    const goal = 2000; // Weekly goal
    return Math.min(100, Math.round((this.weeklyTotal() / goal) * 100));
  });

  readonly revenueGrowth = computed(() => {
    const salesData = this.sales();
    if (salesData.length < 2) return 0;
    
    const currentWeek = salesData.slice(-7);
    const previousWeek = salesData.slice(-14, -7);
    
    const currentTotal = currentWeek.reduce((sum, day) => sum + day.total, 0);
    const previousTotal = previousWeek.reduce((sum, day) => sum + day.total, 0);
    
    return previousTotal > 0 ? ((currentTotal - previousTotal) / previousTotal) * 100 : 0;
  });

  // Real-time top selling items from current orders
  readonly realTimeTopItems = computed((): TopItem[] => {
    const itemMap = new Map<string, { quantity: number; revenue: number }>();
    
    this.currentOrders().forEach(order => {
      order.items.forEach(item => {
        const existing = itemMap.get(item.name) || { quantity: 0, revenue: 0 };
        itemMap.set(item.name, {
          quantity: existing.quantity + item.quantity,
          revenue: existing.revenue + (item.price * item.quantity)
        });
      });
    });
    
    return Array.from(itemMap.entries())
      .map(([name, data]) => ({
        name,
        category: this.menuItems().find(item => item.name === name)?.category || 'other',
        quantity: data.quantity,
        revenue: data.revenue,
        trend: Math.random() * 20 - 10 // Mock trend for now
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  });

  readonly topSellingItems = computed(() => 
    this.realTimeTopItems().length > 0 ? this.realTimeTopItems() : this.topItems().sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  );

  readonly peakHours = computed(() => 
    this.hourlyData().sort((a, b) => b.revenue - a.revenue).slice(0, 3)
  );

  readonly keyMetrics = computed((): ReportMetric[] => [
    {
      label: 'Today\'s Revenue',
      value: `$${this.todayRevenue().toFixed(2)}`,
      change: 12.5,
      trend: 'up',
      icon: 'trending_up',
      color: 'success'
    },
    {
      label: 'Active Orders',
      value: this.currentOrders().length,
      change: 8.3,
      trend: 'up',
      icon: 'receipt_long',
      color: 'primary'
    },
    {
      label: 'Tables Occupied',
      value: this.occupiedTables().length,
      change: 15.2,
      trend: 'up',
      icon: 'restaurant',
      color: 'accent'
    },
    {
      label: 'Average Order',
      value: `$${this.averageOrderValue().toFixed(2)}`,
      change: -2.1,
      trend: 'down',
      icon: 'analytics',
      color: 'warning'
    },
    {
      label: 'Customer Satisfaction',
      value: '4.8/5',
      change: 0.3,
      trend: 'up',
      icon: 'star',
      color: 'accent'
    }
  ]);

  // Table display columns
  readonly displayedColumns = ['rank', 'item', 'quantity', 'revenue', 'trend'];
  readonly hourlyColumns = ['hour', 'orders', 'revenue', 'chart'];

  // Methods
  exportReport() {
    console.log('Exporting report...');
    // Implement export functionality
  }

  printReport() {
    window.print();
  }

  emailReport() {
    console.log('Emailing report...');
    // Implement email functionality
  }

  getTrendIcon(trend: number): string {
    if (trend > 0) return 'trending_up';
    if (trend < 0) return 'trending_down';
    return 'trending_flat';
  }

  getTrendColor(trend: number): string {
    if (trend > 0) return 'success';
    if (trend < 0) return 'warn';
    return 'primary';
  }

  getRevenueProgress(revenue: number): number {
    const maxRevenue = Math.max(...this.hourlyData().map(h => h.revenue));
    return (revenue / maxRevenue) * 100;
  }
}
