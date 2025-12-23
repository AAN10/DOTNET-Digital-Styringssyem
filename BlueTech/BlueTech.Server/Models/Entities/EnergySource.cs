using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for energikilde
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class EnergySource
    {
        public int Id { get; set; }
        [Required]
        public EnergySourceType SourceType { get; set; }
        [Required]
        public int SourceId { get; set; } // Id fra Powerplant 
    }
}