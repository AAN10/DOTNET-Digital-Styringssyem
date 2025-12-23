using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for produksjonsratehistorikk
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class FactoryStorageTransfer
    {
        public int Id { get; set; }
        [Required]
        public int ProductionId { get; set; }
        [Required]
        public int FromFactoryId { get; set; }
        [Required]
        public int ToStorageId { get; set; }
        [Required]
        public int Quantity { get; set; }
        [Required]
        public DateTime TransferredAt { get; set; }

        // Navigation properties
        public Production? Production { get; set; }
        public Factory? FromFactory { get; set; }
        public Storage? ToStorage { get; set; }
    }
}