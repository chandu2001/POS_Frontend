import { ChangeDetectionStrategy, Component, computed, inject, signal, ViewChildren, QueryList, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { RestaurantDataService, Order } from '../../services/restaurant-data.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule,
    MatBadgeModule,
    MatChipsModule,
    MatTableModule,
    MatTabsModule,
    RouterLink
  ],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersComponent implements AfterViewInit {
  @ViewChildren('orderCard') orderCards!: QueryList<ElementRef>;
  private readonly route = inject(ActivatedRoute);
  highlightedOrderId: string | null = null;
  ngAfterViewInit() {
    // Listen for fragment changes
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        this.highlightedOrderId = fragment;
        setTimeout(() => {
          const card = this.orderCards.find(ref => ref.nativeElement.getAttribute('data-order-id') === fragment);
          if (card) {
            card.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Remove highlight after 2.5s
            setTimeout(() => {
              this.highlightedOrderId = null;
            }, 2500);
          }
        }, 100);
      }
    });
  }
  private readonly cart = inject(CartService);
  private readonly dataService = inject(RestaurantDataService);
  readonly currentCartItems = this.cart.items;

  // Orders from shared data service
  readonly orders = this.dataService.currentOrders;

  // Filter orders by status
  readonly pendingOrders = computed(() => 
    this.orders().filter(order => order.status === 'pending')
  );
  
  readonly preparingOrders = computed(() => 
    this.orders().filter(order => order.status === 'preparing')
  );
  
  readonly readyOrders = computed(() => 
    this.orders().filter(order => order.status === 'ready')
  );
  
  readonly completedOrders = computed(() => 
    this.orders().filter(order => order.status === 'completed')
  );

  // Status management
  updateOrderStatus(orderId: string, newStatus: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled') {
    this.dataService.updateOrderStatus(orderId, newStatus);
  }

  // Get status color for chips
  getStatusColor(status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled'): string {
    switch (status) {
      case 'pending': return 'warn';
      case 'preparing': return 'accent';
      case 'ready': return 'primary';
      case 'completed': return '';
      case 'cancelled': return 'warn';
      default: return '';
    }
  }

  // Get status icon
  getStatusIcon(status: Order['status']): string {
    switch (status) {
      case 'pending': return 'schedule';
      case 'preparing': return 'restaurant';
      case 'ready': return 'check_circle';
      case 'completed': return 'done_all';
      case 'cancelled': return 'cancel';
      default: return 'help';
    }
  }

  // Calculate time elapsed
  getTimeElapsed(timestamp: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else {
      const diffHours = Math.floor(diffMins / 60);
      return `${diffHours}h ${diffMins % 60}m ago`;
    }
  }

  // Quick actions
  markAsReady(orderId: string) {
    this.updateOrderStatus(orderId, 'ready');
  }

  markAsCompleted(orderId: string) {
    this.updateOrderStatus(orderId, 'completed');
  }

  startPreparing(orderId: string) {
    this.updateOrderStatus(orderId, 'preparing');
  }

  cancelOrder(orderId: string) {
    this.updateOrderStatus(orderId, 'cancelled');
  }
}
