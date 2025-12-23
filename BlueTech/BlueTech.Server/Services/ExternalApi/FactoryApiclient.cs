using System;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text.Json;

namespace BlueTech.Server.Services.ExternalApi
{
    /// <summary>
    /// Klasse for kommunisering med fabrikk API
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class FactoryApiClient : ExternalApiService
    {
        public FactoryApiClient(HttpClient httpClient, IConfiguration configuration) : base(httpClient, configuration) { }

        /// <summary>
        /// Stopper fabrikk basert på unik id
        /// </summary>
        /// <param name="id">Unik id for fabrikken</param>
        /// <returns>True hvis fabrikk ble stoppet, false hvis den ikke ble stoppet</returns>
        public async Task<bool> UpdateFactoryIsRunningToStop(int id)
        {
            var factoryStop = new
            {
                factoryId = id
            };
            try
            {
                var res = await PatchAsync("Factory/stop", factoryStop);
                Console.WriteLine(res);
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error stopping factory: {ex.Message}");
                return false;
            }
        }

        /// <summary>
        /// Starter fabrikk basert på unik id
        /// </summary>
        /// <param name="id">Unik id for fabrikken</param>
        /// <returns>True hvis fabrikk ble startet, false hvis den ikke ble startet</returns>
        public async Task<bool> UpdateFactoryIsRunningToStart(int id)
        {
            var factoryStart = new
            {
                factoryId = id,
            };
            try
            {
                var res = await PatchAsync("Factory/start", factoryStart);
                Console.WriteLine(res);
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                return false;
            }
        }

        /// <summary>
        /// Oppdaterer produksjonskapasitet for fabrikk basert på unik id
        /// </summary>
        /// <param name="id">Unik id for fabrikken</param>
        /// <param name="production">Ny produksjonskapasitet</param>
        /// <returns>True hvis oppdateringen var vellykket, false hvis den ikke er det</returns>
        public async Task<bool> UpdateProductionByFactoryId(int id, int production)
        {
            var productionUpdate = new
            {
                factoryId = id,
                productionCapacity = production
            };
            try
            {
                var res = await PatchAsync("Factory/productioncapacity", productionUpdate);
                Console.WriteLine(res);
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                return false;
            }
        }
    }
}