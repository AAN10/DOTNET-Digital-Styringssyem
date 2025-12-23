using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for produkt
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Product
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; } = null!;
        [Required]
        public double UnitProductionCostKwh { get; set; }
        [Required]
        public double RequiredMaterialPerUnitInKg { get; set; }
        [Required]
        public int MaterialId { get; set; }
        [Required]
        public string Unit { get; set; } = null!;
        [Required]
        [Precision(18, 2)]
        public decimal SellPrice { get; set; }

        // Navigation properties
        public Material? Material { get; set; }
    }
}