using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;


namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for material
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Material
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        [Precision(18, 2)]
        public decimal PricePerUnit { get; set; }
        [Required]
        public string Unit { get; set; }
    }
}