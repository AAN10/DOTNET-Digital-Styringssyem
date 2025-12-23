using BlueTech.Server.Services.ExternalApi;

/// <summary>
/// Klasse for synkronisering av produkter
/// </summary>
/// <author>Kjartan Øyen</author>
public class ProductSyncHandler
{
    private readonly ProductService _productService;
    private readonly ProductApiClient _apiClient;

    /// <summary>
    /// Konstruktør for ProductSyncHandler
    /// </summary>
    /// <param name="productService">Instans av ProductService</param>
    /// <param name="apiClient">Instans av ProductApiClient</param>
    public ProductSyncHandler(ProductService productService, ProductApiClient apiClient)
    {
        _productService = productService;
        _apiClient = apiClient;
    }

    /// <summary>
    /// Metode for synkronisering av produkter. Henter alle produkter fra API og
    /// oppdaterer eller legger til dem i databasen.
    /// </summary>
    public async Task SyncAsync()
    {
        var products = await _apiClient.GetProductsAsync();
        foreach (var product in products)
        {
            await _productService.AddOrUpdateProduct(product);
        }
    }
}