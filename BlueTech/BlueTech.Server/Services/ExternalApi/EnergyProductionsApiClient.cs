using BlueTech.Server.Models.Entities;
using BlueTech.Server.Models.BlueDto;
using System.Text.Json;

namespace BlueTech.Server.Services.ExternalApi
{
    /// <summary>
    /// Klasse for kommunisering med energi produksjons API
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class EnergyProductionsApiClient : ExternalApiService
    {
        public EnergyProductionsApiClient(HttpClient httpClient, IConfiguration configuration) : base(httpClient, configuration) { }

        /// <summary>
        /// Henter energi produksjoner basert på kraftverk id
        /// </summary>
        /// <param name="powerplantId">unik id for kraftverket</param>
        /// <returns>ny energi produksjon</returns>
        public async Task<EnergyProduction> GetEnergyProductionByPowerplantIdAsync(int powerplantId)
        {
            // henter data fra api om produksjoner basert på kraftverk id
            var apiEnergyProd = await GetAsync($"PowerPlant/{powerplantId}/production/latest");

            // legger dataen inn i en dto slik at vi kan fange dataen - dto er lik som inndata
            var energyProductions = JsonSerializer.Deserialize<EnergyProductionDto>(apiEnergyProd);

            // oversetter dataen fra dto, slik at vi kan bruke den i databasen
            return new EnergyProduction
            {
                Id = energyProductions.productionId,
                PowerPlantId = energyProductions.powerPlantId,
                ProducedAmount = energyProductions.producedAmount,
                SoldAmount = energyProductions.soldAmount,
                StoredAmount = energyProductions.storedAmount,
                UsedAmount = 0,
                ProducedAt = energyProductions.producedAt
            };
        }
    }
} 