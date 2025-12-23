using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using Microsoft.EntityFrameworkCore;


/// <summary>
/// Klasse for kommunisering med databasen for produksjon
/// </summary>
/// <author>Kjartan Øyen</author>
public class ProductionService
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for PowerPlantService
    /// </summary>
    /// <param name="context">databasekontekst</param>
    public ProductionService(AppDbContext context)
    {
        _context = context;
    }


    /// <summary>
    /// Henter en produksjon fra databasen basert p å id.
    /// Returnerer null hvis produksjonen ikke finnes.
    /// </summary>
    /// <param name="id">Id'en til produksjonen som skal hentes</param>
    /// <returns>Produksjonen som ble hentet, eller null hvis ikke produksjonen finnes</returns>
    public async Task<Production?> GetProduction(int id)
    {
        return await _context.Productions.FindAsync(id);
    }

    
    /// <summary>
    /// Legger inn en produksjon i databasen
    /// Sjekker om produksjonen allerede finnes i databasen basert p å id.
    /// Hvis den finnes, returneres uten å gjøre noe.
    /// Hvis den ikke finnes, legges den inn i databasen.
    /// </summary>
    /// <param name="production">Produksjonen som skal legges inn</param>
    public async Task AddProduction(Production production)
    {
        Console.WriteLine("Trying to add production with id " + production.Id);
        //sjekker om med id om produksjon allerede er i database
        var existingProduction = await _context.Productions.FindAsync(production.Id);
        if (existingProduction != null)
        {
            Console.WriteLine("Production with id " + production.Id + " already exists.");
            return; // returnerer hvis den finnes
        }
        _context.Productions.Add(production);
        await _context.SaveChangesAsync();
        Console.WriteLine("Production with id " + production.Id + " added.");
    }

    /// <summary>
    /// Get productions for a given time range.
    /// </summary>
    /// <param name="from">The start date and time of the time range, in the format "yyyy-MM-dd HH:mm:ss".</param>
    /// <param name="to">The end date and time of the time range, in the format "yyyy-MM-dd HH:mm:ss".</param>
    /// <returns>A list of productions that occurred within the given time range.</returns>
    public async Task<List<Production>> GetProductionsByTimeAsync(string from, string to)
    {
        var productions = await _context.Productions.Where(p => p.ProductionDate >= DateTime.Parse(from) && p.ProductionDate <= DateTime.Parse(to)).ToListAsync();
        return productions;
    }

    /// <summary>
    /// Get the latest energy production for a given factory id.
    /// </summary>
    /// <param name="id">The id of the factory.</param>
    /// <returns>The latest energy production for the given factory id, or null if no production exists.</returns>
    public async Task<Production?> GetLatestEnergyProductionByFactoryIdAsync(int id)
    {
        return await _context.Productions.Where(p => p.FactoryId == id).OrderByDescending(p => p.ProductionDate).FirstOrDefaultAsync();
    }

    
    /// <summary>
    /// Get the latest production for a given factory id.
    /// </summary>
    /// <param name="id">The id of the factory.</param>
    /// <returns>The latest production for the given factory id, or null if no production exists.</returns>
    public async Task<Production?> GetLatestProductionByFactoryIdAsync(int id)
    {
        return await _context.Productions.Where(p => p.FactoryId == id).OrderByDescending(p => p.ProductionDate).FirstOrDefaultAsync();
    }

}