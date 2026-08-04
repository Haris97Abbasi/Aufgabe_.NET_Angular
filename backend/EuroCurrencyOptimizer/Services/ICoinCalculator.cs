using EuroCurrencyOptimizer.Models;

namespace EuroCurrencyOptimizer.Services
{
    public interface ICoinCalculator
    {
        CoinCalculationResult Calculate(decimal Amount);
    }
}
