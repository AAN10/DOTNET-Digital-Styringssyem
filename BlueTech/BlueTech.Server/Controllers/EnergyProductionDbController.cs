using Microsoft.AspNetCore.Mvc;


using BlueTech.Server.Models.Entities;

/// <summary>
/// Kontroller for kommunisering med databasen for energiproduksjon
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class EnergyProductionDbController : ControllerBase
{
    private readonly EnergyProductionService _energyProductionService;

    /// <summary>
    /// Konstrukt r for EnergyProductionDbController
    /// </summary>
    /// <param name="energyProductionService">Instans av EnergyProductionService</param>
    public EnergyProductionDbController(EnergyProductionService energyProductionService)
    {
        _energyProductionService = energyProductionService;
    }
    
    
    /// <summary>
    /// Henter en liste med energiproduksjoner som er produsert mellom to tidspunkter
    /// </summary>
    /// <param name="start">Starttidspunktet for perioden</param>
    /// <param name="end">Sluttidspunktet for perioden</param>
    /// <returns>En liste med energiproduksjoner som er produsert mellom start og end</returns>
    [HttpGet("{start}/{end}")]
    public async Task<ActionResult<IEnumerable<EnergyProduction>>> GetEnergyProductionsBetween(DateTime start, DateTime end)
    {
        return await _energyProductionService.GetEnergyProductionsBetween(start, end);
    }
}