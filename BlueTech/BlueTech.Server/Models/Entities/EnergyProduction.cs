using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for energiproduksjon
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class EnergyProduction
    {
        public int Id { get; set; }
        [Required]
        public int PowerPlantId { get; set; }
        [Required]
        public double ProducedAmount { get; set; }
        [Required]
        public double SoldAmount { get; set; }
        [Required]
        public double StoredAmount { get; set; }
        [Required]
        public double UsedAmount { get; set; }
        [Required]
        public DateTime ProducedAt { get; set; }

        // navigation properties
        public PowerPlant? PowerPlant { get; set; }
    }
}
