// This file is now deprecated in favor of RestaurantDataService
// Keeping for backward compatibility during migration

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}

// Import from shared service instead
import { RestaurantDataService } from '../services/restaurant-data.service';
import { inject } from '@angular/core';

// Helper function to get menu items from shared service
export function getMenuItems(): MenuItem[] {
  const dataService = inject(RestaurantDataService);
  return dataService.menuItems();
}

// Static export for components that haven't migrated yet
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'P-1001',
    name: 'Cheese Burger',
    price: 15.00,
    category: 'meals',
    imageUrl: '/images/Cheese Burger.webp'
  },
  {
    id: 'P-1002',
    name: 'Margherita Pizza',
    price: 18.00,
    category: 'meals',
    imageUrl: '/images/Margherita Pizza.webp'
  },
  {
    id: 'P-1003',
    name: 'Caesar Salad',
    price: 12.00,
    category: 'salads',
    imageUrl: '/images/Vegetables and Berries Salad.webp'
  },
  {
    id: 'P-1004',
    name: 'Chicken Wings',
    price: 14.00,
    category: 'meals',
    imageUrl: '/images/Chicken Wings.webp'
  },
  {
    id: 'P-1005',
    name: 'Pasta Bolognese',
    price: 16.50,
    category: 'meals',
    imageUrl: '/images/Pasta Bolognese.webp'
  },
  {
    id: 'P-1006',
    name: 'Fish Tacos',
    price: 13.50,
    category: 'meals',
    imageUrl: '/images/Fish Tacos.webp'
  },
  {
    id: 'P-1007',
    name: 'French Fries',
    price: 8.00,
    category: 'sides',
    imageUrl: '/images/Potato Wedges.webp'
  },
  {
    id: 'P-1008',
    name: 'Garlic Bread',
    price: 6.50,
    category: 'sides',
    imageUrl: '/images/Garlic Bread.webp'
  },
  {
    id: 'P-1009',
    name: 'Coca Cola',
    price: 3.50,
    category: 'drinks',
    imageUrl: '/images/Coca Cola.webp'
  },
  {
    id: 'P-1010',
    name: 'Orange Juice',
    price: 4.50,
    category: 'drinks',
    imageUrl: '/images/Orange Juice.webp'
  },
  {
    id: 'P-1011',
    name: 'Chocolate Cake',
    price: 7.50,
    category: 'desserts',
    imageUrl: '/images/Chocolate Cake.webp'
  },
  {
    id: 'P-1012',
    name: 'Ice Cream Sundae',
    price: 6.00,
    category: 'desserts',
    imageUrl: '/images/Strawberries Ice Cream.webp'
  }
];
