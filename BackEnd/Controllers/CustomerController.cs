using CustomerManagement.DTOs;
using CustomerManagement.Interface;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CustomerManagement.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class CustomerController : ControllerBase
{
    private readonly ICustomerService _customerService;
    private readonly ILogger<CustomerController> _logger;

    public CustomerController(ICustomerService customerService, ILogger<CustomerController> logger)
    {
        _customerService = customerService;
        _logger = logger;
    }

    [HttpGet("GetAll")]
    public async Task<IActionResult> GetAll()
    {
        try
        {
            return Ok(await _customerService.GetAllAsync());
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to retrieve customers.");
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }

    [HttpGet("GetById/{customerId:int}")]
    public async Task<IActionResult> GetById(int customerId)
    {
        try
        {
            var customer = await _customerService.GetByIdAsync(customerId);
            return customer is null ? NotFound() : Ok(customer);
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to retrieve customer {CustomerId}.", customerId);
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }

    [HttpPost("Create")]
    public async Task<IActionResult> Create(CustomerRequestDto request)
    {
        try
        {
            var customer = await _customerService.CreateAsync(request);
            return CreatedAtAction(nameof(GetById), new { customerId = customer.CustomerId }, customer);
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to create a customer.");
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }

    [HttpPut("Update/{customerId:int}")]
    public async Task<IActionResult> Update(int customerId, CustomerRequestDto request)
    {
        try
        {
            var customer = await _customerService.UpdateAsync(customerId, request);
            return customer is null ? NotFound() : Ok(customer);
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to update customer {CustomerId}.", customerId);
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }

    [HttpDelete("Delete/{customerId:int}")]
    public async Task<IActionResult> Delete(int customerId)
    {
        try
        {
            var deleted = await _customerService.DeleteAsync(customerId);
            return deleted ? NoContent() : NotFound();
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to delete customer {CustomerId}.", customerId);
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }
}
