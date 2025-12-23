using System.Text.Json;
using System.Text.Json.Serialization;
using BlueTech.Server.Services.ExternalApi;
using BlueTech.Server.Models.Entities;
using BlueTech.Server.Models.BlueDto;


using Microsoft.Identity.Client;

namespace BlueTech.Server.Services.ExternalApi
{
    /// <summary>
    /// Klasse for kommunisering med material API
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class MaterialApiClient : ExternalApiService
    {
        public MaterialApiClient(HttpClient httpClient, IConfiguration configuration) : base(httpClient, configuration) { }

        /// <summary>
        /// Henter en liste over alle material fra material API.
        /// </summary>
        /// <returns>En liste over alle material</returns>
        public async Task<List<Material>> GetMaterialsAsync()
        {
            var materialsJson = await GetAsync("Product/3/material");
            Console.WriteLine(materialsJson);
            var materials = JsonSerializer.Deserialize<List<Material>>(materialsJson);
            return materials;
        }

        /// <summary>
        /// Henter en enkelt material fra material API.
        /// </summary>
        /// <param name="id">Id til materialet</param>
        /// <returns>Materialet med gitt id, eller null hvis det ikke finnes</returns>
        public async Task<Material> GetMaterialAsync(int id)
        {
            Console.WriteLine("GetMaterialAsync, id - " + id);
            var apiMaterial = await GetAsync($"Product/{id}/material/");
            Console.WriteLine(apiMaterial);
            var dto = JsonSerializer.Deserialize<MaterialDto>(apiMaterial);
            Console.WriteLine(dto);
            return new Material
            {
                Id = dto.materialId,
                Name = dto.name,
                PricePerUnit = dto.pricePerUnit,
                Unit = dto.unit
            };
        }
    }
}