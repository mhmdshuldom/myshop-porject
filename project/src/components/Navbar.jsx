import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const { count, clearCart } = useCart();
  const { toggleTheme } = useTheme();
  const { isAuthed, logout } = useAuth();

  // hide navbar completely when not logged in
  if (!isAuthed) return null;

  function handleLogout() {
    logout();
    clearCart();
    navigate("/login", { replace: true });
  }

  return (
    <nav className="navbar">
      <div className="navLeft">
        <NavLink to="/categories">Products</NavLink>
        <NavLink to="/me">Me</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
      </div>

      <div className="navRight">
        <button type="button" className="linkBtn" onClick={toggleTheme}>
          Day/Night
        </button>
        <button type="button" className="linkBtn logoutBtn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
