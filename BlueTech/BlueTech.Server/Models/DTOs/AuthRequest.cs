namespace BlueTech.Server.Models.DTOs
{
    /// <summary>
    /// Dto for autentisering/innlogging
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class AuthRequest
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}