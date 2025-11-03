import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  products = [
    { id: 'ps5', name: 'PlayStation 5', price: 8500000, image: 'https://via.placeholder.com/300x180?text=PS5' },
    { id: 'ps4', name: 'PlayStation 4', price: 4500000, image: 'https://via.placeholder.com/300x180?text=PS4' },
    { id: 'dualSense', name: 'Stik DualSense', price: 1200000, image: 'https://via.placeholder.com/300x180?text=DualSense' },
    { id: 'headset', name: 'Headset Gaming', price: 600000, image: 'https://via.placeholder.com/300x180?text=Headset' },
  ];

  addToCart(product: any) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((i: any) => i.id === product.id);
    if (existing) existing.qty += 1; else cart.push({ ...product, qty: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Ditambahkan ke keranjang.');
  }
}
