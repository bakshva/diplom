using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class AttendanceController : ControllerBase
{
    private readonly AttendanceService _service;
    public AttendanceController(AttendanceService service)
    {
        _service=service;
    }

    [HttpGet]
    public List<Attendance> GetAll()
    {
       return _service.Getall(); 
    }

    [HttpGet("{id:int}")]
    public ActionResult<List<Attendance>> GetByEmployeeId(int id)
    {
        var employee = _service.GetByEmployeeId(id);
        if (employee == null)
        {
            return NotFound();
        }
        return employee;
    }

    [HttpPost]
    [Authorize]
    public Attendance CreateByEmployeeID(int id)
    {
        return _service.CreateByEmployeeID(id);
    }

    [HttpGet("{name}")]
    public ActionResult<List<Attendance>> GetByEmployeeName(string name)
    {
        var employee = _service.GetByEmployeeName(name);
        if (employee == null)
        {
            return NotFound();
        }
        return employee;
    }

    [HttpDelete("delete/{id:int}")]
    [Authorize(Roles ="admin")]
    public ActionResult<Attendance> DeleteByID(int id)
    {
        var attendance = _service.DeleteByID(id);
        if (attendance == false)
        {
            return NotFound();
        }
        return Ok();
    }
}