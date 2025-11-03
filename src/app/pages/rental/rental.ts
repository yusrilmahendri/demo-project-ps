import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { RentalService } from '../../services/rental.service';

@Component({
  selector: 'app-rental',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatCheckboxModule,
    MatRadioModule,
    MatButtonModule,
  ],
  templateUrl: './rental.html',
  styleUrl: './rental.scss',
})
export class Rental {
  form: FormGroup;
  accessories = [
    { key: 'extraController', label: 'Stik Tambahan' },
    { key: 'headset', label: 'Headset' },
    { key: 'psPlus', label: 'PS Plus (Dummy)' },
  ];

  constructor(private fb: FormBuilder, private rentalService: RentalService) {
    this.form = this.fb.group({
      durationHours: [2, [Validators.required, Validators.min(1)]],
      package: ['PS5', Validators.required],
      consoleType: ['Standard', Validators.required],
      accessories: this.fb.group({
        extraController: [false],
        headset: [false],
        psPlus: [false],
      }),
      notes: [''],
      agree: [false, Validators.requiredTrue],
    });
  }

  get accessoriesGroup(): FormGroup {
    return this.form.get('accessories') as FormGroup;
  }

  get price(): number {
    const basePerHour = {
      PS3: 5000,
      PS4: 8000,
      PS5: 12000,
      Playbox: 15000,
    } as const;
    const pkg = this.form.get('package')?.value as keyof typeof basePerHour;
    const hours = this.form.get('durationHours')?.value as number;
    let total = (basePerHour[pkg] ?? 0) * hours;
    const acc = this.form.get('accessories') as FormGroup;
    if (acc.get('extraController')?.value) total += 3000 * hours;
    if (acc.get('headset')?.value) total += 2000 * hours;
    if (acc.get('psPlus')?.value) total += 4000; // flat
    return total;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.rentalService.create({
      ...(this.form.value as any),
      totalPrice: this.price,
    });
    alert(`Sewa tercatat. Total: Rp ${this.price.toLocaleString('id-ID')}`);
    this.form.reset({ durationHours: 2, package: 'PS5', consoleType: 'Standard', agree: false });
  }
}
