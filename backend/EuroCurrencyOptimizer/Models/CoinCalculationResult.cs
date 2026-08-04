namespace EuroCurrencyOptimizer.Models;

public record CoinCalculationResult(decimal Amount, IReadOnlyList<CoinValue> Coins, int TotalCoins);