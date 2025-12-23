namespace BlueTech.Server.Models.BlueDto
{
    /// <summary>
    /// Dto for sales
    /// </summary>
    public class SalesDto
    {
        public int SaleId { get; set; }
        public int ProductId { get; set; }
        public string ProductName { get; set; } = "";
        public int Quantity { get; set; }
        public decimal PricePerUnit { get; set; }
        public decimal TotalPrice { get; set; }
        public DateTime SaleDate { get; set; }
    }
}
