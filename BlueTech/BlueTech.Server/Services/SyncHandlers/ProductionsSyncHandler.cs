using BlueTech.Server.Models.Entities;
using BlueTech.Server.Services.ExternalApi;

/// <summary>
/// Klasse for kommunisering med produksjons API og intern database
/// </summary>
/// <author>Kjartan Øyen</author>
public class ProductionsSyncHandler
{
    private readonly ProductionService _ProductionService;
    private readonly ProductionApiClient _ProductionApiClient;
    private readonly FactoryService _FactoryService;

    /// <summary>
    /// Konstruktør for ProductionsSyncHandler.
    /// </summary>
    /// <param name="productionService">Instans av ProductionService</param>
    /// <param name="productionApiClient">Instans av ProductionApiClient</param>
    /// <param name="factoryService">Instans av FactoryService</param>
    public ProductionsSyncHandler(ProductionService productionService, ProductionApiClient productionApiClient, FactoryService factoryService)
    {
        _ProductionService = productionService;
        _ProductionApiClient = productionApiClient;
        _FactoryService = factoryService;
    }

    /// <summary>
    /// Henter alle produksjoner fra API og legger dem inn i databasen.
    /// </summary>
    public async Task SyncProductionsAsync()
    {
        var factories = await _FactoryService.GetAllFactories();
        foreach (var factory in factories)
        {
            var apiProduction = await _ProductionApiClient.GetProductionByFactoryIdAsync(factory.Id);

            await _ProductionService.AddProduction(apiProduction);
        }
    }
}