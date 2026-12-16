
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using CustomerManagement.Data;
using CustomerManagement.DTOs;
using CustomerManagement.Interface;
using CustomerManagement.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace CustomerManagement.Services;

public class LoginService : ILoginService
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _configuration;
    private readonly PasswordService _passwordService;

    public LoginService(
        AppDbContext context,
        IConfiguration configuration,
        PasswordService passwordService)
    {
        _context = context;
        _configuration = configuration;
        _passwordService = passwordService;
    }

    public async Task<LoginResponseDto?> Signup(SignupRequestDto request)
    {
        var email = request.Email.Trim();
        var emailAlreadyExists = await _context.Users
            .AnyAsync(user => user.Email == email);

        if (emailAlreadyExists)
        {
            return null;
        }

        var user = new User
        {
            Username = request.Username.Trim(),
            Email = email,
            Createdate = DateTime.UtcNow
        };
        user.PasswordHash = _passwordService.GeneratePasswordHash(user.Id, request.Password);

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return CreateLoginResponse(user);
    }

    public async Task<LoginResponseDto?> Login(LoginRequestDto request)
    {
        var email = request.Email.Trim();
        var user = await _context.Users
            .FirstOrDefaultAsync(existingUser => existingUser.Email == email);

        if (user is null || !_passwordService.VerifyPassword(user, request.Password))
        {
            return null;
        }

        return CreateLoginResponse(user);
    }

    private LoginResponseDto CreateLoginResponse(User user)
    {
        var jwtSettings = _configuration.GetSection("Jwt");
        var jwtKey = jwtSettings["Key"]
            ?? throw new InvalidOperationException("JWT Key is missing.");
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Username),
            new Claim(ClaimTypes.Email, user.Email)
        };
        var expiryMinutes = int.Parse(jwtSettings["ExpiryMinutes"] ?? "60");
        var expiresAt = DateTime.UtcNow.AddMinutes(expiryMinutes);
        var token = new JwtSecurityToken(
            issuer: jwtSettings["Issuer"],
            audience: jwtSettings["Audience"],
            claims: claims,
            expires: expiresAt,
            signingCredentials: credentials);

        return new LoginResponseDto
        {
            Token = new JwtSecurityTokenHandler().WriteToken(token),
            Username = user.Username,
            Email = user.Email,
            ExpiresAt = expiresAt
        };
    }
}
