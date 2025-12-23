using BlueTech.Server.Services.ExternalApi;

/// <summary>
/// Klasse for kommunisering med ekstern API og intern database
/// </summary>
public class EnergyProductionsSyncHandler
{
    private readonly EnergyProductionService _energyProductionService;
    private readonly EnergyProductionsApiClient _energyProductionApiClient;
    private readonly PowerPlantService _powerPlantService;

    
    /// <summary>
    /// Konstruktør for EnergyProductionsSyncHandler.
    /// </summary>
    /// <param name="energyProductionService">Instans av EnergyProductionService</param>
    /// <param name="energyProductionApiClient">Instans av EnergyProductionsApiClient</param>
    /// <param name="powerPlantService">Instans av PowerPlantService</param>
    public EnergyProductionsSyncHandler(EnergyProductionService energyProductionService, EnergyProductionsApiClient energyProductionApiClient, PowerPlantService powerPlantService)
    {
        _energyProductionService = energyProductionService;
        _energyProductionApiClient = energyProductionApiClient;
        _powerPlantService = powerPlantService;
    }

    /// <summary>
    /// Henter alle energiproduksjoner fra APIet og legger dem inn i databasen.
    /// </summary>
    public async Task SyncEnergyProductionsAsync()
    {
        var powerplantIds = await _powerPlantService.GetPowerplantSiteInfo();
        foreach (var powerplant in powerplantIds)
        {
            var apiEnergyProduction = await _energyProductionApiClient.GetEnergyProductionByPowerplantIdAsync(powerplant.Id);

            await _energyProductionService.AddEnergyProduction(apiEnergyProduction);
        }
    }
}