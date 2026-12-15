using System.Text.Json.Serialization;

public enum DepartamentName
{
    IT,
    counting
}

public class Employee
{
    private string _name=string.Empty;
    [JsonIgnore]
    public List<Attendance> Attendances{get; set;} = []; //навигационное свойство

    public string Name
    {
        get
        {
            return _name;
        } 
        private set
        {
            bool valid = !string.IsNullOrWhiteSpace(value) && value.All(c => char.IsLetter(c) || c == ' ');
            if (!valid)
            {
                throw new ArgumentException("no correct name");
            }
            else
            {
                _name = value;
            }
        }
    }

    public int EmployeeID{get; private set;} 
    public DepartamentName Departament
    {
        get;
        private set;

    }

    public Employee(string name, DepartamentName departament)
    {
        Name = name;
       Departament = departament; 
    }

    public void Update(DepartamentName departament)
    {
        Departament = departament;
    }
}