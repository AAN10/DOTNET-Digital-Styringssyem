using BlueTech.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using BlueTech.Server.Models.Entities;


/// <summary>
/// Kontroller for kommunisering med databasen for produksjon
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class ProductionDbController : ControllerBase
{
    private readonly ProductionService _productionService;

    public ProductionDbController(ProductionService productionService)
    {
        _productionService = productionService;
    }

    
    /// <summary>
    /// Henter en liste over alle produksjoner i en bestemt tidsperiode
    /// </summary>
    /// <param name="start">Starttidspunktet for perioden</param>
    /// <param name="end">Sluttidspunktet for perioden</param>
    /// <returns>En liste over alle produksjoner i den gitt tidsperioden</returns>
    [HttpGet("{start}/{end}")]
    public async Task<ActionResult<IEnumerable<Production>>> GetProductions(string start, string end)
    {
        return await _productionService.GetProductionsByTimeAsync(start, end);
    }

}