using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for fabrikk
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class Factory
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public int ProductId { get; set; }
        [Required]
        public bool IsRunning { get; set; }
        [Required]
        public double CurrentProductionCapacity { get; set; }
        [Required]
        public double MaxProductionCapacity { get; set; }
        [Required]
        public int EnergySourceId { get; set; }
        public int? FactoryStorageCapacity { get; set; }  // trenger kanskje ikke denne? 

        // navigation properties
        public Product? Product { get; set; }
        public EnergySource? EnergySource { get; set; }
    }
}