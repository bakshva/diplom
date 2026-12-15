using System.ComponentModel.DataAnnotations;
public class UserAns
{
    public int ID{get; set;}
    public string Email{get; set;} ="";
    public int EmployeeID{get; set;}

    public UserRole Role{get; set;}

}

public class UserReq
{
    public string Email{get; set;} = "";
    [Required]
    [MinLength(8)]
    public string Password{get; set;} ="";
    public int EmployeeID{get; set;}
}

public class UserLog
{
    public string Email{get; set;} ="";
    public string Password{get; set;} = "";
}