import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { useTheme } from "../context/ThemeContext";

function isValidIsraeliID(id) {
  const s = String(id || "").replace(/\D/g, "");
  if (s.length !== 9) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let num = Number(s[i]) * ((i % 2) + 1);
    if (num > 9) num -= 9;
    sum += num;
  }
  return sum % 10 === 0;
}

function isValidEmail(email) {
  const e = String(email || "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
}

function isStrongPassword(pw) {
  const p = String(pw || "");
  return (
    p.length >= 10 &&
    /[A-Z]/.test(p) &&
    /[a-z]/.test(p) &&
    /\d/.test(p) &&
    /[^A-Za-z0-9]/.test(p)
  );
}

function isPhoneIL(phone) {
  const p = String(phone || "").replace(/\D/g, "");
  return p.length === 10 && p.startsWith("05");
}

function ageFromDate(yyyyMmDd) {
  if (!yyyyMmDd) return 0;
  const d = new Date(yyyyMmDd);
  if (Number.isNaN(d.getTime())) return 0;

  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age;
}

export default function Register() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    fullName: "",
    email: "",
    birthDate: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const [msg, setMsg] = useState({ type: "", text: "" });

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function validate() {
    if (!isValidIsraeliID(form.id)) return "Invalid ID (9 digits).";
    if (!form.fullName.trim()) return "Full name is required.";
    if (!isValidEmail(form.email)) return "Invalid email address.";
    if (ageFromDate(form.birthDate) < 21) return "You must be 21+ years old.";
    if (!isPhoneIL(form.phone)) return "Invalid phone number (05 + 8 digits).";
    if (!isStrongPassword(form.password))
      return "Password: 10+ chars, upper/lowercase, number, and symbol.";
    if (form.password !== form.confirm) return "Password confirmation does not match.";
    return "";
  }

  function handleSubmit(e) {
    e.preventDefault();

    const err = validate();
    if (err) {
      setMsg({ type: "error", text: `❌ ${err}` });
      return;
    }

    // Demo storage (no backend)
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: String(form.id).replace(/\D/g, ""),
        fullName: form.fullName.trim(),
        email: String(form.email).trim().toLowerCase(),
        birthDate: form.birthDate,
        phone: String(form.phone).replace(/\D/g, ""),
        password: form.password,
      })
    );

    setMsg({ type: "success", text: "✅ Registered successfully. Redirecting to login..." });
    setTimeout(() => navigate("/login"), 900);
  }

  return (
    <div className="authPage">
      <div className="authTopRight">
        <button type="button" className="themeBtn" onClick={toggleTheme} title={theme === "dark" ? "Switch to Day" : "Switch to Night"}>
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
      <div className="authFrame">
        <div className="authContent">
          <div className="authCard">
            <h1 className="authTitle">Create Account</h1>
            <p className="authSub">Fill in the form to create your account.</p>

            <form onSubmit={handleSubmit}>
              <div className="inputBox">
                <label>ID</label>
                <input name="id" value={form.id} onChange={onChange} placeholder="9 digits" />
              </div>

              <div className="inputBox">
                <label>Full name</label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={onChange}
                  placeholder="Your name"
                />
              </div>

              <div className="inputBox">
                <label>Email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="example@gmail.com"
                  autoComplete="email"
                />
              </div>

              <div className="row2">
                <div className="inputBox">
                  <label>Birth date</label>
                  <input
                    type="date"
                    name="birthDate"
                    value={form.birthDate}
                    onChange={onChange}
                  />
                </div>

                <div className="inputBox">
                  <label>Phone</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="05xxxxxxxx"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="row2">
                <div className="inputBox">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={onChange}
                    placeholder="Strong password"
                    autoComplete="new-password"
                  />
                </div>

                <div className="inputBox">
                  <label>Confirm password</label>
                  <input
                    type="password"
                    name="confirm"
                    value={form.confirm}
                    onChange={onChange}
                    placeholder="Repeat password"
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <button className="authBtn" type="submit">Register</button>

              {msg.text && (
                <div className={`msg ${msg.type}`} style={{ marginTop: 12 }}>
                  {msg.text}
                </div>
              )}

              <p className="belowText">
                Already have an account? <Link to="/login">Login</Link>
              </p>

            <div className="authArrows">
              <button className="authArrowBtn left" type="button" onClick={() => navigate("/login")}>
                ⬅ Login | כניסה לחשבון
              </button>

              <button className="authArrowBtn right" type="button" onClick={() => navigate("/register")}>
                Register | יצירת חשבון ➡
              </button>
            </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}