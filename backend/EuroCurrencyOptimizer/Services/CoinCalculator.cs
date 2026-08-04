using EuroCurrencyOptimizer.Models;

namespace EuroCurrencyOptimizer.Services
{
    public class CoinCalculator : ICoinCalculator
    {
        private static readonly (string Label, decimal Amount)[] CoinValues =
        [
            ("200,00", 200.00M),
            ("100,00", 100.00M),
            ("50,00", 50.00M),
            ("20,00", 20.00M),
            ("10,00", 10.00M),
            ("5,00", 5.00M),
            ("2,00", 2.00M),
            ("1,00", 1.00M),
            ("0,50", 0.50M),
            ("0,20", 0.20M),
            ("0,10", 0.10M),
            ("0,05", 0.05M),
            ("0,02", 0.02M),
            ("0,01", 0.01M)
        ];

        public CoinCalculationResult Calculate(decimal Amount)
        {
            if (Amount < 0.01M)
            {
                throw new ArgumentOutOfRangeException(nameof(Amount), "Der Betrag muss größer als null sein.");
            }

            if(Amount != Math.Round(Amount, 2))
            {
                throw new ArgumentOutOfRangeException(nameof(Amount), "Der Betrag darf nicht mehr als zwei Dezimalstellen haben.");
            }

            var remaining = Amount;
            var coins = new List<CoinValue>();
            var totalCoins = 0;

            foreach (var (label, coinValue) in CoinValues)
            {
                var quantity = (int)Math.Floor((remaining / coinValue));
                remaining %= coinValue;
                coins.Add(new CoinValue(label, coinValue, quantity));
                totalCoins += quantity;
            }

            return new CoinCalculationResult(Amount, coins, totalCoins);
        }
    }
}
