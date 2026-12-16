using CustomerManagement.Models;
using Microsoft.AspNetCore.Identity;

namespace CustomerManagement.Services
{
    public class PasswordService
    {
       
            private readonly IPasswordHasher<User> _passwordHasher;

            public PasswordService(IPasswordHasher<User> passwordHasher)
            {
                _passwordHasher = passwordHasher;
            }

            public string GeneratePasswordHash(int userId, string password)
            {
                if (string.IsNullOrWhiteSpace(password))
                    throw new ArgumentException("Password is required.", nameof(password));

                return _passwordHasher.HashPassword(
                    new User { Id = userId },
                    password
                );
            }

            public bool VerifyPassword(User user, string password)
            {
                var result = _passwordHasher.VerifyHashedPassword(
                    user,
                    user.PasswordHash,
                    password
                );

                return result != PasswordVerificationResult.Failed;
            }

        }
    }


