import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Me.css";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function safeParse(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

export default function Me() {
  const navigate = useNavigate();
  const { logout, login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [user, setUser] = useState(() => safeParse("user"));
  const [edit, setEdit] = useState(false);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState(() => ({
    id: user?.id || "",
    fullName: user?.fullName || "",
    email: user?.email || "",
    birthDate: user?.birthDate || "",
    phone: user?.phone || "",
    password: user?.password || "",
  }));

  useEffect(() => {
    const u = safeParse("user");
    setUser(u);
    if (u) {
      setForm({
        id: u.id || "",
        fullName: u.fullName || "",
        email: u.email || "",
        birthDate: u.birthDate || "",
        phone: u.phone || "",
        password: u.password || "",
      });
    }
  }, []);

  const avatarLetter = (form.fullName || "M").trim().charAt(0).toUpperCase();

  const fields = useMemo(() => [
    { key: "fullName", label: "Full Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "birthDate", label: "Birth Date" },
    { key: "id", label: "ID" },
  ], []);

  function onChange(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
    setMsg("");
  }

  function validate() {
    const name = String(form.fullName || "").trim();
    const email = String(form.email || "").trim().toLowerCase();
    if (!name) return "Full Name is required";
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Email is not valid";
    return "";
  }

  function handleSave() {
    const err = validate();
    if (err) return setMsg("❌ " + err);

    const next = {
      ...(user || {}),
      id: String(form.id || "").replace(/\D/g, ""),
      fullName: String(form.fullName || "").trim(),
      email: String(form.email || "").trim().toLowerCase(),
      birthDate: form.birthDate || "",
      phone: String(form.phone || "").replace(/\D/g, ""),
      password: user?.password || form.password || "",
    };

    localStorage.setItem("user", JSON.stringify(next));
    setUser(next);
    setEdit(false);
    setMsg("✅ Saved");

    // keep auth session aligned
    login(next.email);
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className={`mePage ${theme}`}>
      <div className="meCard glass">
        <div className="meTop">
          <button type="button" className="meThemeBtn" onClick={toggleTheme}>
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        <div className="meAvatar">{avatarLetter}</div>
        <div className="meTitle">Me</div>
        <div className="meSubtitle">{form.fullName || "Your profile"}</div>

        {msg && <div className={`meMsg ${msg.startsWith("✅") ? "ok" : "err"}`}>{msg}</div>}

        {!user && (
          <div className="meEmpty">
            <div>No profile data found.</div>
            <button className="meBtn primary" onClick={() => navigate("/register")}>
              Go to Register
            </button>
          </div>
        )}

        {user && (
          <div className="meGrid">
            {fields.map((f) => (
              <div key={f.key} className="meField">
                <label>{f.label}</label>
                <input
                  className="meInput"
                  value={form[f.key] || ""}
                  onChange={(e) => onChange(f.key, e.target.value)}
                  disabled={!edit || f.key === "id"}
                  placeholder={f.label}
                />
              </div>
            ))}
          </div>
        )}

        <div className="meActions">
          {!edit ? (
            <button className="meBtn" onClick={() => setEdit(true)}>Edit</button>
          ) : (
            <>
              <button className="meBtn primary" onClick={handleSave}>Save</button>
              <button className="meBtn" onClick={() => { setEdit(false); setMsg(""); }}>Cancel</button>
            </>
          )}
          <button className="meBtn danger" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
}
