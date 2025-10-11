import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { RestaurantDataService, Table } from '../../services/restaurant-data.service';

export interface TableZone {
  id: string;
  name: string;
  color: string;
  tables: number[];
}

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatBadgeModule,
    MatMenuModule,
    MatTooltipModule,
    ReactiveFormsModule
  ],
  templateUrl: './tables.component.html',
  styleUrl: './tables.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TablesComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly cart = inject(CartService);
  private readonly dataService = inject(RestaurantDataService);

  readonly selectedZone = signal('all');
  readonly viewMode = signal<'grid' | 'list'>('grid');

  // Table zones for restaurant layout
  readonly zones: TableZone[] = [
    { id: 'main', name: 'Main Dining', color: '#4CAF50', tables: [1, 2, 3, 4, 5, 6, 7, 8] },
    { id: 'patio', name: 'Patio', color: '#2196F3', tables: [9, 10, 11, 12] },
    { id: 'private', name: 'Private Room', color: '#FF9800', tables: [13, 14, 15] },
    { id: 'bar', name: 'Bar Area', color: '#9C27B0', tables: [16, 17, 18, 19, 20] }
  ];

  // Tables from shared data service
  readonly tables = this.dataService.tables;

  // Computed properties
  readonly filteredTables = computed(() => {
    const zone = this.selectedZone();
    const allTables = this.tables();
    
    if (zone === 'all') {
      return allTables;
    }
    
    return allTables.filter(table => table.zone === zone);
  });

  readonly tableStats = computed(() => {
    const allTables = this.tables();
    const available = allTables.filter(t => t.status === 'available').length;
    const occupied = allTables.filter(t => t.status === 'occupied').length;
    const reserved = allTables.filter(t => t.status === 'reserved').length;
    const maintenance = allTables.filter(t => t.status === 'cleaning' || t.status === 'maintenance').length;
    
    const occupancyRate = allTables.length > 0 ? (occupied / allTables.length) * 100 : 0;
    const totalRevenue = allTables
      .filter(t => t.status === 'occupied' && t.orderTotal)
      .reduce((sum, t) => sum + (t.orderTotal || 0), 0);
    
    const totalCustomers = allTables
      .filter(t => t.status === 'occupied' && t.customerCount)
      .reduce((sum, t) => sum + (t.customerCount || 0), 0);
    
    return {
      total: allTables.length,
      available,
      occupied,
      reserved,
      maintenance,
      occupancyRate,
      totalRevenue,
      totalCustomers
    };
  });

  readonly zoneStats = computed(() => {
    const allTables = this.tables();
    return this.zones.map(zone => {
      const zoneTables = allTables.filter(t => t.zone === zone.id);
      const occupied = zoneTables.filter(t => t.status === 'occupied').length;
      const available = zoneTables.filter(t => t.status === 'available').length;
      const reserved = zoneTables.filter(t => t.status === 'reserved').length;
      
      return {
        ...zone,
        total: zoneTables.length,
        occupied,
        available,
        reserved,
        occupancyRate: zoneTables.length > 0 ? (occupied / zoneTables.length) * 100 : 0,
        occupiedTables: occupied,
        totalTables: zoneTables.length
      };
    });
  });

  // Methods
  public selectZone(zoneId: string) {
    this.selectedZone.set(zoneId);
  }

  public toggleViewMode() {
    this.viewMode.update(current => current === 'grid' ? 'list' : 'grid');
  }

  public getTableStatusColor(status: Table['status']): string {
    switch (status) {
      case 'available': return 'success';
      case 'occupied': return 'warn';
      case 'reserved': return 'accent';
      case 'cleaning': return 'primary';
      case 'maintenance': return 'warn';
      default: return '';
    }
  }

  public getStatusColor(status: string): string {
    return this.getTableStatusColor(status as Table['status']);
  }

  public getTableStatusIcon(status: Table['status']): string {
    switch (status) {
      case 'available': return 'check_circle';
      case 'occupied': return 'people';
      case 'reserved': return 'event';
      case 'cleaning': return 'cleaning_services';
      case 'maintenance': return 'build';
      default: return 'help';
    }
  }

  public getStatusIcon(status: string): string {
    return this.getTableStatusIcon(status as Table['status']);
  }

  public getZoneByTableNumber(tableNumber: number): TableZone | undefined {
    return this.zones.find(zone => zone.tables.includes(tableNumber));
  }

  public updateTableStatus(tableId: string, newStatus: Table['status']) {
    this.dataService.updateTableStatus(tableId, newStatus);
    this.snackBar.open(`Table status updated to ${newStatus}`, 'Close', { duration: 3000 });
  }

  public assignTable(table: Table) {
    if (table.status !== 'available') {
      this.snackBar.open('Table is not available', 'Close', { duration: 3000 });
      return;
    }

    console.log('Assigning table:', table);
    // Implement table assignment logic
    this.updateTableStatus(table.id, 'occupied');
  }

  public cleanTable(table: Table) {
    if (table.status === 'occupied') {
      this.snackBar.open('Cannot clean an occupied table', 'Close', { duration: 3000 });
      return;
    }

    this.updateTableStatus(table.id, 'cleaning');
    
    // Simulate cleaning time
    setTimeout(() => {
      this.updateTableStatus(table.id, 'available');
      this.snackBar.open(`Table ${table.number} is now clean and available`, 'Close', { duration: 3000 });
    }, 3000);
  }

  public viewTableOrder(table: Table) {
    if (table.status !== 'occupied') {
      this.snackBar.open('No active order for this table', 'Close', { duration: 3000 });
      return;
    }

    console.log('Viewing order for table:', table);
    // Navigate to order details or show order dialog
    this.router.navigate(['/orders'], { queryParams: { table: table.id } });
  }

  public reserveTable(table: Table) {
    if (table.status !== 'available') {
      this.snackBar.open('Table is not available for reservation', 'Close', { duration: 3000 });
      return;
    }

    console.log('Reserving table:', table);
    // Implement reservation logic
    this.updateTableStatus(table.id, 'reserved');
  }

  public getTimeOccupied(table: Table): string {
    if (!table.timeOccupied) return '';
    
    const now = new Date();
    const occupied = new Date(table.timeOccupied);
    const diff = now.getTime() - occupied.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 60) {
      return `${minutes}m`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h ${remainingMinutes}m`;
    }
  }

  public getEstimatedFinish(table: Table): string {
    if (!table.estimatedFinish) return '';
    
    const finish = new Date(table.estimatedFinish);
    const now = new Date();
    const diff = finish.getTime() - now.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes <= 0) return 'Ready';
    if (minutes < 60) return `${minutes}m left`;
    
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m left`;
  }

  public formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  public showTableNotes(table: Table) {
    if (!table.notes) return;
    
    this.snackBar.open(table.notes, 'Close', { duration: 5000 });
  }

  public refreshTables(): void {
    // In a real app, this would fetch fresh data from the server
    console.log('Refreshing tables...');
  }

  public seatCustomers(table: Table): void {
    if (table.status !== 'available') {
      this.snackBar.open('Table is not available', 'Close', { duration: 3000 });
      return;
    }
    
    const maxSeats = table.capacity || table.seats;
    const customerCount = Math.floor(Math.random() * maxSeats) + 1;
    this.dataService.updateTable(table.id, {
      status: 'occupied',
      customerCount: customerCount,
      orderTotal: 0,
      timeOccupied: new Date()
    });
    
    this.snackBar.open(`Seated ${customerCount} customers at table ${table.number}`, 'Close', { duration: 3000 });
  }

  public takeOrder(table: Table): void {
    if (table.status !== 'occupied') {
      this.snackBar.open('Table must be occupied to take an order', 'Close', { duration: 3000 });
      return;
    }
    
    this.router.navigate(['/billing'], { state: { tableId: table.id } });
  }

  public addTable(): void {
    // In a real app, this would open a dialog to add a new table
    console.log('Add new table functionality would be implemented here');
    this.snackBar.open('Add table functionality coming soon', 'Close', { duration: 3000 });
  }

  public editTable(table: Table): void {
    // In a real app, this would open a dialog to edit table details
    console.log('Edit table:', table);
    this.snackBar.open('Edit table functionality coming soon', 'Close', { duration: 3000 });
  }

  public filterByZone(zone: string): void {
    this.selectedZone.set(zone);
  }

  public maintenance(table: Table): void {
    this.dataService.updateTable(table.id, {
      status: 'maintenance',
      customerCount: 0,
      orderTotal: 0
    });
    this.snackBar.open(`Table ${table.number} marked for maintenance`, 'Close', { duration: 3000 });
  }

  public finishMaintenance(table: Table): void {
    if (table.status === 'maintenance') {
      this.dataService.updateTable(table.id, {
        status: 'available'
      });
      this.snackBar.open(`Table ${table.number} maintenance completed`, 'Close', { duration: 3000 });
    }
  }

  public cancelReservation(table: Table): void {
    if (table.status === 'reserved') {
      this.dataService.updateTable(table.id, {
        status: 'available'
      });
      this.snackBar.open(`Reservation cancelled for table ${table.number}`, 'Close', { duration: 3000 });
    }
  }

  public getZoneOccupiedCount(zoneId: string): number {
    return this.tables().filter(table => table.zone === zoneId && table.status === 'occupied').length;
  }

  public getTimeDuration(date?: Date): string {
    if (!date) return '';
    
    const now = new Date();
    const start = new Date(date);
    const diff = now.getTime() - start.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 60) {
      return `${minutes}m`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h ${remainingMinutes}m`;
    }
  }

  public getTimeUntil(date?: Date): string {
    if (!date) return '';
    
    const now = new Date();
    const target = new Date(date);
    const diff = target.getTime() - now.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes <= 0) return 'overdue';
    if (minutes < 60) return `${minutes}m`;
    
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  }

  public clearTable(table: Table): void {
    this.cleanTable(table);
  }

  public markTableCleaned(table: Table): void {
    if (table.status === 'cleaning') {
      this.dataService.updateTable(table.id, {
        status: 'available'
      });
      this.snackBar.open(`Table ${table.number} is now clean and available`, 'Close', { duration: 3000 });
    }
  }
}