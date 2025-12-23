using System.ComponentModel.DataAnnotations;


namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for bruker
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class User
    {
        public int Id { get; set; } //primary key

        [Required]
        public string FirstName { get; set; }

        [Required]
        public string LastName { get; set; }

        [Required]
        public string UserName { get; set; }

        [Required]
        public string Password { get; set; } // hashet

        [Required]
        public int RoleId { get; set; } // fremmednøkkel
        public Role? Role { get; set; } // navigasjonsproperty
        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.Now; // bruker Now istedenfor UtcNow, siden serveren skal bare være i en tidssone, hvis dette ikke er tilfellet må dette endres på
    }
}

