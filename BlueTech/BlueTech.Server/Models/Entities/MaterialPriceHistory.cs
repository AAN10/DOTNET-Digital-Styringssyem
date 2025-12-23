using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for materialprishistorikk
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class MaterialPriceHistory
    {
        public int Id { get; set; } // primær nøkkel
        [Required]
        public int MaterialId { get; set; } // fremmed nøkkel
        [Required]
        [Precision(18, 2)]
        public decimal PricePerUnit { get; set; }
        [Required]
        public DateTime EffectiveFrom { get; set; } // tid pris gjelder fra
        public DateTime? EffectiveTo { get; set; } // tid pris gjelder til

        // navigasjonspropertier
        public Material? Material { get; set; }
    }
}