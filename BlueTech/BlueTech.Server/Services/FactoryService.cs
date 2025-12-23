using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using BlueTech.Server.Models.DTOs;
using Microsoft.EntityFrameworkCore;



/// <summary>
/// Klasse for kommunisering med databasen for fabrikker
/// </summary>
/// <author>Kjartan Øyen</author>
public class FactoryService
{
    private readonly AppDbContext _context;
    private readonly EnergyProductionService _energyProductionService;

    /// <summary>
    /// Konstruktør for FactoryService
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    /// <param name="energyProductionService">Instans av EnergyProductionService</param>
    public FactoryService(AppDbContext context, EnergyProductionService energyProductionService)
    {
        _context = context;
        _energyProductionService = energyProductionService;
    }

    
    /// <summary>
    /// Henter en liste med alle fabrikker i databasen
    /// </summary>
    /// <returns>En liste med alle fabrikker</returns>
    public async Task<List<Factory>> GetAllFactories()
    {
        return await _context.Factories.ToListAsync();
    }

    /// <summary>
    /// Henter en fabrikk basert på id
    /// </summary>
    /// <param name="id">Unik id for fabrikken</param>
    /// <returns>Fabrikken med iden, eller null hvis ikke funnet</returns>
    public async Task<Factory?> GetFactory(int id)
    {
        return await _context.Factories.FindAsync(id);
    }

    
    /// <summary>
    /// Henter en liste med info om alle fabrikker. Returnerer kun id og navn for å brukes til navigering.
    /// </summary>
    /// <returns>En liste med info om alle fabrikker</returns>
    public async Task<List<SiteNameAndIdDto>> GetFactorySiteInfo()
    {
        var factoriesList = await _context.Factories.ToListAsync();
        // returnerer bare det som er nødvendig for navigering til fabrikker
        return factoriesList.Select(f => new SiteNameAndIdDto
        {
            Id = f.Id,
            Name = f.Name
        }).ToList();
    }

    
    /// <summary>
    /// Oppdaterer IsRunning property for en fabrikk i databasen
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal oppdateres</param>
    /// <param name="newIsRunning">Ny verdien for IsRunning</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    public async Task<bool> UpdateFactoryIsActive(int id, bool newIsRunning)
    {
        var factory = await _context.Factories.FindAsync(id);
        if (factory == null)
        {
            return false;
        }
        factory.IsRunning = newIsRunning;
        _context.Factories.Update(factory);
        await _context.SaveChangesAsync();
        return true;
    }

    /// <summary>
    /// Oppdaterer CurrentProductionCapacity property for en fabrikk i databasen
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal oppdateres</param>
    /// <param name="newCurrentProductionCapacity">Ny verdien for CurrentProductionCapacity</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    public async Task<bool> UpdateFactoryCurrentProductionCapacity(int id, int newCurrentProductionCapacity)
    {
        var factory = await _context.Factories.FindAsync(id);
        if (factory == null)
        {
            return false;
        }
        factory.CurrentProductionCapacity = newCurrentProductionCapacity;
        _context.Factories.Update(factory);
        await _context.SaveChangesAsync();
        return true;
    }
    
