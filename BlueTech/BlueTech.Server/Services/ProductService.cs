using BlueTech.Server.Data;
using BlueTech.Server.Models.Entities;
using Microsoft.EntityFrameworkCore;

/// <summary>
/// Klasse for kommunisering med databasen for produkter
/// </summary>
/// <author>Kjartan Øyen</author>
public class ProductService
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for ProductService
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    public ProductService(AppDbContext context)
    {
        _context = context;
    }

    
    /// <summary>
    /// Henter alle produkter fra database
    /// </summary>
    /// <returns>En liste over alle produkter i database</returns>
    public async Task<List<Product>> GetAllProducts()
    {
        return await _context.Products.ToListAsync();
    } 
    
    /// <summary>
    /// Henter produkt fra database basert på id.
    /// </summary>
    /// <param name="id">Id'en til produktet som skal hentes</param>
    /// <returns>Produktet som ble hentet, eller null hvis ikke produktet finnes</returns>
    public async Task<Product?> GetProduct(int id)
    {
        return await _context.Products.FindAsync(id);
    }
    
    /// <summary>
    /// Metode for oppdatering av pris for et produkt.
    /// Hvis prisen ikke endrer seg, vil ikke oppdateringen gjennomføres.
    /// Hvis det finnes en aktiv pris, avslutter vi den og lager en ny entry i historietabellen.
    /// </summary>
    /// <param name="product">Produktet som skal oppdateres</param>
    /// <param name="newPrice">Ny pris som skal settes</param>
    /// <returns>True hvis oppdateringen ble utført, false hvis ikke</returns>
    public async Task<bool> UpdateProductPriceIfChanged(Product product, decimal newPrice)
    { 
        var timeNow = DateTime.Now;
        
        // finner den aktive prisen i historietabellen
        var activePrice = await _context.ProductPriceHistory
            .Where(pp => pp.ProductId == product.Id && pp.EffectiveTo == null)
            .FirstOrDefaultAsync();
        
        newPrice = Math.Round(newPrice, 2);
        
        // hvis pris ikke endrer på seg vil vi heller ikke oppdatere den
        if (activePrice?.SellPrice == newPrice)
        {
            return false;
        }
        
        // hvis det finnes en gjeldene pris, avslutter vi den - vi sjekker, siden tabellen kan være tom for dette produktet
        if (activePrice != null)
        {
            activePrice.EffectiveTo = timeNow;
            _context.ProductPriceHistory.Update(activePrice);
        }
        
        // lager ny entry til historietabellen
        var newPriceEntry = new ProductPriceHistory
        {
            ProductId = product.Id,
            SellPrice = newPrice,
            EffectiveFrom = timeNow,
            EffectiveTo = null
        };
        _context.ProductPriceHistory.Add(newPriceEntry);
        if(product.SellPrice != newPrice)
        {
            var activeProduct = await _context.Products.FindAsync(product.Id);
            if (activeProduct != null)
            {
                activeProduct.SellPrice = newPrice;
                _context.Products.Update(activeProduct);
            }
        }
        await _context.SaveChangesAsync();
        return true;
    }
    
    /// <summary>
    /// Metode for å legge til eller oppdatere et produkt.
    /// Hvis produktet ikke finnes, legges det til.
    /// Hvis produktet finnes, oppdateres det.
    /// Historie for salgspris oppdateres basert på endringer i produktet.
    /// </summary>
    /// <param name="product">Produktet som skal legges til eller oppdateres</param>
    public async Task AddOrUpdateProduct(Product product)
    {
        var existingProduct = await _context.Products.FindAsync(product.Id);
        product.SellPrice = Math.Round(product.SellPrice, 2);
        if (existingProduct == null)
        {
            _context.Products.Add(product);
            await UpdateProductPriceIfChanged(product, product.SellPrice);
        }
        else
        {
            existingProduct.Name = product.Name;
            existingProduct.UnitProductionCostKwh = product.UnitProductionCostKwh;
            existingProduct.RequiredMaterialPerUnitInKg = product.RequiredMaterialPerUnitInKg;
            existingProduct.Unit = product.Unit;
            existingProduct.SellPrice = product.SellPrice;
            await UpdateProductPriceIfChanged(existingProduct, product.SellPrice);
        }
        await _context.SaveChangesAsync();
    }



}