using EuroCurrencyOptimizer.Models;

namespace EuroCurrencyOptimizer.Services
{
    public interface ICoinCalculator
    {
        CoinCalculationResult Calulate(decimal Amount);
    }
}
