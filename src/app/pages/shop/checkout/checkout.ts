import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { OrderService } from '../../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  form: FormGroup;

  constructor(private fb: FormBuilder, private orders: OrderService) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      phone: ['', Validators.required],
      address: [''],
    });
  }

  get items(): any[] { return JSON.parse(localStorage.getItem('cart') || '[]'); }
  set items(v: any[]) { localStorage.setItem('cart', JSON.stringify(v)); }

  get total(): number {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  placeOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const order = this.orders.create({
      customer: this.form.value,
      items: this.items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
      total: this.total,
    });
    this.items = [];
    alert(`Pesanan berhasil dibuat. ID: ${order.id}`);
  }
}
