using FinanceManager.Api.Endpoints;
using FinanceManager.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add DbContext
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? "Server=(localdb)\\mssqllocaldb;Database=FinanceManagerDb;Trusted_Connection=true;";
builder.Services.AddDbContext<FinanceManagerDbContext>(options =>
    options.UseSqlServer(connectionString)
);

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policyBuilder =>
        policyBuilder
            .WithOrigins("http://localhost:4200", "https://localhost:4200")
            .AllowAnyMethod()
            .AllowAnyHeader()
    );
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngular");

// Initialize database
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<FinanceManagerDbContext>();
    await dbContext.Database.MigrateAsync();
}

// Map endpoints
app.MapIncomeEndpoints();
app.MapSpendingEndpoints();
app.MapPocketEndpoints();
app.MapSavingsAllocationEndpoints();
app.MapGoalEndpoints();

app.Run();
