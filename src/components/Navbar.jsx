import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const { count, clearCart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { isAuthed, logout } = useAuth();

  // Only show navbar after login (per your rules)
  if (!isAuthed) return null;

  function handleLogout() {
    logout();
    clearCart();
    navigate("/login", { replace: true });
  }

  return (
    <nav className="navbar">
      <div className="navLeft">
        <NavLink to="/categories">🛒 Products</NavLink>
        <NavLink to="/me">👤 Me</NavLink>
        <NavLink to="/cart">🧺 Cart {count > 0 && `(${count})`}</NavLink>
      </div>

      <div className="navRight">
        <button
          type="button"
          className="themeToggleBtn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to Light" : "Switch to Dark"}
        >
          <span className="themeIcon" aria-hidden="true">{theme === "dark" ? "🌙" : "☀️"}</span>
          <span className="themeLabel">{theme === "dark" ? "Dark" : "Light"}</span>
          <span className="themeKnob" aria-hidden="true" />
        </button>

        <button type="button" className="linkBtn logoutBtn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
