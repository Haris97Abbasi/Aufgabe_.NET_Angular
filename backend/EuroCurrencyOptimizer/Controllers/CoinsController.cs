using Microsoft.AspNetCore.Mvc;
using EuroCurrencyOptimizer.Services;
using EuroCurrencyOptimizer.Models;

namespace EuroCurrencyOptimizer.Controllers
{
    [ApiController]
    [Route("api/coin-calculations")]
    public class TilesController : ControllerBase
    {
        private readonly ICoinCalculator _coinCalculator;

        public TilesController(ICoinCalculator coinCalculator)
        {
            _coinCalculator = coinCalculator;
        }

        [HttpPost]
        public ActionResult<CoinCalculationResult> Calculate([FromBody] CalculateCoinsRequest request)
        {
            try
            {
                var result = _coinCalculator.Calculate(request.Amount);
                return Ok(result);
            }
            catch (ArgumentOutOfRangeException ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
