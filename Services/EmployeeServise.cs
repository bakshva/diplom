using Microsoft.EntityFrameworkCore;

public class EmployeeService
{
    private readonly AppDbContext _context;

    public EmployeeService(AppDbContext context)
    {
        _context= context;
    }

    public List<Employee> GetAll()
    {
        return _context.Employees.ToList();
    }

    public Employee? GetById(int id)
    {
        return _context.Employees.Find(id);
        
    }

    public Employee Create(string name, DepartamentName departament)
    {
        var employee = new Employee(name, departament);
        _context.Employees.Add(employee);
        _context.SaveChanges();
        return employee;
    }

    public Employee? GetByName(string name)
    {
        return _context.Employees.FirstOrDefault(e => e.Name == name);
    }

    public bool UpdateByName(string name, DepartamentName departament)
    {
        var employee = GetByName(name);
        if (employee == null)
        {
            return false;
        }
        employee.Update( departament);
        _context.SaveChanges();
        return true;
    }

    public bool UpdateById(int id, DepartamentName departament)
    {
        var employee = _context.Employees.Find(id);
        if (employee == null)
        {
            return false;
        }
        employee.Update( departament);
        _context.SaveChanges();
        return true;
    }

    public bool DeleteByName(string name)
    {
        var employee = GetByName(name);
        if (employee == null)
        {
            return false;
        }
        _context.Employees.Remove(employee);
        _context.SaveChanges();
        return true;
    }

    public bool DeleteById(int id)
    {
        var employee = _context.Employees.Find(id);
        if (employee == null)
        {
            return false;
        }
        _context.Employees.Remove(employee);
        _context.SaveChanges();
        return true;
    }
    
}