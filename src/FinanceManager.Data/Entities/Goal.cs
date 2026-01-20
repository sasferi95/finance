namespace FinanceManager.Data.Entities;

public class Goal
{
    public int Id { get; set; }
    
    /// <summary>
    /// Foreign key to the associated Pocket
    /// </summary>
    public int PocketId { get; set; }
    
    /// <summary>
    /// Navigation property for the Pocket
    /// </summary>
    public Pocket Pocket { get; set; } = null!;
    
    /// <summary>
    /// Goal description/name
    /// </summary>
    public string Description { get; set; } = string.Empty;
    
    /// <summary>
    /// Target amount to reach in the pocket
    /// </summary>
    public decimal TargetAmount { get; set; }
    
    /// <summary>
    /// Date when this goal was set
    /// </summary>
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// Target completion date (optional)
    /// </summary>
    public DateTime? TargetDate { get; set; }
    
    /// <summary>
    /// Estimated fulfillment date calculated based on current allocation
    /// </summary>
    public DateTime? EstimatedFulfillmentDate { get; set; }
    
    /// <summary>
    /// Is this goal completed?
    /// </summary>
    public bool IsCompleted { get; set; }
    
    /// <summary>
    /// Date when the goal was completed (if applicable)
    /// </summary>
    public DateTime? CompletedAt { get; set; }
    
    /// <summary>
    /// Last modification timestamp
    /// </summary>
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
