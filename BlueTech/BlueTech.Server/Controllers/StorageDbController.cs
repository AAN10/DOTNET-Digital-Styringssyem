using BlueTech.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using BlueTech.Server.Models.Entities;


/**
 * Kontroller for lager
 */
[Route("api/[controller]")]
[ApiController]

public class StorageDbController : ControllerBase
{
    private readonly AppDbContext _context; // Dependency injection

    public StorageDbController(AppDbContext context)    
    {
        _context = context;
    }   

    // GET: api/StorageDb
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Storage>>> GetStorages()
    {
        return await _context.Storages.ToListAsync();
    } 

    // GET: api/StorageDb/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<Storage>> GetStorage(int id)
    {
        var storage = await _context.Storages.FindAsync(id);
        if (storage == null)
        {
            return NotFound();
        }
        return storage;
    }

    // POST: api/StorageDb
    [HttpPost]
    public async Task<ActionResult<Storage>> PostStorage(Storage storage)
    {
        _context.Storages.Add(storage);
        await _context.SaveChangesAsync();
        return CreatedAtAction("GetStorage", new { id = storage.Id }, storage);
    }

}