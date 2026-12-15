using System.ComponentModel.DataAnnotations;

public enum UserRole
{
    admin,
    user
}

public class User
{
    private int _id;
    private string _email = string.Empty;
    private string _hashpass = string.Empty;
    private UserRole _role = UserRole.user;

    public int ID { get { return _id; } private set { _id = value; } }
    public string Email
    {
        get { return _email; }
        private set
        {
            if (string.IsNullOrWhiteSpace(value))
                throw new ArgumentException("Электронная почта не должна быть пустым.");

            value = value.Trim();

            if (value.Length < 2 || value.Length > 50)
                throw new ArgumentException("Электронная почта должна содержать от 2 до 50 символов.");

            bool valid = new EmailAddressAttribute().IsValid(value);
            if (!valid)
                throw new ArgumentException("Электронная почта не валидна");
            value = value.ToLowerInvariant();
            _email = value;

        }
    }

    public UserRole Role { get { return _role; } private set { _role = value; } }

    public string HashPass
    {
        get { return _hashpass; }
        private set
        {
            if (string.IsNullOrWhiteSpace(value))
                throw new ArgumentException("Хэш пароля не должен быть пустым.");

            _hashpass = value;
        }
    }

    public int EmployeeID{get; private set;} //внешний ключ

    public Employee? Employee //навигационное свойство
    {
        get;
        private set;
    }

    public User(string email, int employeeID)
    {
        Email = email;
        EmployeeID = employeeID;
    }

    public void SetHash(string hashPass)
    {
        HashPass = hashPass;
    }

    public void UpdateRole(UserRole role)
    {
        Role = role;
    }

}