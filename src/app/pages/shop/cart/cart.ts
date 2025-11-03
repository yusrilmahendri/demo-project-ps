import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  get items(): any[] { return JSON.parse(localStorage.getItem('cart') || '[]'); }
  set items(val: any[]) { localStorage.setItem('cart', JSON.stringify(val)); }

  get total(): number {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  inc(id: string) {
    const items = this.items;
    const it = items.find(i => i.id === id);
    if (it) it.qty += 1;
    this.items = items;
  }

  dec(id: string) {
    let items = this.items;
    const it = items.find(i => i.id === id);
    if (it) {
      it.qty -= 1;
      if (it.qty <= 0) items = items.filter(i => i.id !== id);
      this.items = items;
    }
  }

  clear() { this.items = []; }
}
