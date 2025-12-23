using BlueTech.Server.Data;
using BlueTech.Server.Helpers;
using BlueTech.Server.Models.DTOs;
using BlueTech.Server.Models.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace BlueTech.Server.Services
{
    /// <summary>
    /// Klasse for autentisering
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class AuthService
    {
        private readonly AppDbContext _context;
        private readonly JwtTokenGenerator _jwtTokenGenerator;

        /// <summary>
        /// Konstruktør for AuthService
        /// </summary>
        /// <param name="context">Databasekontekst</param>
        /// <param name="jwtTokenGenerator">Objekt for generering av JWT-tokens</param>
        public AuthService(AppDbContext context, JwtTokenGenerator jwtTokenGenerator)
        {
            _context = context;
            _jwtTokenGenerator = jwtTokenGenerator;
        }

        /// <summary>
        /// Autentiserer en bruker og returnerer en token, bruker-id, brukernavn og rolle-id
        /// </summary>
        /// <param name="req">Objekt med brukernavn og passord</param>
        /// <returns>Autentisering respons med token, bruker-id, brukernavn og rolle-id, eller null hvis autentiseringen feiler</returns>
        public AuthResponse Authenticate(AuthRequest req)
        {
            Console.WriteLine(req.Username + " " + req.Password);
            // sjekker om det er flere bruekre med samme brukernavn, samler de i en liste
            var users = _context.Users.Where(u => u.UserName == req.Username).ToList();
            // går igjennom listen og sjekker passord for å finne riktig bruker
            var user = users.FirstOrDefault(u => PasswordHasher.VerifyPassword(req.Password, u.Password));
            if (user == null)
            {
                return null;
            }

            var token = _jwtTokenGenerator.GenerateToken(user.UserName, user.RoleId);
            return new AuthResponse { Token = token, UserId = user.Id, Username = user.UserName, RoleId = user.RoleId };
        }

    }
}