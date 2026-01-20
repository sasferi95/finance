namespace FinanceManager.Data.Entities;

public class Income
{
    public int Id { get; set; }
    
    /// <summary>
    /// Amount of income in the base currency
    /// </summary>
    public decimal Amount { get; set; }
    
    /// <summary>
    /// Income description/name
    /// </summary>
    public string Description { get; set; } = string.Empty;
    
    /// <summary>
    /// Monthly recurring income
    /// </summary>
    public bool IsRecurring { get; set; }
    
    /// <summary>
    /// Date when this income was added or should start recurring
    /// </summary>
    public DateTime StartDate { get; set; }
    
    /// <summary>
    /// Date when recurring income should end (nullable for indefinite)
    /// </summary>
    public DateTime? EndDate { get; set; }
    
    /// <summary>
    /// Creation timestamp
    /// </summary>
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// Last modification timestamp
    /// </summary>
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
