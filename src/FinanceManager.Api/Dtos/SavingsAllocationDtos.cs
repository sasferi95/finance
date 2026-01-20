namespace FinanceManager.Api.Dtos;

public record CreateSavingsAllocationRequest(
    int PocketId,
    decimal MonthlyAmount
);

public record UpdateSavingsAllocationRequest(
    decimal MonthlyAmount,
    bool IsActive
);

public record SavingsAllocationDto(
    int Id,
    int PocketId,
    decimal MonthlyAmount,
    bool IsActive,
    DateTime CreatedAt,
    DateTime UpdatedAt
);