    /// <summary>
    /// Oppdaterer EnergySourceId property for en fabrikk i databasen. Returnerer true hvis oppdateringen var vellykket, false hvis den ikke er det.
    /// Bruker hjelpemetodene UpdateFactoryCurrentEnergySourceIfBattery og UpdateFactoryEnergySourceIfPowerplant basert på hva ny kilde er
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal oppdateres</param>
    /// <param name="newEnergySourceId">Ny verdien for EnergySourceId</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    public async Task<bool> UpdateFactoryCurrentEnergySource(int id, int newEnergySourceId)
    {
        // henter fabrikken som skal skifte energikilde
        var factory = await _context.Factories.FindAsync(id);
        if (factory == null)
        {
            return false;
        }
        // hvis riktig kilde allerede er valgt, returnerer vi false
        if (factory.EnergySourceId == newEnergySourceId)
        {
            return false;
        }

        //sjekker om energikilde finnes
        var energySource = await _context.EnergySources.FindAsync(newEnergySourceId);
        if (energySource == null)
        {
            return false;
        }

        var res = new bool();
        // hvis ny kilde er batteri
        if (energySource.Id == 0)
        {
            res = await UpdateFactoryCurrentEnergySourceIfBattery(factory);
        }
        // hvis ny kilde er powerplant
        else 
        {
            res = await UpdateFactoryEnergySourceIfPowerplant(factory, energySource);
        }
        if (!res)
        {
            return false;
        }
        return true;
    }

    
    /// <summary>
    /// Oppdaterer EnergySourceId property for en fabrikk i databasen.
    /// Sjekker om den nye kilden har nok strøm til å skifte til den.
    /// Hvis den tidligere kilden var batteri, legger vi tilbake strøm til den.
    /// Hvis det var en kraftkilde, reverterer vi strøm til den.
    /// Tar vekk strøm fra den nye kilden og oppdaterer kilden i fabrikk.
    /// </summary>
    /// <param name="factory">Fabrikk id for fabrikken som skal skifte energikilde</param>
    /// <param name="newEnergySource">Den nye energikilden</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    private async Task<bool> UpdateFactoryEnergySourceIfPowerplant(Factory factory, EnergySource newEnergySource)
    {
        // sjekker om energi produksjon har nok energi til å skifte til ny kilde
        var newEnergyProduction = await _energyProductionService.GetLatestEnergyProductionByPowerplantIdAsync(newEnergySource.SourceId);
        if( newEnergyProduction == null || newEnergyProduction.StoredAmount < factory.CurrentProductionCapacity)
        {
            return false;   
        }

        // sjekker om gammel kilde er batteri, hvis den er det må vi behandle forskjellig
        var isPowerPlant = await _context.PowerPlants.FindAsync(factory.EnergySourceId);
        if (isPowerPlant == null)
        {
            // hvis batteri må vi legge tilbake energi dit
            var battery = await _context.Batteries.FindAsync(0);
            if(battery == null)
            {
                return false;
            }
            battery.StoredQuantity += factory.CurrentProductionCapacity;
            // endrer energikilde til batteri
            _context.Batteries.Update(battery);
        }else
        {
             var oldEnergyProduction = await _energyProductionService.GetLatestEnergyProductionByPowerplantIdAsync(factory.EnergySourceId);
            if(oldEnergyProduction == null)
            {
                return false;
            }
            // legger tilbake energi
            oldEnergyProduction.StoredAmount += factory.CurrentProductionCapacity;
            oldEnergyProduction.UsedAmount -= factory.CurrentProductionCapacity;
            _context.EnergyProductions.Update(oldEnergyProduction);
        }

        // tar vekk enrgi fra ny kilde
        newEnergyProduction.StoredAmount -= factory.CurrentProductionCapacity;
        newEnergyProduction.UsedAmount += factory.CurrentProductionCapacity;
        _context.EnergyProductions.Update(newEnergyProduction);

        // endrer energikilde
        factory.EnergySourceId = newEnergySource.SourceId;
        _context.Factories.Update(factory);
        await _context.SaveChangesAsync();
        return true;
    }

    /// <summary>
    /// Oppdaterer EnergySourceId property for en fabrikk i databasen.
    /// Sjekker om det er nok energi i batteriet til å skifte til batteri - batteri er alltid 0
    /// Hvis den tidligere kilden var powerplant, reverterer vi strøm til den.
    /// Tar vekk strøm fra batteri og oppdaterer kilden i fabrikk.
    /// </summary>
    /// <param name="factory">Fabrikk id for fabrikken som skal skifte energikilde</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    private async Task<bool> UpdateFactoryCurrentEnergySourceIfBattery(Factory factory)
    {
        // hvis den skal skifte til batteri trenger vi først å returnere brukt energi til powerplant
        var oldEnergyProduction = await _energyProductionService.GetLatestEnergyProductionByPowerplantIdAsync(factory.EnergySourceId);
        if (oldEnergyProduction == null)
        {
            return false;
        }
        // sjekker om det er nok energi i batterien til å skifte til batteri - batteri er alltid 0
        var battery = await _context.Batteries.FindAsync(0);
        if (battery == null || battery.StoredQuantity < factory.CurrentProductionCapacity)
        {
            return false;
        }

        // legger tilbake energi
        oldEnergyProduction.StoredAmount += factory.CurrentProductionCapacity;
        oldEnergyProduction.UsedAmount -= factory.CurrentProductionCapacity;
        _context.EnergyProductions.Update(oldEnergyProduction);

        // tar vekk enrgi fra batteri
        battery.StoredQuantity -= factory.CurrentProductionCapacity;
        _context.Batteries.Update(battery);

        factory.EnergySourceId = 0;
        _context.Factories.Update(factory);
        await _context.SaveChangesAsync();
        return true;
    }
}