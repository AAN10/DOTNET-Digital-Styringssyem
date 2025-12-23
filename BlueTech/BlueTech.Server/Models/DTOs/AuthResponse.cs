namespace BlueTech.Server.Models.DTOs
{
    /// <summary>
    /// Dto for autentisering/innlogging 
    /// Dette er responsen vi sender til frontend etter vellykket innlogging
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class AuthResponse
    {
        public string Token { get; set; } = string.Empty;
        public int UserId { get; set; }
        public string Username { get; set; } = string.Empty;
        public int RoleId { get; set; }
    }
}