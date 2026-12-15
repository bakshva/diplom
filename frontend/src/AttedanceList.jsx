import { useState, useEffect } from "react";
import "./styles/AttedanceList.css";

function AttedanceList() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilter, setShowfilter] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");


  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/Attendance");
        if (!response.ok) throw new Error("Ошибка загрузки");
        const data = await response.json();
        setAttendance(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  const visibleAttedance =selectedDate? attendance.filter(a => {
    const attedanceDate = a.createdAt.slice(0,10);
    return attedanceDate === selectedDate

  }): attendance;

  return (
    <>
      <h1 className="header">Список отметок</h1>
      <div className="filter">
        <button className="filter-main-button" onClick={() => setShowfilter(!showFilter)}>Фильтровать по дате</button>
        {showFilter &&
        <div className="input-date">
          <label>Выберите дату: </label>
          <input type="date" value={selectedDate} onChange={(a) => setSelectedDate(a.target.value)}/>
        </div>
        }
        </div>
      <table className="attendance-table">
        <thead>
          <tr>
            <th>ID Сотрудника</th>
            <th>Сотрудник</th>
            <th>Отдел</th>
            <th>Время отметки</th>
          </tr>
        </thead>
        <tbody>
          {visibleAttedance.map((a) => (
            <tr key={a.id}>
              <td>{a.employeeID}</td>
              <td>{a.employee?.name}</td>
              <td>{a.employee?.departament}</td>
              <td>{new Date(a.createdAt).toLocaleString('ru-Ru')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default AttedanceList;
