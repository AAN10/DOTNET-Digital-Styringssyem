using BlueTech.Server.Services.ExternalApi;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using BlueTech.Server.Data;
using Microsoft.EntityFrameworkCore;


/**
 * Kontroller for testing, denne vil bare være tilgjengelig under utvikling av produktet
 */
[Route("api/[controller]")]
[ApiController]
public class TestApiController : ControllerBase
{

    private readonly MaterialApiClient _materialApiClient;
    private readonly MaterialSyncHandler _materialSyncHandler;
    private readonly MaterialService _materialService;
    private readonly EnergyProductionsApiClient _energyProductionApiClient;
    private readonly EnergyProductionsSyncHandler _energyProductionsSyncHandler;
    private readonly ProductionApiClient _productionApiClient;
    private readonly ProductionsSyncHandler _productionsSyncHandler;
    private readonly FactoryApiClient _factoryApiClient;
    private readonly FactorySyncHandler _factorySyncHandler;

    private readonly ProductionService _productionService;

    private readonly AppDbContext _context;

    public TestApiController(MaterialApiClient mApiClient, MaterialSyncHandler mSyncHandler, MaterialService mService,
                            EnergyProductionsApiClient eApiClient, EnergyProductionsSyncHandler eSyncHandler,
                            ProductionApiClient pApiClient, ProductionsSyncHandler pSyncHandler,
                            FactoryApiClient fApiClient, FactorySyncHandler fSyncHandler, ProductionService productionService, AppDbContext context)
    {
        _materialApiClient = mApiClient;
        _materialSyncHandler = mSyncHandler;
        _materialService = mService;
        _energyProductionApiClient = eApiClient;
        _energyProductionsSyncHandler = eSyncHandler;
        _productionApiClient = pApiClient;
        _productionsSyncHandler = pSyncHandler;
        _factoryApiClient = fApiClient;
        _factorySyncHandler = fSyncHandler;
        _productionService = productionService;
        _context = context;
    }

    /*     ----- Materials -----     */

    // GET: api/TestApi/materials-from-api
    [HttpGet("materials-from-api")]
    public async Task<IActionResult> GetMaterialFromApi()
    {
        return Ok(await _materialApiClient.GetMaterialsAsync());
    }

    // GET: api/TestApi/material-from-api/{id}
    [HttpGet("material-from-api/{id}")] 
    public async Task<IActionResult> GetMaterialFromApi(int id)
    {
        return Ok(await _materialApiClient.GetMaterialAsync(id));
    }

    // GET api/TestApi/sync-materials
    [HttpGet("sync-materials")]
    public async Task<IActionResult> SyncMaterials()
    {
        await _materialSyncHandler.SyncMaterialPricesAsync();
        return Ok("Materials synced."); 
    }

    // POST api/TestApi/run-material-sync
    [HttpPost("run-material-sync")]
    public async Task<IActionResult> RunMaterialSync()
    {
        Console.WriteLine("run-material-sync");
        await _materialSyncHandler.SyncMaterialPricesAsync();
        return Ok("Material sync fullført.");
    }
    
    // GET: api/TestApi/materials-from-db
    [HttpGet("materials-from-db")]
    public async Task<IActionResult> GetMaterialsFromDb()
    {
        return Ok(await _materialService.GetAllMaterials());
    }

    /*     ----- EnergyProductions -----     */

    // GET: api/TestApi/energyProduction-from-api
    [HttpGet("energyProduction-from-api/")] 
    public async Task<IActionResult> GetEnergyProductionFromApi()
    {
        return Ok(await _energyProductionApiClient.GetEnergyProductionByPowerplantIdAsync(4));
    }

    // POST api/TestApi/run-energyProduction-sync
    [HttpPost("run-energyProduction-sync")]
    public async Task<IActionResult> RunEnergyProductionSync()
    {
        Console.WriteLine("run-energyProduction-sync");
        await _energyProductionsSyncHandler.SyncEnergyProductionsAsync();
        return Ok("EnergyProduction sync fullført.");
    }

    /*     ----- Productions -----     */

    // GET: api/TestApi/production-from-api
    [HttpGet("production-from-api/")] 
    public async Task<IActionResult> GetProductionFromApi()
    {
        return Ok(await _productionApiClient.GetProductionByFactoryIdAsync(4));
    }

    // GET: api/TestApi/productions-Latest-by-factory-id/{id}
    [HttpGet("productions-Latest-by-factory-id/{id}")]
    public async Task<IActionResult> GetProductionsLatestByFactoryId(int id)
    {
        var production = await _productionService.GetLatestProductionByFactoryIdAsync(id);
        if (production == null)
        {
            return NotFound();
        }
        return Ok(production);
    }

    // GET: api/TestApi/productions-today/{id}
    [HttpGet("productions-today/{id}")]
    public async Task<IActionResult> GetProductionsToday(int id)
    {
        var today = DateTime.UtcNow.Date;
        var productions = await _context.Productions
            .Where(p => p.FactoryId == id && p.ProductionDate >= today)
            .OrderBy(p => p.ProductionDate)
            .Select(p => new {
                p.ProductionDate,
                p.Quantity
            })
            .ToListAsync();

        return Ok(productions);
    }

    // POST: api/TestApi/run-production-sync
    [HttpPost("run-production-sync")]
    public async Task<IActionResult> RunProductionSync()
    {
        Console.WriteLine("run-production-sync");
        await _productionsSyncHandler.SyncProductionsAsync();
        return Ok("Production sync fullført.");
    }

    /*     ----- Factory -----     */

    // PATCH api/TestApi/stop-factory/{id}
    [HttpPatch("stop-factory/{id}")] 
    public async Task<IActionResult> StopFactory(int id)
    {
        await _factoryApiClient.UpdateFactoryIsRunningToStop(id);
        return Ok("Factory stopped.");
    }

    // PATCH api/TestApi/start-factory/{id}
    [HttpPatch("start-factory/{id}")] 
    public async Task<IActionResult> StartFactory(int id)
    {
        await _factoryApiClient.UpdateFactoryIsRunningToStart(id);
        return Ok("Factory started.");
    }
    // POST api/TestApi/stop-sync-factory/{id}
    [HttpPatch("stop-sync-factory/{id}")]
    public async Task<IActionResult> RunFactorySync(int id)
    {
        Console.WriteLine("stop-factory-sync");
        await _factorySyncHandler.StopFactory(id);
        return Ok("Factory sync fullført.");
    }
    // PATCH: api/TestApi/start-sync-factory/{id}
    [HttpPatch("start-sync-factory/{id}")] 
    public async Task<IActionResult> RunFactorySync2(int id)
    {
        Console.WriteLine("start-factory-sync");
        await _factorySyncHandler.StartFactory(id);
        return Ok("Factory sync fullført.");
    }
    // PATCH api/TestApi/update-factory-production-apionly/{id}/{production}
    [HttpPatch("update-factory-production-apionly/{id}/{production}")] 
    public async Task<IActionResult> UpdateFactoryProductionApiOnly(int id, int production)
    {
        await _factoryApiClient.UpdateProductionByFactoryId(id, production);
        return Ok("Production updated.");
    }

    //PATCH api/TestApi/update-factory-production/{id}/{production}
    [HttpPatch("update-factory-production/{id}/{production}")] 
    public async Task<IActionResult> UpdateFactoryProduction(int id, int production)
    {
        await _factorySyncHandler.UpdateProductionByFactoryId(id, production);
        return Ok("Production updated.");
    }
}