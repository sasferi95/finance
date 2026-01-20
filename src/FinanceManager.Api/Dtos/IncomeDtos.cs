namespace FinanceManager.Api.Dtos;

public record CreateIncomeRequest(
    decimal Amount,
    string Description,
    bool IsRecurring,
    DateTime StartDate,
    DateTime? EndDate
);

public record UpdateIncomeRequest(
    decimal Amount,
    string Description,
    bool IsRecurring,
    DateTime StartDate,
    DateTime? EndDate
);

public record IncomeDto(
    int Id,
    decimal Amount,
    string Description,
    bool IsRecurring,
    DateTime StartDate,
    DateTime? EndDate,
    DateTime CreatedAt,
    DateTime UpdatedAt
);
