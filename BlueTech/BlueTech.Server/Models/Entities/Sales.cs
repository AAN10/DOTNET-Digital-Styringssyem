using BlueTech.Server.Models.Enums;
using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for salg
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Sales
    {
        public int Id { get; set; }

        [Required]
        public int ProductionId { get; set; } // Link til Production
        public Production Production { get; set; } = null!;

        [Required]
        public double Quantity { get; set; }

        [Required]
        [Precision(18, 2)]
        public decimal PricePerUnit { get; set; }

        [Required]
        public DateTime SoldAt { get; set; }

        [Required]
        public SaleSourceType SourceTypeId { get; set; }

        [Required]
        public int SaleSourceId { get; set; }
    }
}
