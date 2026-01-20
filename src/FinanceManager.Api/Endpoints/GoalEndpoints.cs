using FinanceManager.Api.Dtos;
using FinanceManager.Data;
using FinanceManager.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace FinanceManager.Api.Endpoints;

public static class GoalEndpoints
{
    public static void MapGoalEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/goals")
            .WithTags("Goals");

        group.MapGet("/", GetGoals)
            .WithName("GetGoals")
            .WithOpenApi();

        group.MapGet("/{id}", GetGoalById)
            .WithName("GetGoalById")
            .WithOpenApi();

        group.MapPost("/", CreateGoal)
            .WithName("CreateGoal")
            .WithOpenApi();

        group.MapPut("/{id}", UpdateGoal)
            .WithName("UpdateGoal")
            .WithOpenApi();

        group.MapDelete("/{id}", DeleteGoal)
            .WithName("DeleteGoal")
            .WithOpenApi();

        group.MapPost("/{id}/complete", CompleteGoal)
            .WithName("CompleteGoal")
            .WithOpenApi();

        group.MapGet("/pocket/{pocketId}/estimate", EstimateGoalFulfillment)
            .WithName("EstimateGoalFulfillment")
            .WithOpenApi();
    }

    private static async Task<IResult> GetGoals(FinanceManagerDbContext db)
    {
        var goals = await db.Goals.ToListAsync();
        return Results.Ok(goals.Select(g => MapToDto(g)).ToList());
    }

    private static async Task<IResult> GetGoalById(int id, FinanceManagerDbContext db)
    {
        var goal = await db.Goals.FindAsync(id);
        if (goal == null)
            return Results.NotFound();
        return Results.Ok(MapToDto(goal));
    }

    private static async Task<IResult> CreateGoal(CreateGoalRequest request, FinanceManagerDbContext db)
    {
        // Verify pocket exists
        var pocket = await db.Pockets.FindAsync(request.PocketId);
        if (pocket == null)
            return Results.BadRequest("Pocket not found");

        // Calculate estimated fulfillment date
        var estimatedDate = CalculateEstimatedFulfillmentDate(pocket, request.TargetAmount);

        var goal = new Goal
        {
            PocketId = request.PocketId,
            Description = request.Description,
            TargetAmount = request.TargetAmount,
            TargetDate = request.TargetDate,
            EstimatedFulfillmentDate = estimatedDate,
            IsCompleted = false,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.Goals.Add(goal);
        await db.SaveChangesAsync();
        return Results.Created($"/api/goals/{goal.Id}", MapToDto(goal));
    }

    private static async Task<IResult> UpdateGoal(int id, UpdateGoalRequest request, FinanceManagerDbContext db)
    {
        var goal = await db.Goals.Include(g => g.Pocket).FirstOrDefaultAsync(g => g.Id == id);
        if (goal == null)
            return Results.NotFound();

        goal.Description = request.Description;
        goal.TargetAmount = request.TargetAmount;
        goal.TargetDate = request.TargetDate;
        goal.IsCompleted = request.IsCompleted;
        if (request.IsCompleted && goal.CompletedAt == null)
            goal.CompletedAt = DateTime.UtcNow;
        goal.UpdatedAt = DateTime.UtcNow;

        // Recalculate estimated fulfillment date
        goal.EstimatedFulfillmentDate = CalculateEstimatedFulfillmentDate(goal.Pocket, request.TargetAmount);

        await db.SaveChangesAsync();
        return Results.Ok(MapToDto(goal));
    }

    private static async Task<IResult> DeleteGoal(int id, FinanceManagerDbContext db)
    {
        var goal = await db.Goals.FindAsync(id);
        if (goal == null)
            return Results.NotFound();

        db.Goals.Remove(goal);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    private static async Task<IResult> CompleteGoal(int id, FinanceManagerDbContext db)
    {
        var goal = await db.Goals.FindAsync(id);
        if (goal == null)
            return Results.NotFound();

        goal.IsCompleted = true;
        goal.CompletedAt = DateTime.UtcNow;
        goal.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return Results.Ok(MapToDto(goal));
    }

    private static async Task<IResult> EstimateGoalFulfillment(int pocketId, FinanceManagerDbContext db)
    {
        var pocket = await db.Pockets
            .Include(p => p.Goals)
            .Include(p => p.Allocations)
            .FirstOrDefaultAsync(p => p.Id == pocketId);

        if (pocket == null)
            return Results.NotFound();

        var activeAllocations = pocket.Allocations
            .Where(a => a.IsActive)
            .Sum(a => a.MonthlyAmount);

        var estimates = pocket.Goals
            .Where(g => !g.IsCompleted)
            .Select(g =>
            {
                var estimate = new
                {
                    goalId = g.Id,
                    description = g.Description,
                    currentProgress = pocket.CurrentBalance,
                    targetAmount = g.TargetAmount,
                    remainingAmount = g.TargetAmount - pocket.CurrentBalance,
                    monthlyContribution = activeAllocations,
                    estimatedMonthsToComplete = activeAllocations > 0 ? Math.Ceiling((g.TargetAmount - pocket.CurrentBalance) / activeAllocations) : -1,
                    estimatedFulfillmentDate = activeAllocations > 0 ? (DateTime?)DateTime.UtcNow.AddMonths((int)Math.Ceiling((g.TargetAmount - pocket.CurrentBalance) / activeAllocations)) : null
                };
                return estimate;
            })
            .ToList();

        return Results.Ok(estimates);
    }

    private static DateTime? CalculateEstimatedFulfillmentDate(Pocket pocket, decimal targetAmount)
    {
        var activeAllocations = pocket.Allocations
            .Where(a => a.IsActive)
            .Sum(a => a.MonthlyAmount);

        if (activeAllocations <= 0)
            return null;

        var remainingAmount = targetAmount - pocket.CurrentBalance;
        if (remainingAmount <= 0)
            return DateTime.UtcNow;

        var monthsNeeded = (int)Math.Ceiling(remainingAmount / activeAllocations);
        return DateTime.UtcNow.AddMonths(monthsNeeded);
    }

    private static GoalDto MapToDto(Goal goal) =>
        new(goal.Id, goal.PocketId, goal.Description, goal.TargetAmount, goal.CreatedAt,
            goal.TargetDate, goal.EstimatedFulfillmentDate, goal.IsCompleted, goal.CompletedAt, goal.UpdatedAt);
}
