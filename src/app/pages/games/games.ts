import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GameItem, GameService } from '../../services/game.service';

@Component({
  selector: 'app-games',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatTableModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './games.html',
  styleUrl: './games.scss',
})
export class Games {
  filter = '';
  games: GameItem[] = [];
  selected: Set<string> = new Set();

  // admin form state
  newGame: Omit<GameItem, 'id'> = {
    title: '',
    sizeGb: 0,
    category: '',
    price: 0,
    posterUrl: ''
  };

  constructor(private gameService: GameService) {
    this.refresh();
  }

  refresh(): void {
    this.games = this.gameService.list();
  }

  toggle(id: string, checked: boolean): void {
    if (checked) this.selected.add(id);
    else this.selected.delete(id);
  }

  get filtered() {
    const q = this.filter.trim().toLowerCase();
    return q
      ? this.games.filter(g => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q))
      : this.games;
  }

  get totalSizeGb(): number {
    return this.games
      .filter(g => this.selected.has(g.id))
      .reduce((sum, g) => sum + g.sizeGb, 0);
  }

  get totalPrice(): number {
    return this.games
      .filter(g => this.selected.has(g.id))
      .reduce((sum, g) => sum + g.price, 0);
  }

  submitSelection(): void {
    const picked = this.games.filter(g => this.selected.has(g.id));
    if (picked.length === 0) {
      alert('Pilih minimal satu game.');
      return;
    }
    this.gameService.createInstallRequest({
      items: picked,
      totalSizeGb: this.totalSizeGb,
      totalPrice: this.totalPrice,
      customerName: undefined,
      customerPhone: undefined,
    });
    this.selected.clear();
    alert(`Pilihan game terkirim ke admin. Total size: ${this.totalSizeGb} GB, Harga: Rp ${this.totalPrice.toLocaleString('id-ID')}`);
  }

  addGame(): void {
    if (!this.newGame.title || !this.newGame.category || this.newGame.sizeGb <= 0) {
      alert('Isi judul, kategori, dan size dengan benar.');
      return;
    }
    this.gameService.add(this.newGame);
    this.newGame = { title: '', category: '', sizeGb: 0, price: 0, posterUrl: '' };
    this.refresh();
  }

  deleteGame(id: string): void {
    if (confirm('Hapus game ini?')) {
      this.gameService.remove(id);
      this.refresh();
    }
  }
}
