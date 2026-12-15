import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import "./styles/MainMenu.css";
import EmployeesList from "./EmployeesList";
import AttedanceList from "./AttedanceList";
import EmployeeStats from "./EmployeeStats";

function MainMenu(props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState("employees");
  const [selectedID, setSelectedID] = useState(null);

  return (
    <>
      <div>
        <button className="button-page" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={24} />
        </button>
      </div>
      <div>
        <button className="button-logout" onClick={props.onLogout}>
          Выйти
        </button>
      </div>
      <div className={`panel ${menuOpen ? "open" : ""}`}>
        <button
          onClick={() => {
            setPage("employees");
            setMenuOpen(false);
          }}
        >
          Журнал сотрудников
        </button>
        <button
          onClick={() => {
            setPage("journal");
            setMenuOpen(false);
          }}
        >
          Список отметок
        </button>
        <button
          onClick={() => {
            setPage("stats");
            setMenuOpen(false);
          }}
        >
          Журнал сотрудника
        </button>
      </div>
      <div className="page-content">
        {page === "employees" && (
          <EmployeesList
            onSelect={(id) => {
              setSelectedID(id);
              setPage("stats");
            }}
          />
        )}
        {page === "journal" && <AttedanceList />}
        {page === "stats" && (
          <EmployeeStats
            key={selectedID ?? "empty"}
            selectedID={selectedID}
            token={props.token}
            employeeID={props.employeeID}
            role={props.role}
          />
        )}
      </div>
    </>
  );
}

export default MainMenu;
