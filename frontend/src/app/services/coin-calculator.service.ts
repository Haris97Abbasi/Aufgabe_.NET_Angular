import { Injectable } from '@angular/core';
import { CoinCalculationResult } from '../models/coin-calculation-result.model';
import { CoinValue } from '../models/coin-values.model';

const TILE_SIZES: { label: string; amount: number }[] = [
  { label: '100x100', amount: 10000 },
  { label: '50x50', amount: 2500 },
  { label: '20x20', amount: 400 },
  { label: '10x10', amount: 100 },
];

@Injectable({ providedIn: 'root' })
export class CoinCalculatorService {
  calculate(amount: number): CoinCalculationResult {
    if (amount <= 0) {
      throw new Error('Der Betrag muss größer als null sein.');
    }

    if (amount !== Math.round(amount * 100) / 100) {
      throw new Error('Der Betrag darf nicht mehr als zwei Dezimalstellen haben.');
    }

    let remaining = amount;
    const coins: CoinValue[] = [];
    let totalCoins = 0;

    for (const { label, amount } of TILE_SIZES) {
      const quantity = Math.floor(remaining / amount);
      remaining %= amount;
      coins.push({ coinLabel: label, amount, value: quantity });
      totalCoins += quantity;
    }

    return { amount: amount, coins, totalCoins };
  }
}