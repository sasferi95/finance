namespace FinanceManager.Api.Dtos;

public record CreatePocketRequest(
    string Name,
    string Description,
    decimal TargetBalance,
    string Color
);

public record UpdatePocketRequest(
    string Name,
    string Description,
    decimal CurrentBalance,
    decimal TargetBalance,
    string Color,
    bool IsActive
);

public record PocketDto(
    int Id,
    string Name,
    string Description,
    decimal CurrentBalance,
    decimal TargetBalance,
    string Color,
    bool IsActive,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

public record PocketWithGoalsDto(
    int Id,
    string Name,
    string Description,
    decimal CurrentBalance,
    decimal TargetBalance,
    string Color,
    bool IsActive,
    List<GoalDto> Goals,
    List<SavingsAllocationDto> Allocations,
    DateTime CreatedAt,
    DateTime UpdatedAt
);
