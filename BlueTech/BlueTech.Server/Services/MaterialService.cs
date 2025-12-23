using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using BlueTech.Server.Services;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

/// <summary>
/// Klasse for å kommunisere med databasen for material
/// </summary>
/// <author>Kjartan Øyen</author>
public class MaterialService
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for MaterialService
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    public MaterialService(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Henter en liste over alle materiel i databasen
    /// </summary>
    /// <returns>En liste over alle materiel</returns>
    public async Task<List<Material>> GetAllMaterials()
    {
        var connStr = _context.Database.GetDbConnection().ConnectionString;
        Console.WriteLine($"Bruker connection string: {connStr}");
        Console.WriteLine("GetAllMaterials metode");
        var mat = await _context.Materials.ToListAsync();
        Console.WriteLine(JsonSerializer.Serialize(mat));
        return mat;
    }

    /// <summary>
    /// Henter en enkelt material fra databasen basert på id
    /// </summary>
    /// <param name="id">Id til materialet</param>
    /// <returns>Materialet med gitt id, eller null hvis det ikke finnes</returns>
    public async Task<Material?> GetMaterial(int id)
    {
        var material = await _context.Materials.FindAsync(id);
        Console.WriteLine("test: " + JsonSerializer.Serialize(material));
        return await _context.Materials.FindAsync(id);
    }

    /// <summary>
    /// Oppdaterer pris for et material hvis prisen har blitt endret.
    /// Hvis prisen ikke endrer seg, vil oppdateringen heller ikke kjøre.
    /// Hvis denne prisen er den siste i databasen, vil ikke den nye oppdateringen bli lagt inn, siden det ikke er en endring.
    /// </summary>
    /// <param name="material">det nye materialet som skal oppdateres</param>
    /// <param name="newPrice">Den nye prisen til materialet</param>
    /// <returns>True hvis oppdateringen ble utført, false hvis ikke</returns>
    public async Task<bool> UpdateMaterialPriceIfChanged(Material material, decimal newPrice){
        var timeNow = DateTime.Now;
        Console.WriteLine("time: " + timeNow);

        // finner den aktive prisen i historietabellen
        var activePrice = await _context.MaterialPriceHistory
            .Where(pp => pp.MaterialId == material.Id && pp.EffectiveTo == null)
            .FirstOrDefaultAsync();
        
        newPrice = Math.Round(newPrice, 2);
        Console.WriteLine("active: " + JsonSerializer.Serialize(activePrice));

        // hvis pris ikke endrer på seg vil vi heller ikke oppdatere den
        if (activePrice?.PricePerUnit == newPrice)
        {
            return false;
        }

        // hvis det finnes en gjeldene pris, avslutter vi den - vi sjekker, siden tabellen kan være tom for dette materialet
        if (activePrice != null)
        {
            activePrice.EffectiveTo = timeNow;
            _context.MaterialPriceHistory.Update(activePrice);
        }

        // lager ny entry til historietabellen
        var newPriceEntry = new MaterialPriceHistory
        {
            MaterialId = material.Id,
            PricePerUnit = newPrice,
            EffectiveFrom = timeNow,
            EffectiveTo = null
        };
        _context.MaterialPriceHistory.Add(newPriceEntry);
        if(material.PricePerUnit != newPrice)
        {
            var activeMaterial = await _context.Materials.FindAsync(material.Id);
            if(activeMaterial != null)
            {
                activeMaterial.PricePerUnit = newPrice;
                _context.Materials.Update(activeMaterial);
            }   
        }
        await _context.SaveChangesAsync();
        return true;
    }

/// <summary>
/// Legger inn et nytt materiale eller oppdaterer et eksisterende i databasen.
/// Hvis materialen ikke finnes, legges det inn sammen med en oppdatering til materialprishistorie.
/// hvis materialen finnes, oppdateres navn og enhet, og materialprishistorie oppdateres hvis nødvendig.
/// </summary>
/// <param name="material">Materialet som skal legges inn eller oppdateres</param>
    public async Task AddOrUpdateMaterial(Material material)
    {
        var existingMaterial = await _context.Materials.FindAsync(material.Id);
        material.PricePerUnit = Math.Round(material.PricePerUnit, 2);
        if (existingMaterial == null)
        {
            _context.Materials.Add(material);
            await UpdateMaterialPriceIfChanged(material, material.PricePerUnit);
        }
        else
        {
            existingMaterial.Name = material.Name;
            existingMaterial.Unit = material.Unit;
            await UpdateMaterialPriceIfChanged(existingMaterial, material.PricePerUnit);
        }
        await _context.SaveChangesAsync();
    }

}