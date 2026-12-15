import { useState, useEffect } from "react";
import "./styles/EmployeeStats.css";

function EmployeeStats(props) {
  const [employee, setEmployee] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFilter, setShowfilter] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [showFormEm, setShowFormEm] = useState(false);
  const [showFormAt, setShowFormAt] = useState(false);
  const [department, setDepartment] = useState("");
  const [attendanceId, setAttendanceId] = useState("");

  const loadEmployee = async (text) => {
    try {
      setLoading(true);
      setEmployee(null);
      setAttendance([]);
      setSelectedDate("");
      setShowfilter(false);
      setError("");
      const responseEmployee = await fetch(
        `/api/employee/${encodeURIComponent(text)}`,
      );
      if (!responseEmployee.ok) throw new Error("Сотрудник не найден");
      const data = await responseEmployee.json();
      setEmployee(data);
      const id = data.employeeID;
      const responseAttendance = await fetch(`/api/Attendance/${id}`);
      if (!responseAttendance.ok)
        throw new Error("Ошибка получения отметок сотрудника");
      const data2 = await responseAttendance.json();
      setAttendance(data2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchQuery = (event) => {
    event.preventDefault();
    if (query.trim() === "") {
      setError("Передано пустое имя или айди");
      return;
    }
    loadEmployee(query.trim());
  };

  const create = async () => {
    try {
      setError("");
      const response = await fetch(
        `/api/Attendance?id=${employee.employeeID}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${props.token}`,
          },
        },
      );
      if (!response.ok) throw new Error("Не удалось создать отметку");
      loadEmployee(employee.employeeID);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateEm = async () => {
    if (department === "") {
      setError("Выберите отдел");
      return;
    }
    try {
      setError("");
      const response = await fetch(
        `/api/Employee/${employee.employeeID}?depatment=${department}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${props.token}`,
          },
        },
      );
      if (!response.ok) throw new Error("Не удалось изменить отдел");
      loadEmployee(employee.employeeID);
      setShowFormEm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteAt = async () => {
    if (attendanceId == null) {
      setError("Не указан ID отметки");
      return;
    }
    const id = Number(attendanceId);

    if (attendanceId.trim() === "" || !Number.isInteger(id) || id <= 0) {
      setError("ID отметки должен быть положительным целым числом");
      return;
    }

    try{
      setError("");
      const response = await fetch(`/api/Attendance/delete/${id}`,
        {
        method:"DELETE",
        headers: {
            Authorization: `Bearer ${props.token}`,
          },

      },);
      if (!response.ok) throw new Error("Не удалось удалить отметку");
      loadEmployee(employee.employeeID);
    }catch(err){
      setError(err.message)
    }
  };

  useEffect(() => {
    if (props.selectedID !== null) {
      setQuery(String(props.selectedID));
      loadEmployee(String(props.selectedID));
    }
  }, [props.selectedID]);

  const visibleAttedance = selectedDate
    ? attendance.filter((a) => {
        const attedanceDate = a.createdAt.slice(0, 10);
        return attedanceDate === selectedDate;
      })
    : attendance;

  return (
    <div className="stats-page">
      <h1 className="header">Журнал сотрудника</h1>
      <form onSubmit={fetchQuery} className="form-search">
        <input
          type="text"
          placeholder="Введите имя или ID сотрудника"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Найти</button>
      </form>
      {loading && <p>Загрузка...</p>}
      {error && <div className="error-message">Ошибка: {error}</div>}
      {employee && (
        <div className="stats-card">
          <div className="card-info">
            <h2>Сотрудник {employee.employeeID}</h2>
            <dl>
              <div className="row">
                <dt>Имя</dt>
                <dd>{employee.name}</dd>
              </div>
              <div className="row">
                <dt>Отдел</dt>
                <dd>{employee.departament}</dd>
              </div>
              <div className="row">
                <dt>Всего отметок</dt>
                <dd>{attendance.length}</dd>
              </div>
            </dl>
            <div className="employee-actions">
            {employee.employeeID === props.employeeID && (
              <button className="button-create" onClick={create}>
                Создать отметку
              </button>
            )}
            {props.role === "admin" && (
              <div>
                <button
                  className="button-edit"
                  onClick={() => setShowFormEm(!showFormEm)}
                >
                  Редактировать данные сотрудника
                </button>
                <button
                  className="button-delete"
                  onClick={() => setShowFormAt(!showFormAt)}
                >
                  Удалить отметку
                </button>
                {showFormEm && (
                  <div>
                    <select className="select-depart"
                      value={department}
                      onChange={(em) => setDepartment(em.target.value)}
                    >
                      <option value=""></option>
                      <option value="IT">IT</option>
                      <option value="counting">Counting</option>
                    </select>
                    <button className="button-edit" onClick={updateEm}>Сохранить</button>
                  </div>
                )}
                {showFormAt && (
                  <div>
                    <input className="input-atId"
                      type="text"
                      placeholder="Введите ID отметки"
                      value={attendanceId}
                      onChange={(a) => setAttendanceId(a.target.value)}
                    />
                    <button className="button-delete" onClick={deleteAt}>Удалить</button>
                  </div>
                )}
              </div>
            )}
            </div>
          </div>
          <div className="stats-log">
            <div className="filter2">
              <button
                className="filter2-main-button"
                onClick={() => setShowfilter(!showFilter)}
              >
                Фильтровать по дате
              </button>
              {showFilter && (
                <div className="input2-date">
                  <label>Выберите дату: </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(a) => setSelectedDate(a.target.value)}
                  />
                </div>
              )}
            </div>
            <table className="attendance2-table">
              <thead>
                <tr>
                  <th>№</th>
                  <th>ID</th>
                  <th>Время отметки</th>
                </tr>
              </thead>
              <tbody>
                {visibleAttedance.map((a, index) => (
                  <tr key={a.id || index}>
                    <td>{index + 1}</td>
                    <td>{a.id}</td>
                    <td>{new Date(a.createdAt).toLocaleString("ru-RU")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeStats;
