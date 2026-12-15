using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/auth")]

public class AuthController : ControllerBase
{
    private readonly AuthService _service;
    private readonly JwtService _tokens;

    public AuthController(AuthService service, JwtService token)
    {
        _service = service;
        _tokens = token;
    }

    [AllowAnonymous]
    [HttpPost("register")]

    public IActionResult Register([FromBody] UserReq request)
    {
        var reg = _service.Register(request);
        if (!reg)
        {
            return Conflict(new {message = "пользователь с такой почтой уже существует"});
        }
        return Ok();
    }
    [AllowAnonymous]
    [HttpPost("login")]
    public IActionResult Login([FromBody] UserLog request)
    {
        var user = _service.Login(request);
        if (user == null)
            return Unauthorized(new { message = "Неверный email или пароль." });

        return Ok(new { token = _tokens.GenerateAccessToken(user) });
    }

    [HttpPut("{id}/role")]
    [Authorize(Roles = "admin")]
    public IActionResult UpdateRole(int id, UserRole role)
    {
         _service.UpdateRole(id, role);
         return Ok();
    }

}
