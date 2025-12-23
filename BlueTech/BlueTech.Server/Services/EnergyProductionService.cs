using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using Microsoft.EntityFrameworkCore;


/// <summary>
/// Klasse for kommunisering med databasen for energiproduksjon
/// </summary>
/// <author>Kjartan Øyen</author>
public class EnergyProductionService
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for EnergyProductionService
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    public EnergyProductionService(AppDbContext context)
    {
        _context = context;
    }

    
    /// <summary>
    /// Henter en energiproduksjon fra databasen basert p å id.
    /// Returnerer null hvis energiproduksjonen ikke finnes.
    /// </summary>
    /// <param name="id">Id'en til energiproduksjonen som skal hentes</param>
    /// <returns>Energiproduksjonen som ble hentet, eller null hvis energiproduksjonen ikke finnes</returns>
    public async Task<EnergyProduction?> GetEnergyProduction(int id)
    {
        return await _context.EnergyProductions.FindAsync(id);
    }

     
    /// <summary>
    /// Henter en liste med energiproduksjoner som er produsert mellom to tidspunkter.
    /// </summary>
    /// <param name="start">Starttidspunktet for perioden</param>
    /// <param name="end">Sluttidspunktet for perioden</param>
    /// <returns>En liste med energiproduksjoner som er produsert mellom start og end</returns>
    public async Task<List<EnergyProduction>> GetEnergyProductionsBetween(DateTime start, DateTime end)
    {
        return await _context.EnergyProductions.Where(ep => ep.ProducedAt >= start && ep.ProducedAt <= end).ToListAsync();
    }

    
    /// <summary>
    /// Legger inn en energiproduksjon i databasen.
    /// Sjekker om energiproduksjonen allerede finnes i databasen basert på id.
    /// Hvis den finnes, returneres uten å gjøre noe.
    /// Hvis den ikke finnes, legges den inn i databasen.
    /// </summary>
    /// <param name="energyProduction">Energiproduksjonen som skal legges inn</param>
    public async Task AddEnergyProduction(EnergyProduction energyProduction)
    {
        // sjekker om med id om produksjon allerede er i database
        Console.WriteLine("Trying to add energy production with id " + energyProduction.Id);
        var existingEnergyProduction = await _context.EnergyProductions.FindAsync(energyProduction.Id);
        if (existingEnergyProduction != null)
        {
            Console.WriteLine("Energy production with id " + energyProduction.Id + " already exists.");
            return; // returnerer hvis den finnes
        }
        // legger inn energi produksjon
        _context.EnergyProductions.Add(energyProduction);
        await _context.SaveChangesAsync();
        Console.WriteLine("Energy production with id " + energyProduction.Id + " added.");
    }

    
    /// <summary>
    /// Henter den siste energiproduksjonen som er produsert av et kraftverk.
    /// </summary>
    /// <param name="powerplantId">Id'en til kraftverket som produserte energien</param>
    /// <returns>Den siste energiproduksjonen som er produsert av kraftverket, eller null hvis ingen finnes</returns>
    public async Task<EnergyProduction?> GetLatestEnergyProductionByPowerplantIdAsync(int powerplantId)
    {
        var energyProduction = await _context.EnergyProductions
            .Where(ep => ep.PowerPlantId == powerplantId)
            .OrderByDescending(ep => ep.ProducedAt)
            .FirstOrDefaultAsync();
        return energyProduction;
    }

}