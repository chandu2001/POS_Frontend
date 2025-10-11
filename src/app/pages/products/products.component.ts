import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';
// Dialog not used on products page
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
// SnackBar not used on products page
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RestaurantDataService, Product } from '../../services/restaurant-data.service';
// Removed temporary cart/checkout from products page; billing handles checkout

export interface InventoryAlert {
  productId: string;
  productName: string;
  currentStock: number;
  minStock: number;
  type: 'low' | 'out' | 'overstock';
  severity: 'high' | 'medium' | 'low';
}

export interface ProductStats {
  totalProducts: number;
  activeProducts: number;
  inactiveProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalValue: number;
  averagePrice: number;
  totalProfit: number;
  categories: { [key: string]: number };
  topSellingProducts: Product[];
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatChipsModule,
    MatDividerModule,
    MatTabsModule,
    // MatDialogModule removed
    MatMenuModule,
    MatSlideToggleModule,
    MatProgressBarModule,
    MatBadgeModule,
    MatTooltipModule,
    ReactiveFormsModule
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsComponent {
  // Force TypeScript refresh - cart functionality
  // Injected services
  private readonly fb = inject(FormBuilder);
  private readonly dataService = inject(RestaurantDataService);
  // Removed CartService/Dialog/SnackBar here; products page is for management

  // Products from shared data service
  public readonly allProducts = this.dataService.products;
  public filterForm = this.fb.group({
    search: [''],
    category: ['all'],
    status: ['all'], // active, inactive, all
    stockStatus: ['all'], // low, out, normal, all
    sortBy: ['name'], // name, price, stock, popularity
    sortOrder: ['asc'] // asc, desc
  });
  public viewMode = signal<'grid' | 'table'>('grid');
  public selectedCategory = signal('all');
  public displayedColumns = ['image', 'name', 'category', 'price', 'cost', 'stock', 'status', 'actions'];

  // Categories for filtering
  public categories = computed(() => {
    const cats = new Set(this.allProducts().map(p => p.category));
    return Array.from(cats).sort();
  });

  // Computed filtered products
  public filteredProducts = computed(() => {
    const filters = this.filterForm.value;
    let filtered = this.allProducts();

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
      );
    }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Status filter
    if (filters.status && filters.status !== 'all') {
      const isActive = filters.status === 'active';
      filtered = filtered.filter(product => product.isActive === isActive);
    }

    // Stock status filter
    if (filters.stockStatus && filters.stockStatus !== 'all') {
      switch (filters.stockStatus) {
        case 'low':
          filtered = filtered.filter(product => product.stock <= product.minStock && product.stock > 0);
          break;
        case 'out':
          filtered = filtered.filter(product => product.stock === 0);
          break;
        case 'normal':
          filtered = filtered.filter(product => product.stock > product.minStock);
          break;
      }
    }

    // Sorting
    if (filters.sortBy) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[filters.sortBy as keyof Product];
        const bVal = b[filters.sortBy as keyof Product];
        
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return filters.sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return filters.sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }
        
