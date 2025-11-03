import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type MembershipData = {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  address?: string;
  notes?: string;
};

@Injectable({ providedIn: 'root' })
export class MembershipService {
  private readonly key = 'memberships';

  constructor(private storage: StorageService) {}

  list(): MembershipData[] {
    return this.storage.getItem<MembershipData[]>(this.key, []);
  }

  create(data: Omit<MembershipData, 'id' | 'createdAt'>): MembershipData {
    const newMember: MembershipData = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const list = this.list();
    list.push(newMember);
    this.storage.setItem(this.key, list);
    return newMember;
  }
}


