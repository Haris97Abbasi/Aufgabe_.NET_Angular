import { CoinValue } from './coin-values.model';

export interface CoinCalculationResult {
  amount: number;
  coins: CoinValue[];
  totalCoins: number;
}