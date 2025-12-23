using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Microsoft.OpenApi.Any;

/// <summary>
/// Klasse for kommunisering med ekstern API
/// Brukes av alle de andre klassene som kommuniserer med ekstern API
/// </summary>
/// <author>Kjartan Øyen og Abdallah Amidu Ndikumana</author>
public class ExternalApiService
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;
    private readonly string _baseUrl;

        /// <summary>
        /// Konstruktør for ExternalApiService
        /// </summary>
        /// <param name="httpClient">HttpClient for å sende forespørsler til ekstern API</param>
        /// <param name="configuration">Konfigurasjon for å hente ut milj -variabler</param>
    public ExternalApiService(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _baseUrl = Environment.GetEnvironmentVariable("EXTERNAL_API_BASE_URL");
        _apiKey = Environment.GetEnvironmentVariable("EXTERNAL_API_KEY");
    }

    /// <summary>
    /// oppsett for get metode kall
    /// </summary>
    /// <param name="endpoint">Endpointen som skal kalles</param>
    /// <returns>Responsen fra ekstern API</returns>
    public async Task<string> GetAsync(string endpoint)
    {
        var request = new HttpRequestMessage(HttpMethod.Get, $"{_baseUrl}/{endpoint}");
        request.Headers.Add("ApiKey", _apiKey);
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        var response = await _httpClient.SendAsync(request);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync();
    }

    
        /// <summary>
        /// Oppsett for post metode kall
        /// </summary>
        /// <param name="endpoint">Endpointen som skal kalles</param>
        /// <param name="data">Data som skal sendes i body</param>
        /// <returns>Responsen fra ekstern API</returns>
    public async Task<string> PostAsync(string endpoint, object data)
    {
        var request = new HttpRequestMessage(HttpMethod.Post, $"{_baseUrl}/{endpoint}");
        request.Headers.Add("ApiKey", _apiKey);
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        var content = new StringContent(System.Text.Json.JsonSerializer.Serialize(data), System.Text.Encoding.UTF8, "application/json");
        request.Content = content;

        var response = await _httpClient.SendAsync(request);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync();
    }

    
        /// <summary>
        /// Oppsett for patch metode kall
        /// </summary>
        /// <param name="endpoint">Endpointen som skal kalles</param>
        /// <param name="data">Data som skal sendes i body</param>
        /// <returns>Responsen fra ekstern API</returns>
    public async Task<string> PatchAsync(string endpoint, object data)
    {
        var request = new HttpRequestMessage(HttpMethod.Patch, $"{_baseUrl}/{endpoint}");
        request.Headers.Add("ApiKey", _apiKey);
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        var content = new StringContent(System.Text.Json.JsonSerializer.Serialize(data), System.Text.Encoding.UTF8, "application/json");
        request.Content = content;

        var response = await _httpClient.SendAsync(request);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync();
    }
}
