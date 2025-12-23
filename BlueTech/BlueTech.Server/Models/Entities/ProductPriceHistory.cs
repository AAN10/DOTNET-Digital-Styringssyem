using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for produktprishistorikk
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class ProductPriceHistory
    {
        public int Id { get; set; }
        [Required]
        public int ProductId { get; set; }      // fremmed nøkkel
        [Required]
        [Precision(18, 2)]
        public decimal SellPrice { get; set; }
        [Required]
        public DateTime EffectiveFrom { get; set; }
        public DateTime? EffectiveTo { get; set; }  // nullable siden siste pris ikke har sluttet enda

        // Navigation properties
        public Product? Product { get; set; }
    }
}