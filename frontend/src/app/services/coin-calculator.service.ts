import { Injectable } from '@angular/core';
import { CoinCalculationResult } from '../models/coin-calculation-result.model';
import { CoinValue } from '../models/coin-values.model';

const COIN_VALUES: { label: string; coinValue: number }[] = [
  { label: '200,00', coinValue: 200 },
  { label: '100,00', coinValue: 100 },
  { label: '50,00', coinValue: 50 },
  { label: '20,00', coinValue: 20 },
  { label: '10,00', coinValue: 10 },
  { label: '5,00', coinValue: 5 },
  { label: '2,00', coinValue: 2 },
  { label: '1,00', coinValue: 1 },
  { label: '0,50', coinValue: 0.5 },
  { label: '0,20', coinValue: 0.2 },
  { label: '0,10', coinValue: 0.1 },
  { label: '0,05', coinValue: 0.05 },
  { label: '0,02', coinValue: 0.02 },
  { label: '0,01', coinValue: 0.01 }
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

    for (const { label, coinValue } of COIN_VALUES) {
      const quantity = Math.floor(remaining / coinValue);
      remaining %= coinValue;
      remaining = Math.round(remaining * 100) / 100;
      coins.push({ coinLabel: label, amount: coinValue, value: quantity });
      totalCoins += quantity;
    }

    return { amount: amount, coins, totalCoins };
  }
}