using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for lager
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Storage
    {
        public int Id { get; set; }
        [Required]
        public int ProductId { get; set; }
        [Required]
        public int FactoryId { get; set; }
        [Required]
        public int Quantity { get; set; }
        [Required]
        public int StorageCapacity { get; set; }

        // Navigation properties
        public Product? Product { get; set; }
    }
}