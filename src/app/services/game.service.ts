import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type GameItem = {
  id: string;
  title: string;
  sizeGb: number;
  category: string;
  price: number;
  posterUrl?: string;
};

export type GameInstallRequest = {
  id: string;
  createdAt: string;
  customerName?: string;
  customerPhone?: string;
  items: GameItem[];
  totalSizeGb: number;
  totalPrice: number;
};

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly key = 'games';
  private readonly requestKey = 'gameInstallRequests';

  constructor(private storage: StorageService) {
    // Seed with some defaults if empty
    const current = this.storage.getItem<GameItem[]>(this.key, []);
    if (!current || current.length === 0) {
      this.storage.setItem<GameItem[]>(this.key, [
        { id: '1', title: 'FIFA 24', sizeGb: 45, category: 'Sports', price: 10000 },
        { id: '2', title: 'God of War', sizeGb: 80, category: 'Action', price: 15000 },
        { id: '3', title: 'Gran Turismo 7', sizeGb: 95, category: 'Racing', price: 15000 },
        { id: '4', title: 'Spider-Man', sizeGb: 70, category: 'Action', price: 15000 },
      ]);
    }
  }

  list(): GameItem[] {
    return this.storage.getItem<GameItem[]>(this.key, []);
  }

  add(item: Omit<GameItem, 'id'>): GameItem {
    const list = this.list();
    const newItem: GameItem = { ...item, id: crypto.randomUUID() };
    list.push(newItem);
    this.storage.setItem(this.key, list);
    return newItem;
  }

  update(id: string, patch: Partial<GameItem>): void {
    const list = this.list().map(g => (g.id === id ? { ...g, ...patch } : g));
    this.storage.setItem(this.key, list);
  }

  remove(id: string): void {
    const list = this.list().filter(g => g.id !== id);
    this.storage.setItem(this.key, list);
  }

  createInstallRequest(payload: Omit<GameInstallRequest, 'id' | 'createdAt'>): GameInstallRequest {
    const request: GameInstallRequest = {
      ...payload,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const list = this.storage.getItem<GameInstallRequest[]>(this.requestKey, []);
    list.push(request);
    this.storage.setItem(this.requestKey, list);
    return request;
  }

  listInstallRequests(): GameInstallRequest[] {
    return this.storage.getItem<GameInstallRequest[]>(this.requestKey, []);
  }

  clearInstallRequests(): void {
    this.storage.setItem<GameInstallRequest[]>(this.requestKey, []);
  }
}


