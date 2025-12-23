using System.Text.Json;

using BlueTech.Server.Models.Entities;

namespace BlueTech.Server.Services.ExternalApi
{
    /// <summary>
    /// Klasse for kommunisering med produkt API
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class ProductApiClient : ExternalApiService
    {
        public ProductApiClient(HttpClient httpClient, IConfiguration configuration) : base(httpClient, configuration) { }

        /// <summary>
        /// Henter en liste over alle produkter fra produkt API
        /// </summary>
        /// <returns>En liste over alle produkter i produkt API</returns>
        public async Task<List<Product>> GetProductsAsync()
        {
            var productsJson = await GetAsync("Product");
            var products = JsonSerializer.Deserialize<List<Product>>(productsJson);
            return products;
        }
        /// <summary>
        /// Henter en enkelt produkt fra produkt API basert p id
        /// </summary>
        /// <param name="id">Id'en til produktet som skal hentes</param>
        /// <returns>Produktet som ble hentet, eller null hvis ikke produktet finnes</returns>
        public async Task<Product> GetProductAsync(int id)
        {
            var productJson = await GetAsync($"Product/{id}");
            var product = JsonSerializer.Deserialize<Product>(productJson);
            return product;
        }
    }
}