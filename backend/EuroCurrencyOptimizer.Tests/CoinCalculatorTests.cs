using EuroCurrencyOptimizer.Services;

namespace EuroCurrencyOptimizer.Tests
{
    public class CoinCalculatorTests
    {
        private readonly CoinCalculator _calculator = new();

        [Fact]
        public void Calculate_FirstTaskExample_ReturnsExpectedCoinsBreakdown()
        {
            var result = _calculator.Calculate(234.23M);

            Assert.Equal(234.23M, result.Amount);
            Assert.Equal(8, result.TotalCoins);
            Assert.Collection(result.Coins,
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(2, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(1, t.Value));
        }

        [Fact]
        public void Calculate_SecondTaskExample_ReturnsExpectedCoinsBreakdown()
        {
            var result = _calculator.Calculate(45.32M);

            Assert.Equal(45.32M, result.Amount);
            Assert.Equal(6, result.TotalCoins);
            Assert.Collection(result.Coins,
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(2, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(0, t.Value),
                t => Assert.Equal(1, t.Value),
                t => Assert.Equal(0, t.Value));
        }

        [Fact]
        public void Calculate_ZeroAmount_ThrowsArgumentOutOfRangeException()
        {
            Assert.Throws<ArgumentOutOfRangeException>(() => _calculator.Calculate(0M));
        }

        [Fact]
        public void Calculate_NegativeAmount_ThrowsArgumentOutOfRangeException()
        {
            Assert.Throws<ArgumentOutOfRangeException>(() => _calculator.Calculate(-100M));
        }

        [Fact]
        public void Calculate_MoreThan2DecimalPlaces_ThrowsArgumentOutOfRangeException()
        {
            Assert.Throws<ArgumentOutOfRangeException>(() => _calculator.Calculate(15.203M));
        }
    }
}
