using Microsoft.EntityFrameworkCore;
using BlueTech.Server.Models.Entities;

namespace BlueTech.Server.Data{
    
    /// <summary>
    /// Klasse for databasen
    /// Setter opp realasjoner og rekkefølge det skal lages (hvis første gang kaller på databasen)
    /// </summary>
    /// <author>Kjartan Øyen</author>
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Role> Roles { get; set; }
        public DbSet<User> Users { get; set; }

        public DbSet<Material> Materials { get; set; }
        public DbSet<MaterialPriceHistory> MaterialPriceHistory { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<ProductPriceHistory> ProductPriceHistory { get; set; }
        public DbSet<Battery> Batteries { get; set; }
        public DbSet<PowerPlant> PowerPlants { get; set; }
        public DbSet<EnergyProduction> EnergyProductions { get; set; }
        public DbSet<EnergyTransaction> EnergyTransactions { get; set; }
        public DbSet<EnergySource> EnergySources { get; set; }
        public DbSet<Factory> Factories { get; set; }
        public DbSet<FactoryProductionRateHistory> FactoryProductionRateHistory { get; set; }
        public DbSet<Storage> Storages { get; set; }
        public DbSet<Production> Productions { get; set; }
        public DbSet<FactoryStorageTransfer> FactoryStorageTransfers { get; set; }
        public DbSet<Sales> Sales { get; set; }


        /// <summary>
        /// Metode som konfigurerer relasjoner mellom tabellene i databasen
        /// </summary>
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // tar bort AUTO_INCREMENT i de tabellene vi ikke vil ha det i
            modelBuilder.Entity<Product>()
                .Property(p => p.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<Material>()
                .Property(m => m.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<Factory>()
                .Property(f => f.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<Storage>()
                .Property(s => s.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<Production>()
                .Property(p => p.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<EnergyProduction>()
                .Property(ep => ep.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<Battery>()
                .Property(b => b.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<PowerPlant>()
                .Property(pp => pp.Id)
                .ValueGeneratedNever();

            modelBuilder.Entity<EnergySource>()
                .Property(es => es.Id)
                .ValueGeneratedNever();


            // setter relasjoner og ondelete til restrict
            //  Production → Product
            modelBuilder.Entity<Production>()
                .HasOne(p => p.Product)
                .WithMany()
                .HasForeignKey(p => p.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            //  Production → Factory
            modelBuilder.Entity<Production>()
                .HasOne(p => p.Factory)
                .WithMany()
                .HasForeignKey(p => p.FactoryId)
                .OnDelete(DeleteBehavior.Restrict);

            //  Factory → Product
            modelBuilder.Entity<Factory>()
                .HasOne(f => f.Product)
                .WithMany()
                .HasForeignKey(f => f.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            //  Storage → Product
            modelBuilder.Entity<Storage>()
                .HasOne(s => s.Product)
                .WithMany()
                .HasForeignKey(s => s.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            // FactoryStorageTransfer → Factory
            modelBuilder.Entity<FactoryStorageTransfer>()
                .HasOne(fst => fst.FromFactory)
                .WithMany()
                .HasForeignKey(fst => fst.FromFactoryId)
                .OnDelete(DeleteBehavior.Restrict);

            // FactoryStorageTransfer → Production
            modelBuilder.Entity<FactoryStorageTransfer>()
                .HasOne(fst => fst.Production)
                .WithMany()
                .HasForeignKey(fst => fst.ProductionId)
                .OnDelete(DeleteBehavior.Restrict);

            // FactoryStorageTransfer → Storage
            modelBuilder.Entity<FactoryStorageTransfer>()
                .HasOne(fst => fst.ToStorage)
                .WithMany()
                .HasForeignKey(fst => fst.ToStorageId)
                .OnDelete(DeleteBehavior.Restrict);

            // ProductPriceHistory → Product
            modelBuilder.Entity<ProductPriceHistory>()
                .HasOne(pph => pph.Product)
                .WithMany()
                .HasForeignKey(pph => pph.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            // MaterialPriceHistory → Material
            modelBuilder.Entity<MaterialPriceHistory>()
                .HasOne(mph => mph.Material)
                .WithMany()
                .HasForeignKey(mph => mph.MaterialId)
                .OnDelete(DeleteBehavior.Restrict);

            // Product → Material
            modelBuilder.Entity<Product>()
                .HasOne(p => p.Material)
                .WithMany()
                .HasForeignKey(p => p.MaterialId)
                .OnDelete(DeleteBehavior.Restrict);

            // User → Role
            modelBuilder.Entity<User>()
                .HasOne(u => u.Role)
                .WithMany()
                .HasForeignKey(u => u.RoleId)
                .OnDelete(DeleteBehavior.Restrict);

            // EnergyProduction → PowerPlant
            modelBuilder.Entity<EnergyProduction>()
                .HasOne(ep => ep.PowerPlant)
                .WithMany()
                .HasForeignKey(ep => ep.PowerPlantId)
                .OnDelete(DeleteBehavior.Restrict);

            // FactoryStorageTransfer → Factory
            modelBuilder.Entity<FactoryStorageTransfer>()
                .HasOne(fst => fst.FromFactory)
                .WithMany()
                .HasForeignKey(fst => fst.FromFactoryId)
                .OnDelete(DeleteBehavior.Restrict);

            // EnergyTransaction → EnergyProduction
            modelBuilder.Entity<EnergyTransaction>()
                .HasOne(et => et.EnergyProduction)
                .WithMany()
                .HasForeignKey(et => et.EnergyProductionId)
                .OnDelete(DeleteBehavior.Restrict);

            // Factory → EnergySource
            modelBuilder.Entity<Factory>()
                .HasOne(f => f.EnergySource)
                .WithMany()
                .HasForeignKey(f => f.EnergySourceId)
                .OnDelete(DeleteBehavior.Restrict);

            // Sales → Production
            modelBuilder.Entity<Sales>()
                .HasOne(s => s.Production)
                .WithMany()
                .HasForeignKey(s => s.ProductionId)
                .OnDelete(DeleteBehavior.Restrict);
        }

    }
}