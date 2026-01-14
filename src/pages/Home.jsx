import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/Home.css";

export default function Home() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="home-container">
      <button type="button" className="homeThemeBtn themeToggleBtn" onClick={toggleTheme} aria-label="Toggle theme">
        <span className="themeIcon" aria-hidden="true">{theme === "dark" ? "🌙" : "☀️"}</span>
        <span className="themeLabel">{theme === "dark" ? "Dark" : "Light"}</span>
        <span className="themeKnob" aria-hidden="true" />
      </button>
      <div className="home-content">
        <h1>Welcome to my store</h1>
        <p>Please choose an option | אפשר לבחור איזי אופציה צריך</p>
      </div>

      <div className="home-arrows">
        <button
          className="arrow left"
          onClick={() => navigate("/login")}
        >
          ⬅ Login | כניסה לחשבון
        </button>

        <button
          className="arrow right"
          onClick={() => navigate("/register")}
        >
          Register | יצירת חשבון ➡
        </button>
      </div>
    </div>
  );
}
