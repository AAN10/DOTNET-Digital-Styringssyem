using BlueTech.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using BlueTech.Server.Models.Entities;


/// <summary>
/// Kontroller for kommunisering med databasen for produkter
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class ProductDbController : ControllerBase
{
    private readonly ProductService _productService; 

    /// <summary>
    /// Konstruktør for ProductDbController.
    /// </summary>
    /// <param name="productService">Instans av ProductService</param>
    public ProductDbController(ProductService productService)
    {
        _productService = productService;
    }

    
    /// <summary>
    /// Henter en liste over alle produkter fra databasen.
    /// </summary>
    /// <returns>En liste over alle produkter i databasen</returns>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
    {
        var products = await _productService.GetAllProducts();
        if (products == null)
        {
            return NotFound();
        }
        return Ok(products);
    }

    
    /// <summary>
    /// Henter et enkelt produkt fra databasen basert på id.
    /// </summary>
    /// <param name="id">Id'en til produktet som skal hentes</param>
    /// <returns>Produktet med gitt id, eller NotFound hvis produktet ikke finnes</returns>
    [HttpGet("{id}")]
    public async Task<ActionResult<Product>> GetProduct(int id)
    {
        var product = await _productService.GetProduct(id);
        if (product == null)
        {
            return NotFound();
        }
        return Ok(product);
    }

    
    /// <summary>
    /// Legger til et nytt produkt eller oppdaterer et eksisterende produkt i databasen.
    /// Hvis produktet allerede finnes, oppdateres det. Hvis ikke, legges det til.
    /// </summary>
    /// <param name="product">Produktet som skal legges til eller oppdateres</param>
    /// <returns>Returnerer det opprettede eller oppdaterte produktet sammen med HTTP status Created</returns>
    [HttpPost]
    public async Task<ActionResult<Product>> PostProduct(Product product)
    {
        await _productService.AddOrUpdateProduct(product);
        return CreatedAtAction("GetProduct", new { id = product.Id }, product);
    }   


    /// <summary>
    /// Oppdaterer et produkt i databasen. Hvis produktet ikke finnes, returneres NotFound.
    /// Hvis produktet finnes, oppdateres det.
    /// </summary>
    /// <param name="id">Id'en til produktet som skal oppdateres</param>
    /// <param name="updatedProduct">Produktet som skal oppdateres</param>
    /// <returns>Returnerer HTTP status Ok</returns>
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProduct(int id, Product updatedProduct)
    {
        if (id != updatedProduct.Id)
        {
            return BadRequest();
        }

        var product = await _productService.GetProduct(id);
        // vi sjekker om produktet finnes, siden vi ikke vil lage ett nytt produkt
        if (product == null)
        {
            return NotFound();
        }

        // hvis produkt finnes oppdaderer vi det
        await _productService.AddOrUpdateProduct(updatedProduct);
        return Ok();
    }


    /// <summary>
    /// Oppdaterer prisen til et produkt i databasen.
    /// Hvis prisen ikke endrer seg, vil ikke oppdateringen kjøres.
    /// Hvis produktet ikke finnes, vil <see cref="NotFound"/> returneres.
    /// Hvis oppdateringen ikke kan fullføres, returneres <see cref="BadRequest"/> med melding "No price change.".
    /// </summary>
    /// <param name="id">Id til produktet som skal oppdateres</param>
    /// <param name="newPrice">Ny pris for produktet</param>
    /// <returns>Ok hvis oppdateringen fullf res, ellers feilkode</returns>
    [HttpPut("update-price/{id}")] 
    public async Task<IActionResult> UpdateProductPrice(int id, decimal newPrice)
    {
        var product = await _productService.GetProduct(id);
        if (product == null)
        {
            return NotFound();
        }

        var updated = await _productService.UpdateProductPriceIfChanged(product, newPrice);

        if (!updated)
        {
            return BadRequest("No price change.");
        }
        return Ok();
    }
}
