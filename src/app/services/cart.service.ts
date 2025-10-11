import { Injectable, computed, signal } from '@angular/core';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSignal = signal<CartItem[]>([]);

  readonly items = computed(() => this.itemsSignal());
  readonly subtotal = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  readonly taxRate = signal(0.07); // 7% tax (example)
  readonly tax = computed(() => this.subtotal() * this.taxRate());
  readonly total = computed(() => this.subtotal() + this.tax());

  addItem(item: { id: string; name: string; price: number; imageUrl: string }, quantity = 1): void {
    const items = [...this.itemsSignal()];
    const index = items.findIndex(i => i.id === item.id);
    if (index >= 0) {
      items[index] = { ...items[index], quantity: items[index].quantity + quantity };
    } else {
      items.push({ ...item, quantity });
    }
    this.itemsSignal.set(items);
  }

  removeItem(id: string): void {
    this.itemsSignal.set(this.itemsSignal().filter(i => i.id !== id));
  }

  updateQuantity(id: string, quantity: number): void {
    if (quantity <= 0) return this.removeItem(id);
    const items = this.itemsSignal().map(i => (i.id === id ? { ...i, quantity } : i));
    this.itemsSignal.set(items);
  }

  clear(): void {
    this.itemsSignal.set([]);
  }
}

