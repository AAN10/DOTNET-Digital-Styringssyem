// ideen er å bruke denne hvor enn vi kan oppdatere pris uansett hvilken klasse prisen endres i
namespace BlueTech.Server.Models.DTOs
{
    /// <summary>
    /// Dto for oppdatering av pris
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class UpdatePriceDto
    {
        public int id { get; set; }
        public decimal newPrice { get; set; }
    }
}