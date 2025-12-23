using BlueTech.Server.Services.ExternalApi;
using System.Text.Json;

/// <summary>
/// Klasse for kommunisering med material API og intern database
/// </summary>
/// <author>Kjartan Øyen</author>
public class MaterialSyncHandler
{
    private readonly MaterialService _materialService;
    private readonly MaterialApiClient _materialApiClient;
    private readonly ProductService _productService;
    /// <summary>
    /// Konstruktør for MaterialSyncHandler.
    /// </summary>
    /// <param name="materialService">Instans av MaterialService</param>
    /// <param name="materialApiClient">Instans av MaterialApiClient</param>
    /// <param name="productService">Instans av ProductService</param>
    public MaterialSyncHandler(MaterialService materialService, MaterialApiClient materialApiClient, ProductService productService)
    {
        _materialService = materialService;
        _materialApiClient = materialApiClient;
        _productService = productService;
    }

    /// <summary>
    /// Henter en liste over alle materialer i databasen, og for hvert materiel
    /// sjekker vi om prisen er oppdatert. Hvis prisen er oppdatert, oppdaterer vi
    /// prisen i databasen og legger inn en ny pris i historietabellen.
    /// </summary>
    public async Task SyncMaterialPricesAsync()
    {
        // henter hvilke materialer vi har tilgjengelig i database
        var localProducts = await _productService.GetAllProducts();

        // for hvert materiel i databasen sjekker vi om prisen er oppdatert, hvis det er det sender vi oppdatering til databasen
        foreach (var product in localProducts)
        {
            // henter material fra api ved hjelp av id på produkt
            var apiMaterial = await _materialApiClient.GetMaterialAsync(product.Id);
            // henter samme materiale fra database
            var dbMaterial = await _materialService.GetMaterial(product.MaterialId);
            // sjekker om pris har endret seg, og at variablene ikke er tomme 
            if (apiMaterial != null && dbMaterial != null && apiMaterial.PricePerUnit != dbMaterial.PricePerUnit)
            {
                // oppdaterer pris på produkt samt legger inn ny pris i historietabellen
                await _materialService.UpdateMaterialPriceIfChanged(dbMaterial, apiMaterial.PricePerUnit);
            }
        }
    }

}