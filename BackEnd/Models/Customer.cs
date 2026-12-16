using System;
using System.Collections.Generic;

namespace CustomerManagement.Models;

public partial class Customer
{
    public int CustomerId { get; set; }

    public string? CustomerName { get; set; }

    public string? Email { get; set; }

    public string? Phone { get; set; }

    public string? Address { get; set; }

    public bool? Isdeleted { get; set; }

    public DateTime? Createdate { get; set; }

    public DateTime? Updatedate { get; set; }
}
