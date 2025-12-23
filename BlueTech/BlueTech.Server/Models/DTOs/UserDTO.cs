
namespace BlueTech.Server.Models.DTOs
{
    /// <summary>
    /// Dto for bruker klassen
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class UserDTO
    {
        public int Id { get; set; }
        public string Username { get; set; }
        public int RoleId { get; set; }
    }
}