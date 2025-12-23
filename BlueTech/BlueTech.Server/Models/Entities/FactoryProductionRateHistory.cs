using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for produksjonsratehistorikk
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class FactoryProductionRateHistory
    {
        public int Id { get; set; }
        [Required]
        public int FactoryId { get; set; }
        [Required]
        public int ProductionRate { get; set; }
        [Required]
        public DateTime EffectiveFrom { get; set; }
        [Required]
        public DateTime? EffectiveTo { get; set; } // null = active

        // Navigation properties
        public Factory? Factory { get; set; }
    }
}