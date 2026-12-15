using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;

public class JwtService
{
    public const string Issuer = "course";
    public const string Audience = "front";
    public string GenerateAccessToken(User user)
{
    var claims = new[]
    {
        new Claim(ClaimTypes.NameIdentifier, user.ID.ToString()),
        new Claim(ClaimTypes.Email, user.Email),
        new Claim("employeeId", user.EmployeeID.ToString()),
        new Claim("role", user.Role.ToString())
    };

    var secret = Environment.GetEnvironmentVariable("Jwt__Key");
    if (secret == null)
        {
            throw new InvalidOperationException("Jwt__Key не найден в .env");

        }

    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret));
    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

    var token = new JwtSecurityToken(
        issuer: Issuer,
        audience: Audience,
        claims: claims,
        expires: DateTime.UtcNow.AddMinutes(15),
        signingCredentials: creds);

    return new JwtSecurityTokenHandler().WriteToken(token);
}
}