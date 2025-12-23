using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for energitransaksjon
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class EnergyTransaction
    {
        public int Id { get; set; }
        [Required]
        public int EnergyProductionId { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public double Quantity { get; set; }
        [Required]
        public DateTime TransactionDate { get; set; }

        // navigation properties
        public EnergyProduction? EnergyProduction { get; set; }
    }
}