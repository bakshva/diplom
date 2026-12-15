import { useState, useEffect } from "react";
import "./styles/EmployeeList.css";

function EmployeesList({onSelect}) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilter, setShowfilter] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("");


  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/employee");
        if (!response.ok) throw new Error("Ошибка загрузки");
        const data = await response.json();
        setEmployees(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  const visibleEmployees =selectedDepartment? employees.filter(e => e.departament === selectedDepartment): employees;

  return (
    <>
      <h1 className="header">Список сотрудников</h1>
      <div className="filter">
      <button className="filter-main-button" onClick={() => setShowfilter(!showFilter)}>Фильтровать по отделу</button>

      {showFilter && (
        <div className="filter-menu">
            <button onClick={()=>{setSelectedDepartment('IT');setShowfilter(false)}}>IT</button>
            <button onClick={()=>{setSelectedDepartment('counting');setShowfilter(false)}}>counting</button>
            <button onClick={()=>{setSelectedDepartment('');setShowfilter(false)}}>все отделы</button>
        </div>
            )} 
        </div>
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Сотрудник</th>
            <th>Отдел</th>
          </tr>
        </thead>
        <tbody>
          {visibleEmployees.map((e) => (
            <tr key={e.employeeID} onClick={() =>onSelect(e.employeeID)} className="clickable-row">
              <td>{e.employeeID}</td>
              <td>{e.name}</td>
              <td>{e.departament}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default EmployeesList;
