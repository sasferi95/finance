using FinanceManager.Api.Dtos;
using FinanceManager.Data;
using FinanceManager.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace FinanceManager.Api.Endpoints;

public static class IncomeEndpoints
{
    public static void MapIncomeEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/incomes")
            .WithTags("Incomes");

        group.MapGet("/", GetIncomes)
            .WithName("GetIncomes")
            .WithOpenApi();

        group.MapGet("/{id}", GetIncomeById)
            .WithName("GetIncomeById")
            .WithOpenApi();

        group.MapPost("/", CreateIncome)
            .WithName("CreateIncome")
            .WithOpenApi();

        group.MapPut("/{id}", UpdateIncome)
            .WithName("UpdateIncome")
            .WithOpenApi();

        group.MapDelete("/{id}", DeleteIncome)
            .WithName("DeleteIncome")
            .WithOpenApi();

        group.MapGet("/monthly-total/calculate", CalculateMonthlyIncome)
            .WithName("CalculateMonthlyIncome")
            .WithOpenApi();
    }

    private static async Task<IResult> GetIncomes(FinanceManagerDbContext db)
    {
        var incomes = await db.Incomes.ToListAsync();
        return Results.Ok(incomes.Select(i => MapToDto(i)).ToList());
    }

    private static async Task<IResult> GetIncomeById(int id, FinanceManagerDbContext db)
    {
        var income = await db.Incomes.FindAsync(id);
        if (income == null)
            return Results.NotFound();
        return Results.Ok(MapToDto(income));
    }

    private static async Task<IResult> CreateIncome(CreateIncomeRequest request, FinanceManagerDbContext db)
    {
        var income = new Income
        {
            Amount = request.Amount,
            Description = request.Description,
            IsRecurring = request.IsRecurring,
            StartDate = request.StartDate,
            EndDate = request.EndDate,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.Incomes.Add(income);
        await db.SaveChangesAsync();
        return Results.Created($"/api/incomes/{income.Id}", MapToDto(income));
    }

    private static async Task<IResult> UpdateIncome(int id, UpdateIncomeRequest request, FinanceManagerDbContext db)
    {
        var income = await db.Incomes.FindAsync(id);
        if (income == null)
            return Results.NotFound();

        income.Amount = request.Amount;
        income.Description = request.Description;
        income.IsRecurring = request.IsRecurring;
        income.StartDate = request.StartDate;
        income.EndDate = request.EndDate;
        income.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return Results.Ok(MapToDto(income));
    }

    private static async Task<IResult> DeleteIncome(int id, FinanceManagerDbContext db)
    {
        var income = await db.Incomes.FindAsync(id);
        if (income == null)
            return Results.NotFound();

        db.Incomes.Remove(income);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    private static async Task<IResult> CalculateMonthlyIncome(FinanceManagerDbContext db)
    {
        var now = DateTime.UtcNow;
        var currentMonth = new DateTime(now.Year, now.Month, 1);
        var nextMonth = currentMonth.AddMonths(1);

        var monthlyIncome = await db.Incomes
            .Where(i => i.IsRecurring && i.StartDate < nextMonth && (i.EndDate == null || i.EndDate >= currentMonth))
            .SumAsync(i => i.Amount);

        var oneTimeIncome = await db.Incomes
            .Where(i => !i.IsRecurring && i.StartDate >= currentMonth && i.StartDate < nextMonth)
            .SumAsync(i => i.Amount);

        return Results.Ok(new { monthlyRecurring = monthlyIncome, oneTime = oneTimeIncome, total = monthlyIncome + oneTimeIncome });
    }

    private static IncomeDto MapToDto(Income income) =>
        new(income.Id, income.Amount, income.Description, income.IsRecurring,
            income.StartDate, income.EndDate, income.CreatedAt, income.UpdatedAt);
}
