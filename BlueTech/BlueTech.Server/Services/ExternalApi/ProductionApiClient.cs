using BlueTech.Server.Services.ExternalApi;
using BlueTech.Server.Models.BlueDto;
using BlueTech.Server.Models.Entities;
using System.Text.Json;

namespace BlueTech.Server.Services.ExternalApi
{
    /// <summary>
    /// Klasse for kommunisering med produksjons API
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class ProductionApiClient : ExternalApiService
    {
        public ProductionApiClient(HttpClient httpClient, IConfiguration configuration) : base(httpClient, configuration) { }

        /// <summary>
        /// Henter produksjoner basert på fabrikk id
        /// </summary>
        /// <param name="factoryId">unik id for fabrikken</param>
        /// <returns>ny produksjon</returns>
        public async Task<Production> GetProductionByFactoryIdAsync(int factoryId)
        {
            // henter data fra api om produksjoner basert på fabrikk id
            var apiProduction = await GetAsync($"Factory/{factoryId}/production/latest");

            // legger dataen inn i en dto slik at vi kan fange dataen
            var production = JsonSerializer.Deserialize<ProductionDto>(apiProduction);

            // oversetter dataen fra dto, slik at vi kan bruke den i databasen
            return new Production
            {
                Id = production.productionId,
                ProductId = production.productId,
                FactoryId = production.factoryId,
                Quantity = production.producedAmount,
                SoldAmount = production.soldAmount,
                StoredAmount = production.storedAmount,
                ProductionDate = production.producedAt
            };
        }
    }
}