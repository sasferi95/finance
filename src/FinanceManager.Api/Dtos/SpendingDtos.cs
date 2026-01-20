namespace FinanceManager.Api.Dtos;

public record CreateSpendingRequest(
    decimal Amount,
    string Description,
    string Category,
    bool IsRecurring,
    string? RecurrenceFrequency,
    DateTime Date,
    DateTime? EndDate
);

public record UpdateSpendingRequest(
    decimal Amount,
    string Description,
    string Category,
    bool IsRecurring,
    string? RecurrenceFrequency,
    DateTime Date,
    DateTime? EndDate
);

public record SpendingDto(
    int Id,
    decimal Amount,
    string Description,
    string Category,
    bool IsRecurring,
    string? RecurrenceFrequency,
    DateTime Date,
    DateTime? EndDate,
    DateTime CreatedAt,
    DateTime UpdatedAt
);
