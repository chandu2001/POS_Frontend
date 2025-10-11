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
import { MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RestaurantDataService, Product } from '../../services/restaurant-data.service';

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
  lowStockProducts: number;
  outOfStockProducts: number;
  totalValue: number;
  categories: { [key: string]: number };
  topSellingProducts: Product[];
  recentlyUpdated: Product[];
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
    MatDialogModule,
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
  private readonly fb = inject(FormBuilder);
  private readonly dataService = inject(RestaurantDataService);

  // Products from shared data service
  readonly allProducts = this.dataService.products;
      minStock: 10,
      maxStock: 100,
      isActive: true,
      description: 'Classic beef burger with cheese, lettuce, tomato, and special sauce',
      ingredients: ['beef patty', 'cheese', 'lettuce', 'tomato', 'bun', 'special sauce'],
      allergens: ['gluten', 'dairy'],
      prepTime: 12,
      calories: 650,
      image: '/images/Cheese Burger.webp',
      lastUpdated: new Date(Date.now() - 86400000),
      createdBy: 'Chef Manager',
      popularity: 95,
      profit: 6.50
    },
    {
      id: 'P-1002',
      name: 'Margherita Pizza',
      category: 'meals',
      price: 18.00,
      cost: 9.00,
      stock: 8,
      minStock: 15,
      maxStock: 80,
      isActive: true,
      description: 'Fresh mozzarella, tomato sauce, and basil on thin crust',
      ingredients: ['pizza dough', 'mozzarella', 'tomato sauce', 'basil', 'olive oil'],
      allergens: ['gluten', 'dairy'],
      prepTime: 18,
      calories: 720,
      image: '/images/Margherita Pizza.webp',
      lastUpdated: new Date(Date.now() - 172800000),
      createdBy: 'Kitchen Team',
      popularity: 88,
      profit: 9.00
    },
    {
      id: 'P-1003',
      name: 'Caesar Salad',
      category: 'salads',
      price: 12.00,
      cost: 5.50,
      stock: 32,
      minStock: 20,
      maxStock: 60,
      isActive: true,
      description: 'Crisp romaine lettuce with parmesan, croutons, and caesar dressing',
      ingredients: ['romaine lettuce', 'parmesan cheese', 'croutons', 'caesar dressing'],
      allergens: ['dairy', 'eggs'],
      prepTime: 8,
      calories: 420,
      image: '/images/Vegetables and Berries Salad.webp',
      lastUpdated: new Date(Date.now() - 259200000),
      createdBy: 'Salad Specialist',
      popularity: 72,
      profit: 6.50
    },
    {
      id: 'P-1004',
      name: 'Chicken Wings',
      category: 'meals',
      price: 14.00,
      cost: 7.00,
      stock: 0,
      minStock: 12,
      maxStock: 70,
      isActive: true,
      description: 'Spicy buffalo wings served with celery and blue cheese dip',
      ingredients: ['chicken wings', 'buffalo sauce', 'celery', 'blue cheese dip'],
      allergens: ['dairy'],
      prepTime: 15,
      calories: 580,
      image: '/images/Chicken Wings.webp',
      lastUpdated: new Date(Date.now() - 345600000),
      createdBy: 'Grill Master',
      popularity: 84,
      profit: 7.00
    },
    {
      id: 'P-1005',
      name: 'Pasta Bolognese',
      category: 'meals',
      price: 16.50,
      cost: 8.00,
      stock: 28,
      minStock: 15,
      maxStock: 85,
      isActive: true,
      description: 'Traditional Italian pasta with rich meat sauce',
      ingredients: ['pasta', 'ground beef', 'tomato sauce', 'onions', 'herbs'],
      allergens: ['gluten'],
      prepTime: 20,
      calories: 680,
      image: '/images/Pasta Bolognese.webp',
      lastUpdated: new Date(Date.now() - 432000000),
      createdBy: 'Pasta Chef',
      popularity: 79,
      profit: 8.50
    },
    {
      id: 'P-1006',
      name: 'Fish Tacos',
      category: 'meals',
      price: 13.50,
      cost: 6.75,
      stock: 22,
      minStock: 10,
      maxStock: 50,
      isActive: true,
      description: 'Grilled fish with cabbage slaw and chipotle sauce in corn tortillas',
      ingredients: ['fish fillet', 'corn tortillas', 'cabbage', 'chipotle sauce', 'lime'],
      allergens: ['fish'],
      prepTime: 14,
      calories: 520,
      image: '/images/Fish Tacos.webp',
      lastUpdated: new Date(Date.now() - 518400000),
      createdBy: 'Mexican Specialist',
      popularity: 68,
      profit: 6.75
    },
    {
      id: 'P-1007',
      name: 'French Fries',
      category: 'sides',
      price: 8.00,
      cost: 2.50,
      stock: 85,
      minStock: 30,
      maxStock: 150,
      isActive: true,
      description: 'Crispy golden fries seasoned with sea salt',
      ingredients: ['potatoes', 'sea salt', 'vegetable oil'],
      allergens: [],
      prepTime: 8,
      calories: 365,
      image: '/images/Potato Wedges.webp',
      lastUpdated: new Date(Date.now() - 604800000),
      createdBy: 'Kitchen Team',
      popularity: 92,
      profit: 5.50
    },
    {
      id: 'P-1008',
      name: 'Garlic Bread',
      category: 'sides',
      price: 6.50,
      cost: 2.00,
      stock: 42,
      minStock: 20,
      maxStock: 80,
      isActive: true,
      description: 'Toasted bread with garlic butter and herbs',
      ingredients: ['bread', 'garlic', 'butter', 'herbs'],
      allergens: ['gluten', 'dairy'],
      prepTime: 5,
      calories: 280,
      image: '/images/Garlic Bread.webp',
      lastUpdated: new Date(Date.now() - 691200000),
      createdBy: 'Bread Baker',
      popularity: 75,
      profit: 4.50
    },
    {
      id: 'P-1009',
      name: 'Coca Cola',
      category: 'drinks',
      price: 3.50,
      cost: 1.00,
      stock: 120,
      minStock: 50,
      maxStock: 200,
      isActive: true,
      description: 'Classic refreshing cola drink',
      ingredients: ['carbonated water', 'cola syrup'],
      allergens: [],
      prepTime: 1,
      calories: 150,
      image: '/images/Coca Cola.webp',
      lastUpdated: new Date(Date.now() - 777600000),
      createdBy: 'Beverage Manager',
      popularity: 89,
      profit: 2.50
    },
    {
      id: 'P-1010',
      name: 'Orange Juice',
      category: 'drinks',
      price: 4.50,
      cost: 1.50,
      stock: 65,
      minStock: 25,
      maxStock: 100,
      isActive: true,
      description: 'Fresh squeezed orange juice',
      ingredients: ['fresh oranges'],
      allergens: [],
      prepTime: 2,
      calories: 110,
      image: '/images/Orange Juice.webp',
      lastUpdated: new Date(Date.now() - 864000000),
      createdBy: 'Juice Bar',
      popularity: 71,
      profit: 3.00
    },
    {
      id: 'P-1011',
      name: 'Chocolate Cake',
      category: 'desserts',
      price: 7.50,
      cost: 3.00,
      stock: 18,
      minStock: 8,
      maxStock: 40,
      isActive: true,
      description: 'Rich chocolate layer cake with chocolate frosting',
      ingredients: ['chocolate cake', 'chocolate frosting', 'cocoa powder'],
      allergens: ['gluten', 'dairy', 'eggs'],
      prepTime: 3,
      calories: 450,
      image: '/images/Chocolate Cake.webp',
      lastUpdated: new Date(Date.now() - 950400000),
      createdBy: 'Pastry Chef',
      popularity: 86,
      profit: 4.50
    },
    {
      id: 'P-1012',
      name: 'Ice Cream Sundae',
      category: 'desserts',
      price: 6.00,
      cost: 2.25,
      stock: 35,
      minStock: 15,
      maxStock: 60,
      isActive: false,
      description: 'Vanilla ice cream with chocolate sauce and whipped cream',
      ingredients: ['vanilla ice cream', 'chocolate sauce', 'whipped cream', 'cherry'],
      allergens: ['dairy'],
      prepTime: 4,
      calories: 320,
      image: '/images/Strawberries Ice Cream.webp',
      lastUpdated: new Date(Date.now() - 1036800000),
      createdBy: 'Dessert Specialist',
      popularity: 64,
      profit: 3.75
    }
  ]);

  // Filter and search form
  readonly filterForm = this.fb.group({
    search: [''],
    category: ['all'],
    status: ['all'], // active, inactive, all
    stockStatus: ['all'], // low, out, normal, all
    sortBy: ['name'], // name, price, stock, popularity
    sortOrder: ['asc'] // asc, desc
  });

  readonly viewMode = signal<'table' | 'cards'>('cards');
  readonly selectedCategory = signal('all');
  readonly displayedColumns = ['image', 'name', 'category', 'price', 'stock', 'status', 'popularity', 'actions'] as const;

  // Computed properties for filtering and statistics
  readonly filteredProducts = computed(() => {
    const filters = this.filterForm.value;
    let products = this.allProducts();

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.id.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
      );
    }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      products = products.filter(p => p.category === filters.category);
    }

    // Status filter
    if (filters.status && filters.status !== 'all') {
      const isActive = filters.status === 'active';
      products = products.filter(p => p.isActive === isActive);
    }

    // Stock status filter
    if (filters.stockStatus && filters.stockStatus !== 'all') {
      switch (filters.stockStatus) {
        case 'low':
          products = products.filter(p => p.stock <= p.minStock && p.stock > 0);
          break;
        case 'out':
          products = products.filter(p => p.stock === 0);
          break;
        case 'normal':
          products = products.filter(p => p.stock > p.minStock);
          break;
      }
    }

    // Sorting
    if (filters.sortBy) {
      const sortField = filters.sortBy as keyof Product;
      const isAsc = filters.sortOrder === 'asc';
      
      products = products.sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];
        
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return isAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return isAsc ? aVal - bVal : bVal - aVal;
        }
        
        return 0;
      });
    }

    return products;
  });

  // Product statistics
  readonly productStats = computed((): ProductStats => {
    const products = this.allProducts();
    const activeProducts = products.filter(p => p.isActive);
    const lowStockProducts = products.filter(p => p.stock <= p.minStock && p.stock > 0);
    const outOfStockProducts = products.filter(p => p.stock === 0);
    
    const categories = products.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });

    const totalValue = products.reduce((sum, p) => sum + (p.stock * p.cost), 0);
    const topSellingProducts = products
      .filter(p => p.isActive)
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 5);
    
    const recentlyUpdated = products
      .sort((a, b) => b.lastUpdated.getTime() - a.lastUpdated.getTime())
      .slice(0, 5);

    return {
      totalProducts: products.length,
      activeProducts: activeProducts.length,
      lowStockProducts: lowStockProducts.length,
      outOfStockProducts: outOfStockProducts.length,
      totalValue,
      categories,
      topSellingProducts,
      recentlyUpdated
    };
  });

  // Inventory alerts
  readonly inventoryAlerts = computed((): InventoryAlert[] => {
    const products = this.allProducts();
    const alerts: InventoryAlert[] = [];

    products.forEach(product => {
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
          severity: product.stock < product.minStock * 0.5 ? 'high' : 'medium'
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

  readonly categories = computed(() => {
    const cats = [...new Set(this.allProducts().map(p => p.category))];
    return cats.sort();
  });

  readonly totalInventoryValue = computed(() => {
    return this.allProducts().reduce((sum, p) => sum + (p.stock * p.cost), 0);
  });

  readonly averageProfit = computed(() => {
    const products = this.allProducts().filter(p => p.isActive);
    return products.length > 0 ? products.reduce((sum, p) => sum + p.profit, 0) / products.length : 0;
  });

  // Methods
  clearFilters() {
    this.filterForm.reset({
      search: '',
      category: 'all',
      status: 'all',
      stockStatus: 'all',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  }

  toggleViewMode() {
    this.viewMode.update(mode => mode === 'table' ? 'cards' : 'table');
  }

  addProduct() {
    console.log('Opening add product dialog...');
    // Implement add product functionality
  }

  editProduct(product: Product) {
    console.log('Editing product:', product);
    // Implement edit product functionality
  }

  deleteProduct(product: Product) {
    console.log('Deleting product:', product);
    // Implement delete product functionality
  }

  toggleProductStatus(product: Product) {
    console.log('Toggling status for:', product);
    // Implement status toggle functionality
  }

  updateStock(product: Product, newStock: number) {
    console.log('Updating stock for:', product, 'to:', newStock);
    // Implement stock update functionality
  }

  exportProducts() {
    console.log('Exporting products...');
    // Implement export functionality
  }

  importProducts() {
    console.log('Importing products...');
    // Implement import functionality
  }

  getStockStatus(product: Product): 'normal' | 'low' | 'out' | 'overstock' {
    if (product.stock === 0) return 'out';
    if (product.stock <= product.minStock) return 'low';
    if (product.stock > product.maxStock * 0.9) return 'overstock';
    return 'normal';
  }

  getStockProgressValue(product: Product): number {
    return Math.min((product.stock / product.maxStock) * 100, 100);
  }

  getPopularityIcon(popularity: number): string {
    if (popularity >= 90) return 'trending_up';
    if (popularity >= 70) return 'trending_flat';
    return 'trending_down';
  }

  getProfitMargin(product: Product): number {
    return ((product.price - product.cost) / product.price) * 100;
  }

  findProductById(id: string): Product | undefined {
    return this.allProducts().find(p => p.id === id);
  }

  handleImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target) {
      target.src = 'https://via.placeholder.com/300x200/9E9E9E/ffffff?text=No+Image';
    }
  }
}
