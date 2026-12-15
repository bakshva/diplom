import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Login.css";

function Login(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLogin = async (event) => {
    try {
      event.preventDefault();
      setLoading(true);

      if (email.trim() === "" || password.trim() === "") {
        setError("Email или пароль пусты");
        return;
      }

      const response = await fetch(`/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });
      if (!response.ok) throw new Error("Ошибка входа");
      const token = await response.json();
      localStorage.setItem("token", token.token);
      props.onLogin(token.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <h1 className="header">Вход</h1>
      <form onSubmit={fetchLogin} className="form-login">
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
        <button type="submit">Войти</button>
      </form>
      {loading && <p>Загрузка...</p>}
      {error && <div className="error-message">Ошибка: {error}</div>}
      <p className="auth2-switch">
        Нет акканта?{" "}
        <button type="button" onClick={props.onGoToRegister}>
          Зарегистрироваться
        </button>
      </p>
    </div>
  );
}

export default Login;
