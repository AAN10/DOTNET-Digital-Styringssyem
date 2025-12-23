

namespace BlueTech.Server.Models.DTOs
{
    /// <summary>
    /// Dto for navigasjons sidenavn
    /// Brukes for å bygge sidenav i frontend
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class SiteNameAndIdDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
    }
}