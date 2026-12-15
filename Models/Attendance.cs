public class Attendance
{
    private int _id;
    private DateTimeOffset _createdAt;
    
    public int ID{get {return _id;} set {_id = value;}}

    public DateTimeOffset CreatedAt
    {
        get{ return _createdAt;}
        private set
        {
            _createdAt = value;
        }
    }

    public int EmployeeID{get; private set;} //внешний ключ
    public Employee? Employee //навишационное свойство
    {
        get;private set;
    }

    public Attendance(int employeeID)
    {
        EmployeeID = employeeID;
       CreatedAt = DateTimeOffset.UtcNow;
    }
}
