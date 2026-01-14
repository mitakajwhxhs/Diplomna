import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navBtn = ({ isActive }) => ({
  padding: "10px 12px",
  borderRadius: 999,
  border: "1px solid var(--border)",
  background: isActive ? "var(--accentSoft)" : "#fff",
  fontWeight: 900,
  textDecoration: "none",
  color: "var(--text)",
});

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link to="/" className="logo">MedLink</Link>

        <nav className="nav">
          <NavLink to="/doctors" style={navBtn}>Лекари</NavLink>
        </nav>

        <div className="nav-right">
          {!user ? (
            <>
              <NavLink to="/login" style={navBtn}>Вход</NavLink>
              <NavLink to="/register" style={navBtn}>Регистрация</NavLink>
            </>
          ) : (
            <>
              <span className="muted">{user.email}</span>
              <button className="btnSecondary" onClick={logout}>Изход</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
