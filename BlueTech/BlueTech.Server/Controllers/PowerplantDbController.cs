using BlueTech.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BlueTech.Server.Models.DTOs;
using BlueTech.Server.Models.BlueDto;
using BlueTech.Server.Models.Entities;

/// <summary>
/// Kontroller for kommunisering med databasen/api for kraftverk
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class PowerplantDbController : ControllerBase
{
    private readonly PowerPlantService _powerplantService;

    /// <summary>
    /// Konstruktør for PowerplantDbController
    /// </summary>
    /// <param name="powerplantService">Instans av PowerPlantService</param>
    public PowerplantDbController(PowerPlantService powerplantService)
    {
        _powerplantService = powerplantService;
    }

    
    /// <summary>
    /// Henter en liste med info om alle kraftverk. Returnerer kun id og navn for å brukes til navigering.
    /// </summary>
    /// <returns>En liste med info om alle kraftverk</returns>
    [HttpGet("side-info")]
    public async Task<ActionResult<IEnumerable<SiteNameAndIdDto>>> GetSideInfo()
    {
        return await _powerplantService.GetPowerplantSiteInfo();
    }

    
    /// <summary>
    /// Henter en liste med alle kraftverk i databasen.
    /// </summary>
    /// <returns>En liste med alle kraftverk</returns>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PowerPlant>>> GetPowerplants()
    {
        return await _powerplantService.GetAllPowerPlants();
    }
    
    
    /// <summary>
    /// Henter en enkelt kraftverk fra databasen, basert på id.
    /// </summary>
    /// <param name="id">Id til kraftverket som skal hentes</param>
    /// <returns>Kraftverket med gitt id, eller NotFound hvis kraftverket ikke finnes</returns>
    [HttpGet("{id}")] 
    public async Task<ActionResult<PowerPlant>> GetPowerplant(int id)
    {
        var powerplant = await _powerplantService.GetPowerPlant(id);
        if (powerplant == null)
        {
            return NotFound();
        }
        return powerplant;
    }
}

