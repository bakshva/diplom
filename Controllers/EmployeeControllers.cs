using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]

public class EmployeeController : ControllerBase
{
    private readonly EmployeeService _service;

    public EmployeeController(EmployeeService service)
    {
        _service = service;
    }

    [HttpGet]
    public List<Employee> GetAll()
    {
        return _service.GetAll();
    }

    [HttpGet("{id:int}")]
    public ActionResult<Employee> GetById(int id)
    {
        var employee = _service.GetById(id);
        if (employee == null)
        {
            return NotFound();
        }
        return employee;
    }

    [HttpPost]
    [Authorize(Roles = "admin")]
    public Employee Create(string name, DepartamentName departament)
    {
        return _service.Create(name, departament);
    }

    [HttpGet("{name}")]
    public ActionResult<Employee> GetByName(string name)
    {
        var employee = _service.GetByName(name);
        if (employee == null)
        {
            return NotFound();
        }
        return employee;
    }

    [HttpPut("{name}")]
    [Authorize(Roles ="admin")]
    public ActionResult<Employee> UpdateByName(string name, DepartamentName depatment)
    {
        var employee = _service.UpdateByName(name, depatment);
        if (employee == false)
        {
            return NotFound();
        }
        return Ok();
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles ="admin")]
    public ActionResult<Employee> UpdateByID(int id, [FromQuery] DepartamentName depatment)
    {
        var employee = _service.UpdateById(id, depatment);
        if (employee == false)
        {
            return NotFound();
        }
        return Ok();
    }


    [HttpDelete("delete/{name}")]
    [Authorize(Roles ="admin")]
    public ActionResult<Employee> DeleteByName(string name)
    {
        var employee = _service.DeleteByName(name);
        if (employee == false)
        {
            return NotFound();
        }
        return Ok();
    }

    [HttpDelete("delete/{id:int}")]
    [Authorize(Roles = "admin")]
    public ActionResult<Employee> DeleteByID(int id)
    {
        var employee = _service.DeleteById(id);
        if (employee == false)
        {
            return NotFound();
        }
        return Ok();
    }

}