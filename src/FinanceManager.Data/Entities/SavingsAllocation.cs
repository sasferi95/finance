namespace FinanceManager.Data.Entities;

public class SavingsAllocation
{
    public int Id { get; set; }
    
    /// <summary>
    /// Foreign key to the Pocket
    /// </summary>
    public int PocketId { get; set; }
    
    /// <summary>
    /// Navigation property for the Pocket
    /// </summary>
    public Pocket Pocket { get; set; } = null!;
    
    /// <summary>
    /// Monthly allocation amount to this pocket
    /// </summary>
    public decimal MonthlyAmount { get; set; }
    
    /// <summary>
    /// Is this allocation active?
    /// </summary>
    public bool IsActive { get; set; } = true;
    
    /// <summary>
    /// Date when this allocation was created
    /// </summary>
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// Last modification timestamp
    /// </summary>
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
