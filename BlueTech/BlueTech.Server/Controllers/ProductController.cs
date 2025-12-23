using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;


/**
 * Kontroller for å hente produktdata fra API
 */
[Route("api/[controller]")]
[ApiController]
public class ProductController : ControllerBase
{
    private readonly ExternalApiService _externalApiService;

    public ProductController(ExternalApiService externalApiService)
    {
        _externalApiService = externalApiService;
    }

    [HttpGet]
    public async Task<IActionResult> GetProducts()
    {
        var productsJson = await _externalApiService.GetAsync("Product");
        return Content(productsJson, "application/json");
    }
}
