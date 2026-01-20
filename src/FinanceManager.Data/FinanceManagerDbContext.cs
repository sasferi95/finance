using FinanceManager.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace FinanceManager.Data;

public class FinanceManagerDbContext : DbContext
{
    public FinanceManagerDbContext(DbContextOptions<FinanceManagerDbContext> options) : base(options)
    {
    }

    public DbSet<Income> Incomes { get; set; }
    public DbSet<Spending> Spendings { get; set; }
    public DbSet<Pocket> Pockets { get; set; }
    public DbSet<SavingsAllocation> SavingsAllocations { get; set; }
    public DbSet<Goal> Goals { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Income configuration
        modelBuilder.Entity<Income>()
            .Property(i => i.Amount)
            .HasPrecision(18, 2);

        // Spending configuration
        modelBuilder.Entity<Spending>()
            .Property(s => s.Amount)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Spending>()
            .Property(s => s.Category)
            .HasMaxLength(100);

        // Pocket configuration
        modelBuilder.Entity<Pocket>()
            .Property(p => p.CurrentBalance)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Pocket>()
            .Property(p => p.TargetBalance)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Pocket>()
            .HasMany(p => p.Goals)
            .WithOne(g => g.Pocket)
            .HasForeignKey(g => g.PocketId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Pocket>()
            .HasMany(p => p.Allocations)
            .WithOne(a => a.Pocket)
            .HasForeignKey(a => a.PocketId)
            .OnDelete(DeleteBehavior.Cascade);

        // SavingsAllocation configuration
        modelBuilder.Entity<SavingsAllocation>()
            .Property(sa => sa.MonthlyAmount)
            .HasPrecision(18, 2);

        // Goal configuration
        modelBuilder.Entity<Goal>()
            .Property(g => g.TargetAmount)
            .HasPrecision(18, 2);
    }
}
