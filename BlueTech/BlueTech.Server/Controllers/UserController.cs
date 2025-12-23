using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using BlueTech.Server.Models.Entities;
using BlueTech.Server.Data;
using BlueTech.Server.Models.DTOs;
using BlueTech.Server.Helpers;


/// <summary>
/// Kontroller for kommunisering med databasen for brukere
/// </summary>
/// <author>Kjartan Øyen</author>
[Route("api/[controller]")]
[ApiController]
public class UserController : ControllerBase
{
    private readonly AppDbContext _context;

    /// <summary>
    /// Konstruktør for UserController
    /// </summary>
    /// <param name="context">Databasekontekst</param>
    public UserController(AppDbContext context)
    {
        _context = context;
    }

    
    /// <summary>
    /// Henter alle brukere i databasen.
    /// </summary>
    /// <returns>En liste med alle brukere i databasen</returns>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<User>>> GetUsers()
    {
        return await _context.Users.ToListAsync();
    }

    
    /// <summary>
    /// Henter en enkelt bruker fra databasen basert på id.
    /// </summary>
    /// <param name="id">Id'en til brukeren som skal hentes</param>
    /// <returns>Brukeren med gitt id, eller NotFound hvis brukeren ikke finnes</returns>
    [HttpGet("{id}")]
    public async Task<ActionResult<User>> GetUser(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound();
        }

        // Henter rolleinformasjon
        var role = await _context.Roles.FindAsync(user.RoleId);
        user.Role = role;

        return user;
    }

    
    /// <summary>
    /// Oppretter en ny bruker i databasen.
    /// </summary>
    /// <param name="newUser">Informasjon om den nye brukeren</param>
    /// <returns>En IActionResult med status 201 Created dersom opprettingen lykkes, ellers BadRequest eller Conflict</returns>
    /// <remarks>
    /// - Brukerdata er obligatorisk
    /// - Validerer at data stemmer med hva som kreves fra klasse/database
    /// - Sjekker om brukernavnet allerede finnes
    /// - Sjekker om rolle-id eksisterer
    /// - Legg til den nye brukeren i databasen
    /// </remarks>
    [HttpPost]
    public async Task<IActionResult> CreateUser([FromBody] User newUser)
    {
        // Sjekk om brukerdata finnes
        if (newUser == null)
        {
            return BadRequest("User data is required.");
        }

        // Validerer om data stemmer med hva som kreves fra klasse/database
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState); // Returnerer automatisk alle feilmeldinger
        }

        // Sjekk om brukernavnet allerede finnes
        
        var existingUser = await _context.Users
           .FirstOrDefaultAsync(u => u.UserName == newUser.UserName);

        if (existingUser != null)
        {
            return Conflict("Username already exists.");
        }

        // Sjekker om Rolleid eksisterer
        var role = await _context.Roles.FindAsync(newUser.RoleId);

        if (role == null)
        {
            return BadRequest("Invalid role ID.");
        }

        // Legg til den nye brukeren i databasen
        var userWithHashedPassword = new User
        {
            FirstName = newUser.FirstName,
            LastName = newUser.LastName,
            UserName = newUser.UserName,
            Password = PasswordHasher.HashPassword(newUser.Password),
            RoleId = newUser.RoleId,
            CreatedAt = DateTime.UtcNow
        };

        _context.Users.Add(userWithHashedPassword);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(CreateUser), new { id = newUser.Id }, new UserDTO{
            Id = userWithHashedPassword.Id,
            Username = userWithHashedPassword.UserName,
            RoleId = userWithHashedPassword.RoleId
    });
    }

    /// <summary>
    /// Oppdaterer informasjonen til en eksisterende bruker i databasen basert på id.
    /// </summary>
    /// <param name="id">Id'en til brukeren som skal oppdateres</param>
    /// <param name="updatedUser">Objekt med oppdatert brukerdata</param>
    /// <returns>Returnerer <see cref="NoContent"/> hvis oppdateringen er vellykket, <see cref="BadRequest"/> hvis id ikke samsvarer, eller <see cref="NotFound"/> hvis brukeren ikke finnes</returns>
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateUser(int id, [FromBody] User updatedUser)
    {
        //sjeker om id er gyldig
        if (id != updatedUser.Id)
        {
            return BadRequest();
        }

        //sjeker om bruker eksisterer
        var user = await _context.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound();
        }

        //oppdater bruker inforamasjon
        user.FirstName = updatedUser.FirstName;
        user.LastName = updatedUser.LastName;
        user.UserName = updatedUser.UserName;
        user.Password = updatedUser.Password;
        user.RoleId = updatedUser.RoleId;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    
    /// <summary>
    /// Sletter en bruker fra databasen basert på id.
    /// </summary>
    /// <param name="id">Id'en til brukeren som skal slettes</param>
    /// <returns>Returnerer <see cref="NoContent"/> hvis slettingen er vellykket, <see cref="NotFound"/> hvis brukeren ikke finnes</returns>
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteUser(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound();
        }
        _context.Users.Remove(user);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
