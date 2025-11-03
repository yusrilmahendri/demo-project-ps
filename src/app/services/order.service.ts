import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type ShopOrderItem = { id: string; name: string; price: number; qty: number };
export type ShopOrder = {
  id: string;
  createdAt: string;
  customer: { fullName: string; phone: string; address?: string };
  items: ShopOrderItem[];
  total: number;
};

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly key = 'shopOrders';

  constructor(private storage: StorageService) {}

  list(): ShopOrder[] {
    return this.storage.getItem<ShopOrder[]>(this.key, []);
  }

  create(order: Omit<ShopOrder, 'id' | 'createdAt'>): ShopOrder {
    const newOrder: ShopOrder = {
      ...order,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const list = this.list();
    list.push(newOrder);
    this.storage.setItem(this.key, list);
    return newOrder;
  }

  clear(): void {
    this.storage.setItem<ShopOrder[]>(this.key, []);
  }
}


