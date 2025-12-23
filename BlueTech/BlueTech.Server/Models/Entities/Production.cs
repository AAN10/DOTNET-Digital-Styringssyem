using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for produksjon
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Production
    {
        public int Id { get; set; }
        [Required]
        public int ProductId { get; set; }
        [Required]
        public int FactoryId { get; set; }
        [Required]
        public int Quantity { get; set; }
        [Required]
        public int SoldAmount { get; set; }
        [Required]
        public int StoredAmount { get; set; }
        [Required]
        public DateTime ProductionDate { get; set; }

        // Navigation properties
        public Product? Product { get; set; }
        public Factory? Factory { get; set; }
    }
}