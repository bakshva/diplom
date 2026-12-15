using Microsoft.EntityFrameworkCore;

public class AttendanceService
{
    private readonly AppDbContext _context;

    public AttendanceService(AppDbContext context)
    {
        _context = context;
    }

    public List<Attendance> Getall()
    {
        return _context.Attendances.Include(a => a.Employee).ToList();
    }

    public List<Attendance>? GetByEmployeeId(int id)
    {
        var employee = _context.Attendances
        .Where(e => e.EmployeeID == id)
        .OrderBy(e => e.CreatedAt)
        .ToList();
        return employee;
    }

    public Attendance CreateByEmployeeID(int id)
    {   
        var attendance = new Attendance(id);
        _context.Attendances.Add(attendance);
        _context.SaveChanges();
        return attendance;
    }

    public List<Attendance>? GetByEmployeeName(string name)
    {
        var employee = _context.Employees
        .Any(e => e.Name == name);
        if (employee == false)
        {
            return null;
        }    
        return _context.Attendances
        .Where(a => a.Employee != null && a.Employee.Name == name)
        .OrderBy(a =>a.CreatedAt)
        .ToList();
    }

    public bool DeleteByID(int id)
    {
        var attendance = _context.Attendances.Find(id);
        if (attendance == null)
        {
            return false;
        }
        _context.Attendances.Remove(attendance);
        _context.SaveChanges();
        return true;
    }
}