using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for rolle
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Role
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
    }
}   