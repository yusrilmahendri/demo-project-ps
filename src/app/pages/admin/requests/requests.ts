import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { GameService, GameInstallRequest } from '../../../services/game.service';

@Component({
  selector: 'app-admin-requests',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './requests.html',
  styleUrl: './requests.scss',
})
export class AdminRequests {
  requests: GameInstallRequest[] = [];

  constructor(private games: GameService) {
    this.refresh();
  }

  refresh(): void {
    this.requests = this.games.listInstallRequests().sort((a, b) => a.createdAt < b.createdAt ? 1 : -1);
  }

  clearAll(): void {
    if (confirm('Kosongkan semua permintaan install game?')) {
      this.games.clearInstallRequests();
      this.refresh();
    }
  }
}


