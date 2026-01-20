namespace FinanceManager.Api.Dtos;

public record CreateGoalRequest(
    int PocketId,
    string Description,
    decimal TargetAmount,
    DateTime? TargetDate
);

public record UpdateGoalRequest(
    string Description,
    decimal TargetAmount,
    DateTime? TargetDate,
    bool IsCompleted
);

public record GoalDto(
    int Id,
    int PocketId,
    string Description,
    decimal TargetAmount,
    DateTime CreatedAt,
    DateTime? TargetDate,
    DateTime? EstimatedFulfillmentDate,
    bool IsCompleted,
    DateTime? CompletedAt,
    DateTime UpdatedAt
);
