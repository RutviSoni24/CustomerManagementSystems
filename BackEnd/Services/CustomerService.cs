using CustomerManagement.Data;
using CustomerManagement.DTOs;
using CustomerManagement.Interface;
using CustomerManagement.Models;
using Microsoft.EntityFrameworkCore;

namespace CustomerManagement.Services;

public class CustomerService : ICustomerService
{
    private readonly AppDbContext _context;

    public CustomerService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<Customer>> GetAllAsync()
    {
        return await _context.Customers
            .AsNoTracking()
            .Where(customer => customer.Isdeleted != true)
            .OrderBy(customer => customer.CustomerId)
            .ToListAsync();
    }

    public async Task<Customer?> GetByIdAsync(int customerId)
    {
        return await _context.Customers
            .AsNoTracking()
            .FirstOrDefaultAsync(customer =>
                customer.CustomerId == customerId && customer.Isdeleted != true);
    }

    public async Task<Customer> CreateAsync(CustomerRequestDto request)
    {
        var customer = new Customer
        {
            CustomerName = request.CustomerName.Trim(),
            Email = request.Email?.Trim(),
            Phone = request.Phone?.Trim(),
            Address = request.Address?.Trim(),
            Isdeleted = false,
            Createdate = DateTime.UtcNow
        };

        _context.Customers.Add(customer);
        await _context.SaveChangesAsync();

        return customer;
    }

    public async Task<Customer?> UpdateAsync(int customerId, CustomerRequestDto request)
    {
        var customer = await _context.Customers.FirstOrDefaultAsync(customer =>
            customer.CustomerId == customerId && customer.Isdeleted != true);

        if (customer is null)
        {
            return null;
        }

        customer.CustomerName = request.CustomerName.Trim();
        customer.Email = request.Email?.Trim();
        customer.Phone = request.Phone?.Trim();
        customer.Address = request.Address?.Trim();
        customer.Updatedate = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return customer;
    }

    public async Task<bool> DeleteAsync(int customerId)
    {
        var customer = await _context.Customers.FirstOrDefaultAsync(customer =>
            customer.CustomerId == customerId && customer.Isdeleted != true);

        if (customer is null)
        {
            return false;
        }

        customer.Isdeleted = true;
        customer.Updatedate = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return true;
    }
}
