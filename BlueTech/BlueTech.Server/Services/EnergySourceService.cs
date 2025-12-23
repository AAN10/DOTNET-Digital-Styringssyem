using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using Microsoft.EntityFrameworkCore;
using BlueTech.Server.Models.DTOs;

/// <summary>
/// Klasse for kommunisering med databasen for energikilder
/// </summary>
/// <author>Kjartan Øyen</author>
public class EnergySourceService 
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for EnergySourceService
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    public EnergySourceService(AppDbContext context)
    {
        _context = context;
    }

    
    /// <summary>
    /// Hent alle energikilder i databasen
    /// </summary>
    /// <returns>En liste med alle energikilder</returns>
    public async Task<List<EnergySource>> GetAllEnergySources()
    {
        return await _context.EnergySources.ToListAsync();
    }

    
    /// <summary>
    /// Henter alle energikilder i databasen og returnerer en liste med navn og id
    /// </summary>
    /// <returns>En liste med navn og id for alle energikilder</returns>
    public async Task<List<EnergySourceNameDto>> GetEnergySourceNames()
    {
        var energySources = await GetAllEnergySources();
        var energySourceNames = new List<EnergySourceNameDto>();

        // må inn i både powerplant og batteri for å hente navn (batteri har ikke ett navn)
        foreach (var energySource in energySources)
        {
            var isPowerPlant = await _context.PowerPlants.FindAsync(energySource.Id);
            if(isPowerPlant != null){
                energySourceNames.Add(new EnergySourceNameDto
                {
                    Id = energySource.Id,
                    Name = isPowerPlant.Name
                });
            }else if(isPowerPlant == null && energySource.Id == 0){
                energySourceNames.Add(new EnergySourceNameDto
                {
                    Id = energySource.Id,
                    Name = "Battery"
                });
            }else
            {
                // hvis vi verken finner powerplant eller batteri, returnerer vi en tom liste
                return new List<EnergySourceNameDto>();
            }
        }
        return energySourceNames;
    }

}