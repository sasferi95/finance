namespace FinanceManager.Data.Entities;

public class Pocket
{
    public int Id { get; set; }
    
    /// <summary>
    /// Name of the pocket/savings goal
    /// </summary>
    public string Name { get; set; } = string.Empty;
    
    /// <summary>
    /// Description of the pocket's purpose
    /// </summary>
    public string Description { get; set; } = string.Empty;
    
    /// <summary>
    /// Current balance in this pocket
    /// </summary>
    public decimal CurrentBalance { get; set; }
    
    /// <summary>
    /// Target balance for this pocket
    /// </summary>
    public decimal TargetBalance { get; set; }
    
    /// <summary>
    /// Color identifier for UI display (hex or named color)
    /// </summary>
    public string Color { get; set; } = "#3498db";
    
    /// <summary>
    /// Is this pocket active?
    /// </summary>
    public bool IsActive { get; set; } = true;
    
    /// <summary>
    /// Creation timestamp
    /// </summary>
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// Last modification timestamp
    /// </summary>
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// Navigation property for goals associated with this pocket
    /// </summary>
    public ICollection<Goal> Goals { get; set; } = new List<Goal>();
    
    /// <summary>
    /// Navigation property for allocations to this pocket
    /// </summary>
    public ICollection<SavingsAllocation> Allocations { get; set; } = new List<SavingsAllocation>();
}
