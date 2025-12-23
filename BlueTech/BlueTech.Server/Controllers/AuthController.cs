using BlueTech.Server.Services;
using Microsoft.AspNetCore.Mvc;
using BlueTech.Server.Models.DTOs;

/// <summary>
/// Kontroller for autentisering
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/auth")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;

    public AuthController(AuthService authService)
    {
        _authService = authService;
    }

    
    /// <summary>
    /// Autentiserer en bruker og returnerer en token, bruker-id, brukernavn og rolle-id
    /// </summary>
    /// <param name="req">Objekt med brukernavn og passord</param>
    /// <returns>Autentisering respons med token, bruker-id, brukernavn og rolle-id, eller null hvis autentiseringen feiler</returns>
    [HttpPost("login")]
    public IActionResult Login([FromBody] AuthRequest req)
    {
        var response = _authService.Authenticate(req);
        if (response == null)
        {
            return Unauthorized("Invalid username or password.");
        }
        return Ok(response);
    }

}
