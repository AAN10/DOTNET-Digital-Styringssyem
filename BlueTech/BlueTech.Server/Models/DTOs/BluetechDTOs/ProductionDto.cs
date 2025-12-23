
namespace BlueTech.Server.Models.BlueDto
{
    /// <summary>
    /// Dto for Production fra bluetech
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class ProductionDto
    {
        public int factoryId { get; set; }
        public int productionId { get; set; }
        public int productId { get; set; }
        public int producedAmount { get; set; }
        public int soldAmount { get; set; }
        public int storedAmount { get; set; }
        public DateTime producedAt { get; set; }
    }
}
