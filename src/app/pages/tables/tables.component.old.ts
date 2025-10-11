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
      id: 'T001',
      number: 1,
      seats: 4,
      status: 'occupied',
      customerName: 'Johnson Family',
      customerCount: 4,
      orderTotal: 85.50,
      orderItems: 6,
      timeOccupied: new Date(Date.now() - 45 * 60000), // 45 minutes ago
      estimatedFinish: new Date(Date.now() + 15 * 60000), // 15 minutes from now
      waiter: 'Alice Smith',
      zone: 'main',
      notes: 'Birthday celebration - requested quiet table'
    },
    {
      id: 'T002',
      number: 2,
      seats: 2,
      status: 'available',
      zone: 'main'
    },
    {
      id: 'T003',
      number: 3,
      seats: 6,
      status: 'reserved',
      customerName: 'Williams Party',
      customerCount: 6,
      timeOccupied: new Date(Date.now() + 30 * 60000), // 30 minutes from now
      waiter: 'Bob Johnson',
      zone: 'main',
      notes: 'Anniversary dinner - requested window table'
    },
    {
      id: 'T004',
      number: 4,
      seats: 4,
      status: 'cleaning',
      zone: 'main'
    },
    {
      id: 'T005',
      number: 5,
      seats: 2,
      status: 'occupied',
      customerName: 'Davis Couple',
      customerCount: 2,
      orderTotal: 42.75,
      orderItems: 3,
      timeOccupied: new Date(Date.now() - 25 * 60000), // 25 minutes ago
      estimatedFinish: new Date(Date.now() + 35 * 60000), // 35 minutes from now
      waiter: 'Carol White',
      zone: 'main'
    },
    {
      id: 'T006',
      number: 6,
      seats: 8,
      status: 'available',
      zone: 'main'
    },
    {
      id: 'T007',
      number: 7,
      seats: 4,
      status: 'occupied',
      customerName: 'Brown Group',
      customerCount: 3,
      orderTotal: 67.25,
      orderItems: 4,
      timeOccupied: new Date(Date.now() - 60 * 60000), // 1 hour ago
      estimatedFinish: new Date(Date.now() + 10 * 60000), // 10 minutes from now
      waiter: 'Alice Smith',
      zone: 'main'
    },
    {
      id: 'T008',
      number: 8,
      seats: 2,
      status: 'available',
      zone: 'main'
    },
    {
      id: 'T009',
      number: 9,
      seats: 4,
      status: 'occupied',
      customerName: 'Miller Family',
      customerCount: 4,
      orderTotal: 78.90,
      orderItems: 5,
      timeOccupied: new Date(Date.now() - 35 * 60000), // 35 minutes ago
      estimatedFinish: new Date(Date.now() + 25 * 60000), // 25 minutes from now
      waiter: 'David Green',
      zone: 'patio'
    },
    {
      id: 'T010',
      number: 10,
      seats: 2,
      status: 'available',
      zone: 'patio'
    },
    {
      id: 'T011',
      number: 11,
      seats: 4,
      status: 'available',
      zone: 'patio'
    },
    {
      id: 'T012',
      number: 12,
      seats: 6,
      status: 'maintenance',
      zone: 'patio',
      notes: 'Chair needs repair'
    },
    {
      id: 'T013',
      number: 13,
      seats: 10,
      status: 'reserved',
      customerName: 'Corporate Event',
      customerCount: 10,
      timeOccupied: new Date(Date.now() + 90 * 60000), // 1.5 hours from now
      waiter: 'Event Team',
      zone: 'private',
      notes: 'Business lunch meeting - needs AV setup'
    },
    {
      id: 'T014',
      number: 14,
      seats: 8,
      status: 'available',
      zone: 'private'
    },
    {
      id: 'T015',
      number: 15,
      seats: 6,
      status: 'available',
      zone: 'private'
    },
    {
      id: 'T016',
      number: 16,
      seats: 2,
      status: 'occupied',
      customerName: 'Anderson',
      customerCount: 1,
      orderTotal: 28.50,
      orderItems: 2,
      timeOccupied: new Date(Date.now() - 20 * 60000), // 20 minutes ago
      waiter: 'Bar Staff',
      zone: 'bar'
    },
    {
      id: 'T017',
      number: 17,
      seats: 2,
      status: 'available',
      zone: 'bar'
    },
    {
      id: 'T018',
      number: 18,
      seats: 2,
      status: 'available',
      zone: 'bar'
    },
    {
      id: 'T019',
      number: 19,
      seats: 4,
      status: 'occupied',
      customerName: 'Happy Hour Group',
      customerCount: 4,
      orderTotal: 95.75,
      orderItems: 8,
      timeOccupied: new Date(Date.now() - 90 * 60000), // 1.5 hours ago
      waiter: 'Bar Staff',
      zone: 'bar'
    },
    {
      id: 'T020',
      number: 20,
      seats: 2,
      status: 'available',
      zone: 'bar'
    }
  ]);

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
    const occupied = allTables.filter(t => t.status === 'occupied');
    const available = allTables.filter(t => t.status === 'available');
    const reserved = allTables.filter(t => t.status === 'reserved');
    const cleaning = allTables.filter(t => t.status === 'cleaning');
    const maintenance = allTables.filter(t => t.status === 'maintenance');
    
    const totalRevenue = occupied.reduce((sum, table) => sum + (table.orderTotal || 0), 0);
    const totalCustomers = occupied.reduce((sum, table) => sum + (table.customerCount || 0), 0);
    const averageOrderValue = occupied.length > 0 ? totalRevenue / occupied.length : 0;
    
    return {
      total: allTables.length,
      occupied: occupied.length,
      available: available.length,
      reserved: reserved.length,
      cleaning: cleaning.length,
      maintenance: maintenance.length,
      totalRevenue,
      totalCustomers,
      averageOrderValue,
      occupancyRate: (occupied.length / allTables.length) * 100
    };
  });

  readonly zoneStats = computed(() => {
    return this.zones.map(zone => {
      const zoneTables = this.tables().filter(t => t.zone === zone.id);
      const occupied = zoneTables.filter(t => t.status === 'occupied');
      
      return {
        ...zone,
        totalTables: zoneTables.length,
        occupiedTables: occupied.length,
        occupancyRate: zoneTables.length > 0 ? (occupied.length / zoneTables.length) * 100 : 0
      };
    });
  });

  // Methods
  seatCustomers(table: Table) {
    if (table.status !== 'available') {
      this.snackBar.open('Table is not available for seating', 'Close', { duration: 3000 });
      return;
    }

    // For now, just simulate seating
    this.updateTableStatus(table.id, 'occupied', {
      customerName: 'Walk-in Customer',
      customerCount: Math.floor(Math.random() * table.seats) + 1,
      timeOccupied: new Date(),
      waiter: 'Staff Member'
    });

    this.snackBar.open(`Customers seated at Table ${table.number}`, 'Close', { duration: 3000 });
  }

  clearTable(table: Table) {
    if (table.status !== 'occupied') {
      this.snackBar.open('Table is not occupied', 'Close', { duration: 3000 });
      return;
    }

    this.updateTableStatus(table.id, 'cleaning', {
      customerName: undefined,
      customerCount: undefined,
      orderTotal: undefined,
      orderItems: undefined,
      timeOccupied: undefined,
      estimatedFinish: undefined,
      notes: undefined
    });

    this.snackBar.open(`Table ${table.number} cleared and ready for cleaning`, 'Close', { duration: 3000 });
  }

  markTableCleaned(table: Table) {
    if (table.status !== 'cleaning') {
      this.snackBar.open('Table is not being cleaned', 'Close', { duration: 3000 });
      return;
    }

    this.updateTableStatus(table.id, 'available');
    this.snackBar.open(`Table ${table.number} is now available`, 'Close', { duration: 3000 });
  }

  takeOrder(table: Table) {
    if (table.status !== 'occupied') {
      this.snackBar.open('Table must be occupied to take order', 'Close', { duration: 3000 });
      return;
    }

    // Navigate to billing with table context
    this.router.navigate(['/billing'], { 
      queryParams: { 
        tableId: table.id, 
        tableNumber: table.number,
        customerName: table.customerName 
      } 
    });
  }

  reserveTable(table: Table) {
    if (table.status !== 'available') {
      this.snackBar.open('Table is not available for reservation', 'Close', { duration: 3000 });
      return;
    }

    // For demo purposes, create a mock reservation
    this.updateTableStatus(table.id, 'reserved', {
      customerName: 'Reservation - John Doe',
      customerCount: Math.floor(Math.random() * table.seats) + 1,
      timeOccupied: new Date(Date.now() + 60 * 60000), // 1 hour from now
      waiter: 'Reservation System'
    });

    this.snackBar.open(`Table ${table.number} reserved successfully`, 'Close', { duration: 3000 });
  }

  private updateTableStatus(tableId: string, status: Table['status'], updates?: Partial<Table>) {
    this.tables.update(tables => 
      tables.map(table => 
        table.id === tableId 
          ? { ...table, status, ...updates }
          : table
      )
    );
  }

  getStatusIcon(status: Table['status']): string {
    switch (status) {
      case 'available': return 'event_available';
      case 'occupied': return 'people';
      case 'reserved': return 'event_note';
      case 'cleaning': return 'cleaning_services';
      case 'maintenance': return 'build';
      default: return 'table_restaurant';
    }
  }

  getStatusColor(status: Table['status']): string {
    switch (status) {
      case 'available': return 'success';
      case 'occupied': return 'primary';
      case 'reserved': return 'accent';
      case 'cleaning': return 'warn';
      case 'maintenance': return 'warn';
      default: return 'primary';
    }
  }

  getTimeDuration(startTime: Date): string {
    const diff = Date.now() - startTime.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    return `${minutes}m`;
  }

  getTimeUntil(futureTime: Date): string {
    const diff = futureTime.getTime() - Date.now();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (diff <= 0) return 'Now';
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    return `${minutes}m`;
  }

  toggleViewMode() {
    this.viewMode.update(mode => mode === 'grid' ? 'list' : 'grid');
  }

  refreshTables() {
    // Simulate refresh
    this.snackBar.open('Table status refreshed', 'Close', { duration: 2000 });
  }

  getZoneOccupiedCount(zoneId: string): number {
    const zoneData = this.zoneStats().find(z => z.id === zoneId);
    return zoneData?.occupiedTables || 0;
  }
}