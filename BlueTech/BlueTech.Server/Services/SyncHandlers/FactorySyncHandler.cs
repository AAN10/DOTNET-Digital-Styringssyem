using BlueTech.Server.Services.ExternalApi;

/// <summary>
/// Klasse for kommunisering med fabrikk API og intern database
/// </summary>
public class FactorySyncHandler
{
    private readonly FactoryApiClient _factoryApiClient;
    private readonly FactoryService _factoryService;

    /// <summary>
    /// Konstruktør for FactorySyncHandler
    /// </summary>
    /// <param name="factoryApiClient">Instans av FactoryApiClient</param>
    /// <param name="factoryService">Instans av FactoryService</param>
    public FactorySyncHandler(FactoryApiClient factoryApiClient, FactoryService factoryService)
    {
        _factoryApiClient = factoryApiClient;
        _factoryService = factoryService;
    }

    
    /// <summary>
    /// Stopper fabrikk basert på id, oppdateres først i api deretter i database
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal stoppes</param>
    /// <returns>True hvis fabrikken ble stoppet, false hvis stopp ikke var vellykket</returns>
    
    public async Task StopFactory(int id)
    {
        var apiRes = await _factoryApiClient.UpdateFactoryIsRunningToStop(id);

        if (apiRes)
        {
            await _factoryService.UpdateFactoryIsActive(id, false);
        }
        else
        {
            Console.WriteLine("Error stopping factory");
        }
    }

    
    /// <summary>
    /// Starter fabrikk basert på id, oppdateres først i api deretter i database
    /// </summary>
    /// <param name="id">Unik id for fabrikken som skal startes</param>
    /// <returns>True hvis fabrikken ble startet, false hvis start ikke var vellykket</returns>
    public async Task StartFactory(int id)
    {
        var apiRes = await _factoryApiClient.UpdateFactoryIsRunningToStart(id);
        if (apiRes)
        {
            await _factoryService.UpdateFactoryIsActive(id, true);
        }
        else
        {
            Console.WriteLine("Error starting factory");
        }
    }

    /// <summary>
    /// Oppdaterer produksjonskapasitet for fabrikk basert på id, oppdateres først i api deretter i database
    /// </summary>
    /// <param name="factoryId">Unik id for fabrikken som skal oppdateres</param>
    /// <param name="production">Ny produksjonskapasitet</param>
    /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
    public async Task UpdateProductionByFactoryId(int factoryId, int production)
    {
        var apiRes = await _factoryApiClient.UpdateProductionByFactoryId(factoryId, production);
        if (apiRes)
        {
            await _factoryService.UpdateFactoryCurrentProductionCapacity(factoryId, production);
        }
        else
        {
            Console.WriteLine("Error updating production by factory id");
        }
    }
}   