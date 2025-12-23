using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using Microsoft.EntityFrameworkCore;
using BlueTech.Server.Models.DTOs;

/// <summary>
/// Klasse for kommunisering med databasen for kraftverk
/// </summary>
/// <author>Kjartan Øyen</author>
public class PowerPlantService
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for PowerPlantService
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    public PowerPlantService(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Henter en liste med alle kraftverk i databasen
    /// </summary>
    /// <returns>En liste med alle kraftverk</returns>
    public async Task<List<PowerPlant>> GetAllPowerPlants()
    {
        return await _context.PowerPlants.ToListAsync();
    }

    /// <summary>
    /// Henter et kraftverk basert på id
    /// </summary>
    /// <param name="id">Iden til kraftverket</param>
    /// <returns>Kraftverket med iden eller null hvis ikke funnet</returns>
    public async Task<PowerPlant?> GetPowerPlant(int id)
    {
        return await _context.PowerPlants.FindAsync(id);
    }

    /// <summary>
    /// Henter info om alle kraftverk. Returnerer kun id og navn for å brukes til navigering.
    /// </summary>
    /// <returns>En liste med info om alle kraftverk</returns>
    public async Task<List<SiteNameAndIdDto>> GetPowerplantSiteInfo()
    {
        var powerplantsList = await _context.PowerPlants.ToListAsync();
        // returnerer bare det som er nødvendig for navigering til kraftverk
        return powerplantsList.Select(f => new SiteNameAndIdDto
        {
            Id = f.Id,
            Name = f.Name
        }).ToList();
    }
}