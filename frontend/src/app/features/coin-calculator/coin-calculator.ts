import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

export type CalculationMode = 'frontend' | 'backend';

@Component({
  selector: 'app-coin-calculator',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './coin-calculator.html',
  styleUrl: './coin-calculator.css',
})

export class CoinCalculator {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    amount: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0.01),
      Validators.pattern(/^\d+(\.\d{1,2})?$/),
    ]),
    mode: this.fb.control<CalculationMode>('frontend', { nonNullable: true }),
  });

  get amountLabel(): string {
    const amount = this.form.controls.amount.value;
    return amount && amount > 0 ? `${amount}`.replace('.', ',') + ` €`: '';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  }
}
