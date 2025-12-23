

using Microsoft.EntityFrameworkCore.Diagnostics;
namespace BlueTech.Server.Models.BlueDto
{
    /// <summary>
    /// Dto for material
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class MaterialDto
    {
        public int materialId { get; set; }
        public int productId { get; set; }
        public string name { get; set; }
        public decimal pricePerUnit { get; set; }
        public string unit { get; set; }
    }
}