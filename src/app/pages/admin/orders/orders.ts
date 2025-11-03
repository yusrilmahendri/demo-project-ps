import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { OrderService, ShopOrder } from '../../../services/order.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class AdminOrders {
  orders: ShopOrder[] = [];

  constructor(private ordersSvc: OrderService) {
    this.refresh();
  }

  refresh(): void {
    this.orders = this.ordersSvc.list().sort((a, b) => a.createdAt < b.createdAt ? 1 : -1);
  }

  clearAll(): void {
    if (confirm('Hapus semua order?')) {
      this.ordersSvc.clear();
      this.refresh();
    }
  }
}


