using System.ComponentModel.DataAnnotations;

namespace BlueTech.Server.Models.Entities
{
    /// <summary>
    /// Klasse for powerplant
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class PowerPlant
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public bool IsRunning { get; set; }
        [Required]
        public string PowerPlantConfiguration { get; set; }
        [Required]
        public int? CurrentProductionCapacity { get; set; }
        [Required]
        public int? MaxProductionCapacity { get; set; }
    }       
}
