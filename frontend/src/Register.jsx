import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Register.css";


function Register(props) {
  const [email, setEmail] = useState("");
  const [employeeID, setEmployeeID] = useState(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRegister = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      if (email.trim() === "" || password.trim() === "" || employeeID === 0) {
        setError("Email, пароль или ID сотрудника пусты");
        return;
      }

      const response = await fetch(`/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
          employeeID: employeeID,
        }),
      });
      if (!response.ok) throw new Error("Ошибка регистрации");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handle = (e) => {
    const val = e.target.value;

    if (val === "") {
      setEmployeeID(null);
      setError("Пустой ID сотрудника");
      return;
    }

    const integ = Number(val);

    if (!Number.isNaN(integ) && !val.includes(" ")) {
      setEmployeeID(integ);
    }
  };

  return (
    <div className="register-page">
      <h1 className="header">Регистрации</h1>
      <form onSubmit={fetchRegister} className="form-register">
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(em) => setEmail(em.target.value)}
        />
        <input
          type="password"
          placeholder="пароль"
          value={password}
          onChange={(pass) => setPassword(pass.target.value)}
        />
        <input
          type="text"
          placeholder="ID сотрудника"
          value={employeeID ?? ""}
          onChange={handle}
        />
        <button type="submit">Зарегистрироваться</button>
      </form>
      {loading && <p>Загрузка...</p>}
      {error && <div className="error-message">Ошибка: {error}</div>}
      <p className="auth-switch">
        Есть аккаунт?{" "}
        <button type="button" onClick={props.onGoToLogin}>
          Войти
        </button>
      </p>
    </div>
  );
}

export default Register;
