namespace FinanceManager.Data.Entities;

public class Spending
{
    public int Id { get; set; }
    
    /// <summary>
    /// Amount spent in the base currency
    /// </summary>
    public decimal Amount { get; set; }
    
    /// <summary>
    /// Description of the spending
    /// </summary>
    public string Description { get; set; } = string.Empty;
    
    /// <summary>
    /// Category of spending (e.g., Food, Utilities, Entertainment)
    /// </summary>
    public string Category { get; set; } = string.Empty;
    
    /// <summary>
    /// Is this a recurring expense?
    /// </summary>
    public bool IsRecurring { get; set; }
    
    /// <summary>
    /// Frequency of recurring spending: "daily", "weekly", "bi-weekly", "monthly", etc.
    /// </summary>
    public string? RecurrenceFrequency { get; set; }
    
    /// <summary>
    /// Date of the spending or start date for recurring spending
    /// </summary>
    public DateTime Date { get; set; }
    
    /// <summary>
    /// End date for recurring spending (nullable for indefinite)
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
