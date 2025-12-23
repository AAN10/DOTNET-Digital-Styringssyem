

namespace BlueTech.Server.Models.BlueDto
{
    /// <summary>
    /// Dto for energy production
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class EnergyProductionDto
    {
        public int powerPlantId { get; set; }
        public int productionId { get; set; }
        public int productId { get; set; }
        public double producedAmount { get; set; }
        public double soldAmount { get; set; }
        public double storedAmount { get; set; }
        public DateTime producedAt { get; set; }
    }
}