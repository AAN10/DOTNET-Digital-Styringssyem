using BlueTech.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using BlueTech.Server.Models.Entities;
using BlueTech.Server.Models.DTOs;


/// <summary>
/// Kontroller for kommunisering med databasen for material
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class MaterialDbController : ControllerBase
{
    private readonly MaterialService _materialService;

    /// <summary>
    /// Konstruktør for MaterialDbController.
    /// </summary>
    /// <param name="materialService">Instans av MaterialService</param>
    public MaterialDbController(MaterialService materialService)
    {
        _materialService = materialService;
    }

    
    /// <summary>
    /// Henter en liste over alle material i databasen.
    /// </summary>
    /// <returns>En liste over alle material, eller NotFound hvis tabellen er tom</returns>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Material>>> GetMaterials()
    {
        var materials = await _materialService.GetAllMaterials();
        if(materials == null)
        {
            // tabellen kan være tom
            return NotFound();
        }
        return Ok(materials);
    }

    
    /// <summary>
    /// Henter en enkelt material fra databasen basert på id.
    /// </summary>
    /// <param name="id">Id til materialet som skal hentes</param>
    /// <returns>Materialet med gitt id, eller NotFound hvis materialet ikke finnes</returns>
    [HttpGet("{id}")]
    public async Task<ActionResult<Material>> GetMaterial(int id)
    {
        var material = await _materialService.GetMaterial(id);
        if (material == null)
        {
            // tabellen kan være tom
            return NotFound();
        }
        return Ok(material);
    }

    
    /// <summary>
    /// Legger inn et nytt materiale i databasen
    /// </summary>
    /// <param name="material">Materialet som skal legges inn</param>
    /// <returns>Det nye materialet, med uri til hvor materialet kan hentes</returns>
    [HttpPost]
    public async Task<ActionResult<Material>> CreateMaterial(Material material)
    {
        await _materialService.AddOrUpdateMaterial(material);
        return CreatedAtAction("GetMaterial", new { id = material.Id }, material);
    }

    
    /// <summary>
    /// Oppdaterer et eksisterende material i databasen basert på id.
    /// Hvis pris er ny vil den nye prisen også legges inn i riktig tabell
    /// </summary>
    /// <param name="id">Id til materialet som skal oppdateres</param>
    /// <param name="material">Material data som skal oppdateres</param>
    /// <returns>BadRequest hvis id ikke stemmer med materialets id, NotFound hvis materialet ikke finnes, ellers Ok resultat</returns>
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateMaterial(int id, Material material)
    {
        if (id != material.Id)
        {
            return BadRequest();
        }
        
        var existingMaterial = await _materialService.GetMaterial(id);
        if (existingMaterial == null)
        {
            return NotFound();
        }
        
        // hvid materialet finnes oppdaterer vi, er vil vi ikke legge inn hvis det ikke allerede finnes, derfor har vi sjekket det
        await _materialService.AddOrUpdateMaterial(material);
        return Ok();
    }

    
    /// <summary>
    /// Oppdaterer prisen til et materiale i databasen.
    /// Hvis prisen ikke endrer seg, vil ikke oppdateringen kj res.
    /// Hvis materialet ikke finnes, vil <see cref="NotFound"/> returneres.
    /// Hvis oppdateringen ikke kan fullf res, returneres <see cref="BadRequest"/> med melding "No price change.".
    /// </summary>
    /// <param name="dto">Dto med id og ny pris for materialet</param>
    /// <returns>Ok hvis oppdateringen fullf res, ellers feilkode</returns>
    [HttpPut("update-price")] 
    public async Task<IActionResult> UpdateMaterialPrice([FromBody] UpdatePriceDto dto)
    {
        var material = await _materialService.GetMaterial(dto.id);
        if (material == null)
        {
            return NotFound();
        }
        
        var updated = await _materialService.UpdateMaterialPriceIfChanged(material, dto.newPrice);

        if (!updated)
        {
            return BadRequest("No price change.");
        }
        return Ok();
    }
    // ingen delete for nå 
}