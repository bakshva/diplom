import { useState, useEffect } from "react";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import MainMenu from "./MainMenu.jsx";
import "./styles/App.css";

function App() {
  const [showRegister, setShowRegister] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [employeeID, setEmployeeID] = useState(null);
  const [role, setRole] = useState("");
  const isLoggedIn = Boolean(token);

  const parsetok = (tok) => {
    const payload = JSON.parse(atob(tok.split(".")[1]));
    setToken(tok);
    setEmployeeID(Number(payload.employeeId));
    setRole(payload.role);
  };

  const logout = () =>{
    localStorage.removeItem('token');
    setToken(null);
    setEmployeeID(null);
    setRole("");
  }
  var content;

  if (isLoggedIn) {
    content = <MainMenu token={token} employeeID={employeeID} role={role} onLogout={logout}/>;
  } else if (showRegister) {
    content = <Register onGoToLogin={() => setShowRegister(false)} />;
  } else {
    content = (
      <Login onGoToRegister={() => setShowRegister(true)} onLogin={parsetok} />
    );
  }

  return content;
}

export default App;
