using CustomerManagement.DTOs;
using CustomerManagement.Interface;
using Microsoft.AspNetCore.Mvc;

namespace CustomerManagement.Controllers;

[Route("api/[controller]")]
[ApiController]
public class LoginController : ControllerBase
{
    private readonly ILoginService _loginService;
    private readonly ILogger<LoginController> _logger;

    public LoginController(ILoginService loginService, ILogger<LoginController> logger)
    {
        _loginService = loginService;
        _logger = logger;
    }

    [HttpPost("signup")]
    public async Task<IActionResult> Signup(SignupRequestDto request)
    {
        try
        {
            var result = await _loginService.Signup(request);

            if (result is null)
            {
                return Conflict(new { message = "An account with this email already exists." });
            }

            return Ok(result);
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to sign up user.");
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequestDto request)
    {
        try
        {
            var result = await _loginService.Login(request);

            if (result is null)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }

            return Ok(result);
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Failed to log in user.");
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "An unexpected error occurred." });
        }
    }
}

