using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace BlueTech.Server.Helpers
{
    /// <summary>
    /// Klasse for generering av JWT token
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class JwtTokenGenerator
    {
        private readonly string _secretKey;

        /// <summary>
        /// Konstrukt r for JwtTokenGenerator
        /// </summary>
        /// <param name="configuration">Konfigurasjon for å hente ut JWT secret key</param>
        /// <exception cref="ArgumentNullException">SecretKey is missing</exception>
        public JwtTokenGenerator(IConfiguration configuration)
        {
            _secretKey = configuration["JwtSettings:SecretKey"] ?? throw new ArgumentNullException("SecretKey is missing");
        }
        /// <summary>
        /// Genererer en JWT token med brukerinformasjon
        /// </summary>
        /// <param name="username">Brukernavn</param>
        /// <param name="roleId">Rolle-id</param>
        /// <returns>JWT token</returns>
        public string GenerateToken(string username, int roleId)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes(_secretKey);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                // legger brukerinformasjon i token
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.Name, username),
                    new Claim("roleId", roleId.ToString())
                }),
                Expires = DateTime.UtcNow.AddDays(1),
                Issuer = "BlueTech",    
                Audience = "BlueTech",  
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            // genererer token
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}