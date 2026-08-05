import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
// import { JsonPipe } from '@angular/common';
import { compareCoinCalculations, CoinCalculationDiff } from './coin-comparison';
import { CoinCalculationResult } from '../../models/coin-calculation-result.model';
import { CoinApiService } from '../../services/coin-api.service';
import { CoinCalculatorService } from '../../services/coin-calculator.service';

export type CalculationMode = 'frontend' | 'backend';

@Component({
  selector: 'app-coin-calculator',
  standalone: true,
  // imports: [ReactiveFormsModule, JsonPipe],
  imports: [ReactiveFormsModule],
  templateUrl: './coin-calculator.html',
  styleUrl: './coin-calculator.css',
})

export class CoinCalculator {
  private readonly fb = inject(FormBuilder);
  private readonly calculatorService = inject(CoinCalculatorService);
  private readonly apiService = inject(CoinApiService);

  readonly form = this.fb.group({
    amount: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0.01),
      Validators.pattern(/^\d+(\.\d{1,2})?$/),
    ]),
    mode: this.fb.control<CalculationMode>('frontend', { nonNullable: true }),
  });

  result: CoinCalculationResult | null = null;
  previousResult: CoinCalculationResult | null = null;

  get amountLabel(): string {
    const amount = this.form.controls.amount.value;
    return amount && amount > 0 ? `${amount}`.replace('.', ',') + ` €`: '';
  }

  get comparison(): CoinCalculationDiff | null {
    if (!this.result || !this.previousResult) {
      return null;
    }
    return compareCoinCalculations(this.result, this.previousResult);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { amount, mode } = this.form.getRawValue();

    if (mode === 'frontend') {
      const result = this.calculatorService.calculate(amount!); 
      this.applyResult(result);
    } 
    else {
      this.apiService.calculate(amount!).subscribe((result) => this.applyResult(result));
    }
  }

  private applyResult(newResult: CoinCalculationResult): void {
    this.previousResult = this.result;
    this.result = newResult;
  }

}
