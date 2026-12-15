using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;


public class AuthService
{
    private readonly AppDbContext _context;
    private readonly IPasswordHasher<User> _passwordHasher;

    public AuthService(AppDbContext context, IPasswordHasher<User> passwordHasher)
    {
        _context = context;
        _passwordHasher = passwordHasher;
    }

    public bool Register(UserReq request)
    {
        string email = request.Email.Trim().ToLowerInvariant();

        bool exists = _context.Users.Any(user => user.Email == email);
        var em = _context.Employees.Find(request.EmployeeID);
        if (em == null)
        {
            return false;
        }

        if (exists)
        {
            return false;
        }
        var user = new User(email, request.EmployeeID);
        var pass = _passwordHasher.HashPassword(user, request.Password);
        user.SetHash(pass);

        _context.Users.Add(user);
        _context.SaveChanges();
        return true;


    }


    public User? Login(UserLog login)
    {
        string email = login.Email.Trim().ToLowerInvariant();
        var user = _context.Users.FirstOrDefault(user => user.Email == email);
        if (user == null)
        {
            return null;
        }

        var result = _passwordHasher.VerifyHashedPassword(user, user.HashPass, login.Password);
        if (result == PasswordVerificationResult.Failed)
        {
            return null;
        }

        return user;
    }


    public void UpdateRole(int id, UserRole role)
    {
        var user = _context.Users.Find(id);
        if (user == null)
        {
            return;
        }
        user.UpdateRole(role);
        _context.SaveChanges();
    }
}