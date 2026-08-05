import { CoinCalculationResult } from '../../models/coin-calculation-result.model';

export interface CoinQuantityDiff {
  coinLabel: string;
  amount: number;
  quantity: number;
  quantityPrevious: number,
  diff: number;
  diffLabel: string;
}

export interface CoinCalculationDiff {
  coins: CoinQuantityDiff[];
  totalCoins: number;
  totalCoinsPrevious: number;
  totalDiff: number;
  totalDiffLabel: string;
}

function formatDiff(diff: number): string {
  return diff > 0 ? `+${diff}` : `${diff}`;
}

export function compareCoinCalculations(
  current: CoinCalculationResult,
  previous: CoinCalculationResult | null
): CoinCalculationDiff {
  const coins: CoinQuantityDiff[] = current.coins.map((coin, index) => {
    const previousQuantity = previous?.coins[index]?.value ?? 0;
    const diff = coin.value - previousQuantity;

    return {
      coinLabel: coin.coinLabel,
      amount: coin.amount,
      quantity: coin.value,
      quantityPrevious: previous?.coins[index]?.value ?? 0,
      diff,
      diffLabel: formatDiff(diff),
    };
  });

  const totalDiff = current.totalCoins - (previous?.totalCoins ?? 0);

  return {
    coins,
    totalCoins: current.totalCoins,
    totalCoinsPrevious: previous?.totalCoins ?? 0,
    totalDiff,
    totalDiffLabel: formatDiff(totalDiff),
  };
}