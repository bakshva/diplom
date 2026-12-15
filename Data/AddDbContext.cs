using Microsoft.EntityFrameworkCore;
using DotNetEnv;

public class AppDbContext : DbContext
{
    public DbSet<Attendance> Attendances { get; set; }
    public DbSet<Employee> Employees { get; set; }

    public DbSet<User> Users{get; set;}

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        DotNetEnv.Env.TraversePath().Load();
        var password = Environment.GetEnvironmentVariable("DB_PASSWORD");
        optionsBuilder.UseNpgsql(
            $"Host=localhost;Port=5432;Database=course;Username=postgres;Password={password}"
        );
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Attendance>()
        .HasOne(a => a.Employee)
        .WithMany(e => e.Attendances)
        .HasForeignKey(a => a.EmployeeID)
        .OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<Attendance>()
        .HasIndex(a => new { a.EmployeeID, a.CreatedAt });

        modelBuilder.Entity<User>()
        .HasOne(u => u.Employee)
        .WithOne()
        .HasForeignKey<User>(u => u.EmployeeID)
        .OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<User>()
        .HasIndex(u => u.Email).IsUnique();

    }
}