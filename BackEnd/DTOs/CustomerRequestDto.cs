using System.ComponentModel.DataAnnotations;

namespace CustomerManagement.DTOs;

public class CustomerRequestDto
{
    [Required]
    [StringLength(150)]
    public string CustomerName { get; set; } = string.Empty;

    [EmailAddress]
    [StringLength(150)]
    public string? Email { get; set; }

    [StringLength(15)]
    public string? Phone { get; set; }

    [StringLength(300)]
    public string? Address { get; set; }
}
