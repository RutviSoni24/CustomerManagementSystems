using CustomerManagement.DTOs;
using CustomerManagement.Models;

namespace CustomerManagement.Interface;

public interface ICustomerService
{
    Task<IReadOnlyList<Customer>> GetAllAsync();
    Task<Customer?> GetByIdAsync(int customerId);
    Task<Customer> CreateAsync(CustomerRequestDto request);
    Task<Customer?> UpdateAsync(int customerId, CustomerRequestDto request);
    Task<bool> DeleteAsync(int customerId);
}
