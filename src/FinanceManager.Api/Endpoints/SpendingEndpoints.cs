using FinanceManager.Api.Dtos;
using FinanceManager.Data;
using FinanceManager.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace FinanceManager.Api.Endpoints;

public static class SpendingEndpoints
{
    public static void MapSpendingEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/spendings")
            .WithTags("Spendings");

        group.MapGet("/", GetSpendings)
            .WithName("GetSpendings")
            .WithOpenApi();

        group.MapGet("/{id}", GetSpendingById)
            .WithName("GetSpendingById")
            .WithOpenApi();

        group.MapPost("/", CreateSpending)
            .WithName("CreateSpending")
            .WithOpenApi();

        group.MapPut("/{id}", UpdateSpending)
            .WithName("UpdateSpending")
            .WithOpenApi();

        group.MapDelete("/{id}", DeleteSpending)
            .WithName("DeleteSpending")
            .WithOpenApi();

        group.MapGet("/monthly-total/calculate", CalculateMonthlySpending)
            .WithName("CalculateMonthlySpending")
            .WithOpenApi();
    }

    private static async Task<IResult> GetSpendings(FinanceManagerDbContext db)
    {
        var spendings = await db.Spendings.ToListAsync();
        return Results.Ok(spendings.Select(s => MapToDto(s)).ToList());
    }

    private static async Task<IResult> GetSpendingById(int id, FinanceManagerDbContext db)
    {
        var spending = await db.Spendings.FindAsync(id);
        if (spending == null)
            return Results.NotFound();
        return Results.Ok(MapToDto(spending));
    }

    private static async Task<IResult> CreateSpending(CreateSpendingRequest request, FinanceManagerDbContext db)
    {
        var spending = new Spending
        {
            Amount = request.Amount,
            Description = request.Description,
            Category = request.Category,
            IsRecurring = request.IsRecurring,
            RecurrenceFrequency = request.RecurrenceFrequency,
            Date = request.Date,
            EndDate = request.EndDate,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.Spendings.Add(spending);
        await db.SaveChangesAsync();
        return Results.Created($"/api/spendings/{spending.Id}", MapToDto(spending));
    }

    private static async Task<IResult> UpdateSpending(int id, UpdateSpendingRequest request, FinanceManagerDbContext db)
    {
        var spending = await db.Spendings.FindAsync(id);
        if (spending == null)
            return Results.NotFound();

        spending.Amount = request.Amount;
        spending.Description = request.Description;
        spending.Category = request.Category;
        spending.IsRecurring = request.IsRecurring;
        spending.RecurrenceFrequency = request.RecurrenceFrequency;
        spending.Date = request.Date;
        spending.EndDate = request.EndDate;
        spending.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return Results.Ok(MapToDto(spending));
    }

    private static async Task<IResult> DeleteSpending(int id, FinanceManagerDbContext db)
    {
        var spending = await db.Spendings.FindAsync(id);
        if (spending == null)
            return Results.NotFound();

        db.Spendings.Remove(spending);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    private static async Task<IResult> CalculateMonthlySpending(FinanceManagerDbContext db)
    {
        var now = DateTime.UtcNow;
        var currentMonth = new DateTime(now.Year, now.Month, 1);
        var nextMonth = currentMonth.AddMonths(1);

        var monthlySpending = await db.Spendings
            .Where(s => s.IsRecurring && s.Date < nextMonth && (s.EndDate == null || s.EndDate >= currentMonth))
            .SumAsync(s => s.Amount);

        var oneTimeSpending = await db.Spendings
            .Where(s => !s.IsRecurring && s.Date >= currentMonth && s.Date < nextMonth)
            .SumAsync(s => s.Amount);

        return Results.Ok(new { monthlyRecurring = monthlySpending, oneTime = oneTimeSpending, total = monthlySpending + oneTimeSpending });
    }

    private static SpendingDto MapToDto(Spending spending) =>
        new(spending.Id, spending.Amount, spending.Description, spending.Category,
            spending.IsRecurring, spending.RecurrenceFrequency, spending.Date, spending.EndDate,
            spending.CreatedAt, spending.UpdatedAt);
}
