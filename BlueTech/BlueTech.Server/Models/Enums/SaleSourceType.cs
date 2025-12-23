
namespace BlueTech.Server.Models.Enums
{
    /// <summary>
    /// Enum for salg og hvilken kilde salget kommer fra
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public enum SaleSourceType
    {
        ProductFromFactory = 1,
        ProductFromStorage = 2,
        EnergyFromPowerPlant = 3,
        EnergyFromBattery = 4
    }
}