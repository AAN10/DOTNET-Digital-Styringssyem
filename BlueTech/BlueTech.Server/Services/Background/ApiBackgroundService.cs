

/// <summary>
/// Klasse som kjører kommunikasjon mellom api og databasen i bakgrunn hver halvtime
/// </summary>
/// <author>Kjartan Øyen</author>
public class ApiBackgroundService : BackgroundService
{
    private readonly ILogger<ApiBackgroundService> _logger;
    private readonly IServiceProvider _serviceProvider;

    /// <summary>
    /// Konstruktør for ApiBackgroundService
    /// </summary>
    /// <param name="logger">Logger for logging</param>
    /// <param name="serviceProvider">Serviceprovider for å hente ut instanser av services</param>
    public ApiBackgroundService(ILogger<ApiBackgroundService> logger, IServiceProvider serviceProvider)
    {
        _logger = logger;
        _serviceProvider = serviceProvider;
    }

        /// <summary>
        /// Kjører bakgrunns synking mot api for å hente ut oppdaterte data
        /// </summary>
        /// <param name="stoppingToken">Cancellation token for å stoppe bakgrunnssynking</param>
        /// <returns>Task for å returnere resultat</returns>
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Background service started.");

        while (!stoppingToken.IsCancellationRequested)
        {
            _logger.LogInformation("Starting background task to sync against API.");
            try
            {
                // lager ny scope for å få tilgang til for eksempel MaterialSyncHandler
                using (var scope = _serviceProvider.CreateScope())
                {
                    // får tilgang til MaterialSyncHandler og kjører prisoppdatering
                    var materialSyncHandler = scope.ServiceProvider.GetRequiredService<MaterialSyncHandler>();
                    await materialSyncHandler.SyncMaterialPricesAsync();
                    _logger.LogInformation("Material prices synced.");
                    
                    // EnergiProduksjonsSyncHandler
                    var energyProductionsSyncHandler = scope.ServiceProvider.GetRequiredService<EnergyProductionsSyncHandler>();
                    await energyProductionsSyncHandler.SyncEnergyProductionsAsync();
                    _logger.LogInformation("EnergyProductions synced.");

                    // ProductionsSyncHandler
                    var productionsSyncHandler = scope.ServiceProvider.GetRequiredService<ProductionsSyncHandler>();
                    await productionsSyncHandler.SyncProductionsAsync();
                    _logger.LogInformation("Productions synced.");
                    // legg til fler her

                    
                    _logger.LogInformation("All data successfully synced.");
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "An error occurred in the background service.");
            }
            // api oppdateres hver halvtime
            _logger.LogInformation("Next sync in 30 minutes. - " + (DateTime.Now + TimeSpan.FromMinutes(30)).ToString()); // funker ikke helt, hent tid fra api og legg til istedenfor
            await Task.Delay(TimeSpan.FromMinutes(30), stoppingToken); 
        }
        // hvis bakgrunns synking avsluttes
        _logger.LogInformation("Background service stopped.");
    }
}
