import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock: number;
  isActive: boolean;
  description: string;
  ingredients: string[];
  allergens: string[];
  prepTime: number;
  calories: number;
  image: string;
  lastUpdated: Date;
  createdBy: string;
  popularity: number;
  profit: number;
}

export interface Table {
  id: string;
  number: number;
  seats: number;
  capacity?: number;
  status: 'available' | 'occupied' | 'reserved' | 'cleaning' | 'maintenance';
  customerName?: string;
  customerCount?: number;
  orderTotal?: number;
  orderItems?: number;
  timeOccupied?: Date;
  estimatedFinish?: Date;
  waiter?: string;
  notes?: string;
  zone: string;
  currentOrderId?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  tableId?: string;
  tableNumber?: number;
  customerName: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  timestamp: Date;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod?: 'cash' | 'card' | 'digital';
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  cashier: string;
  waiter?: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class RestaurantDataService {
  
  // Core restaurant data
  readonly products = signal<Product[]>([
    {
      id: 'P-1001',
      name: 'Cheese Burger',
      category: 'meals',
      price: 15.00,
      cost: 8.50,
      stock: 45,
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

  readonly tables = signal<Table[]>([
    {
      id: 'T001',
      number: 1,
      seats: 4,
      capacity: 4,
      status: 'occupied',
      customerName: 'Johnson Family',
      customerCount: 4,
      orderTotal: 85.50,
      orderItems: 6,
      timeOccupied: new Date(Date.now() - 45 * 60000),
      estimatedFinish: new Date(Date.now() + 15 * 60000),
      waiter: 'Alice Smith',
      zone: 'main',
      notes: 'Birthday celebration - requested quiet table',
      currentOrderId: 'ORD-2025-001'
    },
    {
      id: 'T002',
      number: 2,
      seats: 2,
      capacity: 2,
      status: 'available',
      zone: 'main'
    },
    {
      id: 'T003',
      number: 3,
      seats: 6,
      capacity: 6,
      status: 'reserved',
      customerName: 'Williams Party',
      customerCount: 6,
      timeOccupied: new Date(Date.now() + 30 * 60000),
      waiter: 'Bob Johnson',
      zone: 'main',
      notes: 'Anniversary dinner - requested window table'
    },
    {
      id: 'T004',
      number: 4,
      seats: 4,
      capacity: 4,
      status: 'cleaning',
      zone: 'main'
    },
    {
      id: 'T005',
      number: 5,
      seats: 2,
      capacity: 2,
      status: 'occupied',
      customerName: 'Davis Couple',
      customerCount: 2,
      orderTotal: 42.75,
      orderItems: 3,
      timeOccupied: new Date(Date.now() - 25 * 60000),
      estimatedFinish: new Date(Date.now() + 35 * 60000),
      waiter: 'Carol White',
      zone: 'main',
      currentOrderId: 'ORD-2025-002'
    },
    {
      id: 'T007',
      number: 7,
      seats: 4,
      capacity: 4,
      status: 'occupied',
      customerName: 'Brown Group',
      customerCount: 3,
      orderTotal: 67.25,
      orderItems: 4,
      timeOccupied: new Date(Date.now() - 60 * 60000),
      estimatedFinish: new Date(Date.now() + 10 * 60000),
      waiter: 'Alice Smith',
      zone: 'main',
      currentOrderId: 'ORD-2025-003'
    },
    {
      id: 'T009',
      number: 9,
      seats: 4,
      capacity: 4,
      status: 'occupied',
      customerName: 'Miller Family',
      customerCount: 4,
      orderTotal: 78.90,
      orderItems: 5,
      timeOccupied: new Date(Date.now() - 35 * 60000),
      estimatedFinish: new Date(Date.now() + 25 * 60000),
      waiter: 'David Green',
      zone: 'patio',
      currentOrderId: 'ORD-2025-004'
    },
    {
      id: 'T016',
      number: 16,
      seats: 2,
      capacity: 2,
      status: 'occupied',
      customerName: 'Anderson',
      customerCount: 1,
      orderTotal: 28.50,
      orderItems: 2,
      timeOccupied: new Date(Date.now() - 20 * 60000),
      waiter: 'Bar Staff',
      zone: 'bar',
      currentOrderId: 'ORD-2025-005'
    },
    {
      id: 'T019',
      number: 19,
      seats: 4,
      capacity: 4,
      status: 'occupied',
      customerName: 'Happy Hour Group',
      customerCount: 4,
      orderTotal: 95.75,
      orderItems: 8,
      timeOccupied: new Date(Date.now() - 90 * 60000),
      waiter: 'Bar Staff',
      zone: 'bar',
      currentOrderId: 'ORD-2025-006'
    }
  ]);

  // Create realistic orders based on occupied tables
  readonly orders = signal<Order[]>([
    {
      id: 'ORD-2025-001',
      orderNumber: '000056',
      tableId: 'T001',
      tableNumber: 1,
      customerName: 'Johnson Family',
      items: [
        { id: 'P-1001', name: 'Cheese Burger', price: 15.00, quantity: 2, category: 'meals', imageUrl: '/images/Cheese Burger.webp' },
        { id: 'P-1002', name: 'Margherita Pizza', price: 18.00, quantity: 1, category: 'meals', imageUrl: '/images/Margherita Pizza.webp' },
        { id: 'P-1007', name: 'French Fries', price: 8.00, quantity: 2, category: 'sides', imageUrl: '/images/Potato Wedges.webp' },
        { id: 'P-1010', name: 'Orange Juice', price: 4.50, quantity: 2, category: 'drinks', imageUrl: '/images/Orange Juice.webp' },
        { id: 'P-1011', name: 'Chocolate Cake', price: 7.50, quantity: 1, category: 'desserts', imageUrl: '/images/Chocolate Cake.webp' }
      ],
      status: 'preparing',
      timestamp: new Date(Date.now() - 45 * 60000),
      subtotal: 79.50,
      tax: 6.00,
      total: 85.50,
      paymentMethod: 'card',
      orderType: 'dine-in',
      cashier: 'Sarah Cashier',
      waiter: 'Alice Smith',
      notes: 'Birthday celebration - add candle to cake'
    },
    {
      id: 'ORD-2025-002',
      orderNumber: '000057',
      tableId: 'T005',
      tableNumber: 5,
      customerName: 'Davis Couple',
      items: [
        { id: 'P-1003', name: 'Caesar Salad', price: 12.00, quantity: 1, category: 'salads', imageUrl: '/images/Vegetables and Berries Salad.webp' },
        { id: 'P-1005', name: 'Pasta Bolognese', price: 16.50, quantity: 1, category: 'meals', imageUrl: '/images/Pasta Bolognese.webp' },
        { id: 'P-1008', name: 'Garlic Bread', price: 6.50, quantity: 1, category: 'sides', imageUrl: '/images/Garlic Bread.webp' },
        { id: 'P-1009', name: 'Coca Cola', price: 3.50, quantity: 2, category: 'drinks', imageUrl: '/images/Coca Cola.webp' }
      ],
      status: 'ready',
      timestamp: new Date(Date.now() - 25 * 60000),
      subtotal: 39.50,
      tax: 3.25,
      total: 42.75,
      paymentMethod: 'cash',
      orderType: 'dine-in',
      cashier: 'Sarah Cashier',
      waiter: 'Carol White'
    },
    {
      id: 'ORD-2025-003',
      orderNumber: '000058',
      tableId: 'T007',
      tableNumber: 7,
      customerName: 'Brown Group',
      items: [
        { id: 'P-1006', name: 'Fish Tacos', price: 13.50, quantity: 2, category: 'meals', imageUrl: '/images/Fish Tacos.webp' },
        { id: 'P-1001', name: 'Cheese Burger', price: 15.00, quantity: 1, category: 'meals', imageUrl: '/images/Cheese Burger.webp' },
        { id: 'P-1007', name: 'French Fries', price: 8.00, quantity: 2, category: 'sides', imageUrl: '/images/Potato Wedges.webp' },
        { id: 'P-1010', name: 'Orange Juice', price: 4.50, quantity: 3, category: 'drinks', imageUrl: '/images/Orange Juice.webp' }
      ],
      status: 'completed',
      timestamp: new Date(Date.now() - 60 * 60000),
      subtotal: 62.50,
      tax: 4.75,
      total: 67.25,
      paymentMethod: 'card',
      orderType: 'dine-in',
      cashier: 'Sarah Cashier',
      waiter: 'Alice Smith'
    },
    {
      id: 'ORD-2025-004',
      orderNumber: '000059',
      tableId: 'T009',
      tableNumber: 9,
      customerName: 'Miller Family',
      items: [
        { id: 'P-1002', name: 'Margherita Pizza', price: 18.00, quantity: 1, category: 'meals', imageUrl: '/images/Margherita Pizza.webp' },
        { id: 'P-1004', name: 'Chicken Wings', price: 14.00, quantity: 1, category: 'meals', imageUrl: '/images/Chicken Wings.webp' },
        { id: 'P-1003', name: 'Caesar Salad', price: 12.00, quantity: 1, category: 'salads', imageUrl: '/images/Vegetables and Berries Salad.webp' },
        { id: 'P-1009', name: 'Coca Cola', price: 3.50, quantity: 4, category: 'drinks', imageUrl: '/images/Coca Cola.webp' },
        { id: 'P-1012', name: 'Ice Cream Sundae', price: 6.00, quantity: 2, category: 'desserts', imageUrl: '/images/Strawberries Ice Cream.webp' }
      ],
      status: 'preparing',
      timestamp: new Date(Date.now() - 35 * 60000),
      subtotal: 72.00,
      tax: 6.90,
      total: 78.90,
      paymentMethod: 'digital',
      orderType: 'dine-in',
      cashier: 'Sarah Cashier',
      waiter: 'David Green'
    },
    {
      id: 'ORD-2025-005',
      orderNumber: '000060',
      tableId: 'T016',
      tableNumber: 16,
      customerName: 'Anderson',
      items: [
        { id: 'P-1001', name: 'Cheese Burger', price: 15.00, quantity: 1, category: 'meals', imageUrl: '/images/Cheese Burger.webp' },
        { id: 'P-1007', name: 'French Fries', price: 8.00, quantity: 1, category: 'sides', imageUrl: '/images/Potato Wedges.webp' },
        { id: 'P-1009', name: 'Coca Cola', price: 3.50, quantity: 1, category: 'drinks', imageUrl: '/images/Coca Cola.webp' }
      ],
      status: 'ready',
      timestamp: new Date(Date.now() - 20 * 60000),
      subtotal: 26.50,
      tax: 2.00,
      total: 28.50,
      paymentMethod: 'cash',
      orderType: 'dine-in',
      cashier: 'Sarah Cashier',
      waiter: 'Bar Staff'
    },
    {
      id: 'ORD-2025-006',
      orderNumber: '000061',
      tableId: 'T019',
      tableNumber: 19,
      customerName: 'Happy Hour Group',
      items: [
        { id: 'P-1004', name: 'Chicken Wings', price: 14.00, quantity: 2, category: 'meals', imageUrl: '/images/Chicken Wings.webp' },
        { id: 'P-1007', name: 'French Fries', price: 8.00, quantity: 3, category: 'sides', imageUrl: '/images/Potato Wedges.webp' },
        { id: 'P-1008', name: 'Garlic Bread', price: 6.50, quantity: 2, category: 'sides', imageUrl: '/images/Garlic Bread.webp' },
        { id: 'P-1009', name: 'Coca Cola', price: 3.50, quantity: 4, category: 'drinks', imageUrl: '/images/Coca Cola.webp' },
        { id: 'P-1010', name: 'Orange Juice', price: 4.50, quantity: 2, category: 'drinks', imageUrl: '/images/Orange Juice.webp' }
      ],
      status: 'completed',
      timestamp: new Date(Date.now() - 90 * 60000),
      subtotal: 87.00,
      tax: 8.75,
      total: 95.75,
      paymentMethod: 'card',
      orderType: 'dine-in',
      cashier: 'Sarah Cashier',
      waiter: 'Bar Staff'
    }
  ]);

  // Computed properties for menu items (for cashier billing)
  readonly menuItems = computed(() => {
    return this.products()
      .filter(p => p.isActive && p.stock > 0)
      .map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        category: p.category,
        imageUrl: p.image
      }));
  });

  // Computed properties for statistics
  readonly currentOrders = computed(() => {
    return this.orders().filter(order => 
      order.status === 'pending' || 
      order.status === 'preparing' || 
      order.status === 'ready'
    );
  });

  readonly completedOrdersToday = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return this.orders().filter(order => 
      order.status === 'completed' && 
      order.timestamp >= today
    );
  });

  readonly totalRevenueToday = computed(() => {
    return this.completedOrdersToday().reduce((sum, order) => sum + order.total, 0);
  });

  readonly occupiedTables = computed(() => {
    return this.tables().filter(table => table.status === 'occupied');
  });

  // Methods to update data
  updateProductStock(productId: string, newStock: number) {
    this.products.update(products => 
      products.map(p => 
        p.id === productId ? { ...p, stock: newStock } : p
      )
    );
  }

  updateTableStatus(tableId: string, status: Table['status'], updates?: Partial<Table>) {
    this.tables.update(tables => 
      tables.map(table => 
        table.id === tableId ? { ...table, status, ...updates } : table
      )
    );
  }

  updateTable(tableId: string, updates: Partial<Table>) {
    this.tables.update(tables => 
      tables.map(table => 
        table.id === tableId ? { ...table, ...updates } : table
      )
    );
  }

  addOrder(order: Order) {
    this.orders.update(orders => [...orders, order]);
  }

  updateOrderStatus(orderId: string, status: Order['status']) {
    this.orders.update(orders => 
      orders.map(order => 
        order.id === orderId ? { ...order, status } : order
      )
    );
  }

  getProductById(id: string): Product | undefined {
    return this.products().find(p => p.id === id);
  }

  getTableById(id: string): Table | undefined {
    return this.tables().find(t => t.id === id);
  }

  getOrderById(id: string): Order | undefined {
    return this.orders().find(o => o.id === id);
  }
}