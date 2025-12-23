using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text;
using BlueTech.Server.Data;

namespace BlueTech.Server.Controllers
{

    /**
    * Kontroller for generering av rapporter
    */
    [ApiController]
    [Route("api/[controller]")]
    public class ExportController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ExportController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("factory-csv")]
        public async Task<IActionResult> ExportFactoryProductionToCsv([FromQuery] int factoryId)
        {
            var records = await _context.Productions
                .Where(p => p.FactoryId == factoryId)
                .OrderByDescending(p => p.ProductionDate)
                .ToListAsync();

            var csv = new StringBuilder();
            csv.AppendLine("Id,ProductId,FactoryId,Quantity,SoldAmount,StoredAmount,ProductionDate");

            foreach (var p in records)
            {
                csv.AppendLine($"{p.Id},{p.ProductId},{p.FactoryId},{p.Quantity},{p.SoldAmount},{p.StoredAmount},{p.ProductionDate:yyyy-MM-dd HH:mm:ss}");
            }

            var bytes = Encoding.UTF8.GetBytes(csv.ToString());
            return File(bytes, "text/csv", $"produksjon_fabrikk_{factoryId}.csv");
        }
    }
}