        return 0;
      });
    }

    return filtered;
  });

  // Product statistics
  public productStats = computed((): ProductStats => {
    const products = this.allProducts();
    const activeProducts = products.filter(p => p.isActive);
    const inactiveProducts = products.filter(p => !p.isActive);
    const lowStockProducts = products.filter(p => p.stock <= p.minStock && p.stock > 0);
    const outOfStockProducts = products.filter(p => p.stock === 0);
    
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const averagePrice = products.length > 0 ? products.reduce((sum, p) => sum + p.price, 0) / products.length : 0;
    const totalProfit = products.reduce((sum, p) => sum + ((p.price - p.cost) * p.stock), 0);

    // Category breakdown
    const categories: { [key: string]: number } = {};
    products.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });

    // Top selling products (sorted by popularity)
    const topSellingProducts = products
      .filter(p => p.isActive)
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 5);

    return {
      totalProducts: products.length,
      activeProducts: activeProducts.length,
      inactiveProducts: inactiveProducts.length,
      lowStockProducts: lowStockProducts.length,
      outOfStockProducts: outOfStockProducts.length,
      totalValue,
      averagePrice,
      totalProfit,
      categories,
      topSellingProducts
    };
  });

  // Total inventory value
  public totalInventoryValue = computed(() => {
    return this.allProducts().reduce((sum, p) => sum + (p.price * p.stock), 0);
  });

  // Average profit
  public averageProfit = computed(() => {
    const products = this.allProducts();
    if (products.length === 0) return 0;
    return products.reduce((sum, p) => sum + (p.price - p.cost), 0) / products.length;
  });

  // Inventory alerts
  public inventoryAlerts = computed((): InventoryAlert[] => {
    const alerts: InventoryAlert[] = [];
    
    this.allProducts().forEach(product => {
      if (product.stock === 0) {
        alerts.push({
          productId: product.id,
          productName: product.name,
          currentStock: product.stock,
          minStock: product.minStock,
          type: 'out',
          severity: 'high'
        });
      } else if (product.stock <= product.minStock) {
        alerts.push({
          productId: product.id,
          productName: product.name,
          currentStock: product.stock,
          minStock: product.minStock,
          type: 'low',
          severity: product.stock <= product.minStock / 2 ? 'high' : 'medium'
        });
      } else if (product.stock > product.maxStock * 0.9) {
        alerts.push({
          productId: product.id,
          productName: product.name,
          currentStock: product.stock,
          minStock: product.minStock,
          type: 'overstock',
          severity: 'low'
        });
      }
    });

    return alerts.sort((a, b) => {
      const severityOrder = { high: 3, medium: 2, low: 1 };
      return severityOrder[b.severity] - severityOrder[a.severity];
    });
  });

  // Methods
  public clearFilters() {
    this.filterForm.reset({
      search: '',
      category: 'all',
      status: 'all',
      stockStatus: 'all',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  }

  public toggleViewMode() {
    this.viewMode.update(current => current === 'grid' ? 'table' : 'grid');
  }

  public addProduct() {
    console.log('Adding new product...');
    // Implement add product functionality
  }

  public editProduct(product: Product) {
    console.log('Editing product:', product);
    // Implement edit product functionality
  }

  public deleteProduct(product: Product) {
    console.log('Deleting product:', product);
    // Implement delete product functionality
  }

  public toggleProductStatus(product: Product) {
    console.log('Toggling status for:', product);
    this.dataService.updateProductStock(product.id, product.stock); // Placeholder
  }

  public updateStock(product: Product, newStock: number) {
    console.log('Updating stock for:', product, 'to:', newStock);
    this.dataService.updateProductStock(product.id, newStock);
  }

  public exportProducts() {
    console.log('Exporting products...');
    // Implement export functionality
  }

  public importProducts() {
    console.log('Importing products...');
    // Implement import functionality
  }

  public getStockStatus(product: Product): 'normal' | 'low' | 'out' | 'overstock' {
    if (product.stock === 0) return 'out';
    if (product.stock <= product.minStock) return 'low';
    if (product.stock > product.maxStock * 0.9) return 'overstock';
    return 'normal';
  }

  public getStockProgressValue(product: Product): number {
    return Math.min((product.stock / product.maxStock) * 100, 100);
  }

  public getPopularityIcon(popularity: number): string {
    if (popularity >= 90) return 'trending_up';
    if (popularity >= 70) return 'trending_flat';
    return 'trending_down';
  }

  public getProfitMargin(product: Product): number {
    return ((product.price - product.cost) / product.price) * 100;
  }

  public findProductById(id: string): Product | undefined {
    return this.allProducts().find(p => p.id === id);
  }

  public handleImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target) {
      target.src = 'https://via.placeholder.com/300x200/9E9E9E/ffffff?text=No+Image';
    }
  }
}