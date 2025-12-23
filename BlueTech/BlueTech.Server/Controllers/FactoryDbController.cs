using BlueTech.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BlueTech.Server.Models.DTOs;

using BlueTech.Server.Models.Entities;


/// <summary>
/// Kontroller for kommunisering med databasen/api for fabrikker
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class FactoryDbController : ControllerBase
{
    
    private readonly FactoryService _factoryService;
    private readonly FactorySyncHandler _factorySyncHandler;

    /// <summary>
    /// Konstruktør for FactoryDbController.
    /// </summary>
    /// <param name="factoryService">Instans av FactoryService</param>
    /// <param name="factorySyncHandler">Instans av FactorySyncHandler</param>
    public FactoryDbController(FactoryService factoryService, FactorySyncHandler factorySyncHandler)
    {
        _factoryService = factoryService;
        _factorySyncHandler = factorySyncHandler;
    }

    
    /// <summary>
    /// Henter en liste med info om alle fabrikker. Returnerer kun id og navn for å brukes til navigering.
    /// </summary>
    /// <returns>En liste med info om alle fabrikker</returns>
    [HttpGet("side-info")]
    public async Task<ActionResult<IEnumerable<SiteNameAndIdDto>>> GetSideInfo()
    {
        return await _factoryService.GetFactorySiteInfo();
    }

    
    /// <summary>
    /// Henter en liste med alle fabrikker i databasen.
    /// </summary>
    /// <returns>En liste med alle fabrikker</returns>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Factory>>> GetFactories()
    {
        return await _factoryService.GetAllFactories();
    }
    
    /// <summary>
    /// Henter en fabrikk basert på id
    /// </summary>
    /// <param name="id">Unik id for fabrikken</param>
    /// <returns>Fabrikken med iden, eller null hvis ikke funnet</returns>
    [HttpGet("{id}")] 
    public async Task<ActionResult<Factory>> GetFactory(int id)
    {
        var factory = await _factoryService.GetFactory(id);
        if (factory == null)
        {
            return NotFound();
        }
        return factory;
    }

    
    /// <summary>
    /// Henter en liste med alle fabrikker i databasen med id og navn.
    /// </summary>
    /// <returns>En liste med alle fabrikker i databasen med id og navn</returns>
    [HttpGet("list")]
    public async Task<ActionResult<IEnumerable<object>>> GetFactoryList()
    {
        var factories = await _factoryService.GetAllFactories();

        var result = factories.Select(f => new {
            id = f.Id,
            name = f.Name
        });

        return Ok(result);
    }

    
    /// <summary>
    /// Oppdaterer produksjonskapasitet for fabrikk basert på id. Oppdaterer først i api deretter i database.
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal oppdateres</param>
    /// <param name="production">Ny produksjonskapasitet</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    [HttpPatch("update-factory-production/{id}/{production}")] 
    public async Task<IActionResult> UpdateFactoryProduction(int id, int production)
    {
        await _factorySyncHandler.UpdateProductionByFactoryId(id, production);
        return Ok("Production updated.");
    }

    
    /// <summary>
    /// Starter fabrikk basert på id, oppdateres først i api deretter i database
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal startes</param>
    /// <returns>True hvis fabrikken ble startet, false hvis start ikke var vellykket</returns>
    [HttpPatch("start-factory/{id}")] 
    public async Task<IActionResult> StartFactory(int id)
    {
        await _factorySyncHandler.StartFactory(id);
        return Ok("Factory started.");
    }

    
    /// <summary>
    /// Stopper fabrikk basert på id, oppdateres først i api deretter i database
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal stoppes</param>
    /// <returns>True hvis fabrikken ble stoppet, false hvis stopp ikke var vellykket</returns>
    [HttpPatch("stop-factory/{id}")] 
    public async Task<IActionResult> StopFactory(int id)
    {
        await _factorySyncHandler.StopFactory(id);
        return Ok("Factory stopped.");
    }

    /*
    // POST: api/FactoryDb
    [HttpPost]
    public async Task<ActionResult<Factory>> PostFactory(Factory factory)
    {
        _context.Factories.Add(factory);
        await _context.SaveChangesAsync();
        return CreatedAtAction("GetFactory", new { id = factory.Id }, factory);
    }

    // PUT: api/FactoryDb/{id}
    [HttpPut("{id}")] 
    public async Task<IActionResult> PutFactory(int id, Factory factory)
    {
        if (id != factory.Id)
        {
            return BadRequest();
        }
        _context.Entry(factory).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    // PUT: api/FactoryDb/productionRate/{id}

    */
}

