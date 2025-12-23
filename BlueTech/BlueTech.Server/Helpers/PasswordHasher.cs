using BCrypt.Net;

namespace BlueTech.Server.Helpers
{
    /// <summary>
    /// Klasse for passordhashing
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public static class PasswordHasher
    {
        // bestemmer egen verdi for workfactor, 14 gir god sikkerhet men fortsatt ikke for lang behandligstid
        private const int WorkFactor = 14; 

        /// <summary>
        /// Hasher passordet i innparameteret, bruker BCrypt algoritmet med egen workfactor
        /// </summary>
        /// <param name="password">Ren tekst passord.</param>
        /// <returns>Hashet passord</returns>
        public static string HashPassword(string password)
        {
            return BCrypt.Net.BCrypt.HashPassword(password, workFactor: WorkFactor);
        }

        /// <summary>
        /// Verifiserer at et gitt passord matcher en gitt hash.
        /// </summary>
        /// <param name="password">Ren tekst passord.</param>
        /// <param name="hashedPassword">Hashet passord.</param>
        /// <returns>True hvis passordet matcher, false ellers.</returns>
        public static bool VerifyPassword(string password, string hashedPassword)
        {
            return BCrypt.Net.BCrypt.Verify(password, hashedPassword);
        }
    }
}