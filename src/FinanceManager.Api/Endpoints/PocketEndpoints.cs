using FinanceManager.Api.Dtos;
using FinanceManager.Data;
using FinanceManager.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace FinanceManager.Api.Endpoints;

public static class PocketEndpoints
{
    public static void MapPocketEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/pockets")
            .WithTags("Pockets");

        group.MapGet("/", GetPockets)
            .WithName("GetPockets")
            .WithOpenApi();

        group.MapGet("/{id}", GetPocketById)
            .WithName("GetPocketById")
            .WithOpenApi();

        group.MapPost("/", CreatePocket)
            .WithName("CreatePocket")
            .WithOpenApi();

        group.MapPut("/{id}", UpdatePocket)
            .WithName("UpdatePocket")
            .WithOpenApi();

        group.MapDelete("/{id}", DeletePocket)
            .WithName("DeletePocket")
            .WithOpenApi();
    }

    private static async Task<IResult> GetPockets(FinanceManagerDbContext db)
    {
        var pockets = await db.Pockets
            .Include(p => p.Allocations)
            .ToListAsync();
        return Results.Ok(pockets.Select(p => MapToDto(p)).ToList());
    }

    private static async Task<IResult> GetPocketById(int id, FinanceManagerDbContext db)
    {
        var pocket = await db.Pockets
            .Include(p => p.Goals)
            .Include(p => p.Allocations)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (pocket == null)
            return Results.NotFound();

        var goals = pocket.Goals.Select(g => new GoalDto(
            g.Id, g.PocketId, g.Description, g.TargetAmount, g.CreatedAt,
            g.TargetDate, g.EstimatedFulfillmentDate, g.IsCompleted, g.CompletedAt, g.UpdatedAt
        )).ToList();

        var allocations = pocket.Allocations.Select(a => new SavingsAllocationDto(
            a.Id, a.PocketId, a.MonthlyAmount, a.IsActive, a.CreatedAt, a.UpdatedAt
        )).ToList();

        var dto = new PocketWithGoalsDto(
            pocket.Id, pocket.Name, pocket.Description, pocket.CurrentBalance, pocket.TargetBalance,
            pocket.Color, pocket.IsActive, goals, allocations, pocket.CreatedAt, pocket.UpdatedAt
        );

        return Results.Ok(dto);
    }

    private static async Task<IResult> CreatePocket(CreatePocketRequest request, FinanceManagerDbContext db)
    {
        var pocket = new Pocket
        {
            Name = request.Name,
            Description = request.Description,
            TargetBalance = request.TargetBalance,
            Color = request.Color,
            CurrentBalance = 0,
            IsActive = true,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.Pockets.Add(pocket);
        await db.SaveChangesAsync();
        return Results.Created($"/api/pockets/{pocket.Id}", MapToDto(pocket));
    }

    private static async Task<IResult> UpdatePocket(int id, UpdatePocketRequest request, FinanceManagerDbContext db)
    {
        var pocket = await db.Pockets.FindAsync(id);
        if (pocket == null)
            return Results.NotFound();

        pocket.Name = request.Name;
        pocket.Description = request.Description;
        pocket.CurrentBalance = request.CurrentBalance;
        pocket.TargetBalance = request.TargetBalance;
        pocket.Color = request.Color;
        pocket.IsActive = request.IsActive;
        pocket.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return Results.Ok(MapToDto(pocket));
    }

    private static async Task<IResult> DeletePocket(int id, FinanceManagerDbContext db)
    {
        var pocket = await db.Pockets.FindAsync(id);
        if (pocket == null)
            return Results.NotFound();

        db.Pockets.Remove(pocket);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    private static PocketDto MapToDto(Pocket pocket) =>
        new(pocket.Id, pocket.Name, pocket.Description, pocket.CurrentBalance,
            pocket.TargetBalance, pocket.Color, pocket.IsActive, pocket.CreatedAt, pocket.UpdatedAt);
}
