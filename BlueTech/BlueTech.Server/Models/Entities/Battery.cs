using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for batteri
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Battery
    {
        public int Id { get; set; }
        [Required]
        public double Capacity { get; set; }
        [Required]
        public double StoredQuantity { get; set; }

    }
}
