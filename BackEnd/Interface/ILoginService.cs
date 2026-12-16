using CustomerManagement.DTOs;

namespace CustomerManagement.Interface
{
    public interface ILoginService
    {
        Task<LoginResponseDto?> Signup(SignupRequestDto request);
        Task<LoginResponseDto?> Login(LoginRequestDto request);
    }
}
