using FinanceManager.Api.Dtos;
using FinanceManager.Data;
using FinanceManager.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace FinanceManager.Api.Endpoints;

public static class SavingsAllocationEndpoints
{
    public static void MapSavingsAllocationEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/allocations")
            .WithTags("SavingsAllocations");

        group.MapGet("/", GetAllocations)
            .WithName("GetAllocations")
            .WithOpenApi();

        group.MapGet("/{id}", GetAllocationById)
            .WithName("GetAllocationById")
            .WithOpenApi();

        group.MapPost("/", CreateAllocation)
            .WithName("CreateAllocation")
            .WithOpenApi();

        group.MapPut("/{id}", UpdateAllocation)
            .WithName("UpdateAllocation")
            .WithOpenApi();

        group.MapDelete("/{id}", DeleteAllocation)
            .WithName("DeleteAllocation")
            .WithOpenApi();
    }

    private static async Task<IResult> GetAllocations(FinanceManagerDbContext db)
    {
        var allocations = await db.SavingsAllocations.ToListAsync();
        return Results.Ok(allocations.Select(a => MapToDto(a)).ToList());
    }

    private static async Task<IResult> GetAllocationById(int id, FinanceManagerDbContext db)
    {
        var allocation = await db.SavingsAllocations.FindAsync(id);
        if (allocation == null)
            return Results.NotFound();
        return Results.Ok(MapToDto(allocation));
    }

    private static async Task<IResult> CreateAllocation(CreateSavingsAllocationRequest request, FinanceManagerDbContext db)
    {
        // Verify pocket exists
        var pocket = await db.Pockets.FindAsync(request.PocketId);
        if (pocket == null)
            return Results.BadRequest("Pocket not found");

        var allocation = new SavingsAllocation
        {
            PocketId = request.PocketId,
            MonthlyAmount = request.MonthlyAmount,
            IsActive = true,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.SavingsAllocations.Add(allocation);
        await db.SaveChangesAsync();
        return Results.Created($"/api/allocations/{allocation.Id}", MapToDto(allocation));
    }

    private static async Task<IResult> UpdateAllocation(int id, UpdateSavingsAllocationRequest request, FinanceManagerDbContext db)
    {
        var allocation = await db.SavingsAllocations.FindAsync(id);
        if (allocation == null)
            return Results.NotFound();

        allocation.MonthlyAmount = request.MonthlyAmount;
        allocation.IsActive = request.IsActive;
        allocation.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return Results.Ok(MapToDto(allocation));
    }

    private static async Task<IResult> DeleteAllocation(int id, FinanceManagerDbContext db)
    {
        var allocation = await db.SavingsAllocations.FindAsync(id);
        if (allocation == null)
            return Results.NotFound();

        db.SavingsAllocations.Remove(allocation);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    private static SavingsAllocationDto MapToDto(SavingsAllocation allocation) =>
        new(allocation.Id, allocation.PocketId, allocation.MonthlyAmount, allocation.IsActive,
            allocation.CreatedAt, allocation.UpdatedAt);
}
