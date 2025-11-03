import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type RentalRequest = {
  id: string;
  createdAt: string;
  durationHours: number;
  package: 'PS3' | 'PS4' | 'PS5' | 'Playbox';
  consoleType: string;
  accessories: { extraController: boolean; headset: boolean; psPlus: boolean };
  notes?: string;
  totalPrice: number;
};

@Injectable({ providedIn: 'root' })
export class RentalService {
  private readonly key = 'rentals';

  constructor(private storage: StorageService) {}

  list(): RentalRequest[] {
    return this.storage.getItem<RentalRequest[]>(this.key, []);
  }

  create(request: Omit<RentalRequest, 'id' | 'createdAt'>): RentalRequest {
    const rec: RentalRequest = { ...request, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    const list = this.list();
    list.push(rec);
    this.storage.setItem(this.key, list);
    return rec;
  }
}


