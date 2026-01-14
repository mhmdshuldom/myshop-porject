import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthed } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [isActive, setIsActive] = useState(false);
  const [blockStyles, setBlockStyles] = useState([]);

  const palettes = {
    dark: {
      base: ["#00FF5A", "#00D1FF", "#8A5CFF", "#FF2D8D", "#FFD500"],
      active: ["#35FF7A", "#2DE2FF", "#B07CFF", "#FF5AA8", "#FFE24A"],
    },
    light: {
      base: ["#2FDC8F", "#2AA8FF", "#8A7DFF", "#FF6FB1", "#FFD36B"],
      active: ["#18F2A2", "#3CC0FF", "#A79BFF", "#FF86C0", "#FFE08C"],
    },
  };

  function makeStyle(hex) {
    return {
      "--blk": rgbaHex(hex, 0.92),
      "--blkGlow1": rgbaHex(hex, 0.70),
      "--blkGlow2": rgbaHex(hex, 0.32),
    };
  }

  function rgbaHex(hex, a) {
    const h = hex.replace("#", "");
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function regenerateBlockStyles() {
    const p = palettes[theme === "dark" ? "dark" : "light"];
    const pool = isActive ? p.active : p.base;

    const styles = Array.from({ length: 12 }).map(() => {
      const hex = pool[Math.floor(Math.random() * pool.length)];
      return makeStyle(hex);
    });

    setBlockStyles(styles);
  }


  const pageRef = useRef(null);

  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [loadingBtn, setLoadingBtn] = useState(false);
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  // Random colors: change every X seconds. On hover/focus -> faster + brighter palette
  useEffect(() => {
    regenerateBlockStyles();
    const ms = isActive ? 1200 : 2200;
    const id = setInterval(regenerateBlockStyles, ms);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, isActive]);

  // Mouse-follow effect (subtle) - no impact on layout
  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0..1
      const y = (e.clientY - rect.top) / rect.height; // 0..1

      // normalize to -1..1 so CSS can use it for transforms
      const px = (x - 0.5) * 2;
      const py = (y - 0.5) * 2;

      el.style.setProperty("--px", px.toFixed(4));
      el.style.setProperty("--py", py.toFixed(4));
    };

    // initialize center
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    if (isAuthed) {
      const to = location.state?.from || "/categories";
      navigate(to, { replace: true });
    }
  }, [isAuthed, location.state, navigate]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    const email = String(form.email || "").trim();
    const pw = String(form.password || "");

    if (!email || !pw) {
      setMsg({ type: "err", text: "Please fill email and password." });
      return;
    }

    setLoadingBtn(true);
    // Demo login: any non-empty password is accepted
    await new Promise((r) => setTimeout(r, 350));
    login(email);
    setMsg({ type: "ok", text: "Logged in successfully. Redirecting..." });
    setLoadingBtn(false);
  }

  return (
    <div className="neonLoginPage" ref={pageRef}>
      <div className="neonGrid" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`neonBlock b${i + 1}`}
            style={blockStyles[i]}
          />
        ))}
      </div>

      <div className="neonTopRight">
        <button
          type="button"
          className="neonThemeBtn"
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to Day" : "Switch to Night"}
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>

      <div className={`neonCard${isActive ? " isActive" : ""}`}
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
      >
        <h2 className="neonTitle">SIGN IN</h2>

        {msg.text && (
          <div className={msg.type === "ok" ? "neonMsgOk" : "neonMsgErr"}>{msg.text}</div>
        )}

        <form className="neonForm" onSubmit={onSubmit}
          onFocusCapture={() => setIsActive(true)}
          onBlurCapture={() => setIsActive(false)}
        >
          <input
            ref={emailRef}
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            placeholder="Username / Email"
            autoComplete="email"
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            placeholder="Password"
            autoComplete="current-password"
          />

          <div className="neonRow">
            <span className="neonHint">Forgot Password</span>
            <Link className="neonLink" to="/register">Signup</Link>
          </div>

          <button className="neonBtn" type="submit" disabled={loadingBtn}>
            {loadingBtn ? "Logging in..." : "Login"}
          </button>

          <div className="neonArrows">
            <button className="neonArrow left" type="button" onClick={() => navigate("/login")}>
              ⬅ Login | כניסה לחשבון
            </button>
            <button className="neonArrow right" type="button" onClick={() => navigate("/register")}>
              Register | יצירת חשבון ➡
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
