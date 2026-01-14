import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Me.css";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

export default function Me() {
  const navigate = useNavigate();
  const { logout, login } = useAuth();
  const { toggleTheme } = useTheme();

  const [user, setUser] = useState(() => loadUser());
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
    const u = loadUser();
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

  const avatarLetter = (form.fullName || user?.email || "M").trim().charAt(0).toUpperCase();

  const fields = useMemo(
    () => [
      { key: "fullName", label: "Full Name" },
      { key: "email", label: "Email" },
      { key: "birthDate", label: "Birth Date" },
      { key: "phone", label: "Phone" },
      { key: "id", label: "ID" },
    ],
    []
  );

  function onChange(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
    setMsg("");
  }

  function validate() {
    const email = String(form.email || "").trim().toLowerCase();
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Email is not valid";
    const name = String(form.fullName || "").trim();
    if (!name) return "Full Name is required";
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

    try {
      localStorage.setItem("user", JSON.stringify(next));
    } catch {
      // ignore
    }

    setUser(next);
    setEdit(false);
    setMsg("✅ Saved");
    login(next.email);
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="mePage">
      <div className="meCard meGlass">
        <div className="meTop">
          <button type="button" className="meTinyBtn" onClick={toggleTheme}>
            Day/Night
          </button>
        </div>

        <div className="meAvatar" aria-hidden="true">
          {avatarLetter}
        </div>
        <div className="meTitle">Me</div>

        {msg && <div className={`meMsg ${msg.startsWith("✅") ? "ok" : "err"}`}>{msg}</div>}

        {!user ? (
          <div className="meEmpty">
            <div>No profile data found.</div>
            <button type="button" className="meBtn primary" onClick={() => navigate("/register")}>
              Go to Register
            </button>
          </div>
        ) : (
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

        {user && (
          <div className="meActions">
            {!edit ? (
              <button type="button" className="meBtn" onClick={() => setEdit(true)}>
                Edit
              </button>
            ) : (
              <>
                <button type="button" className="meBtn primary" onClick={handleSave}>
                  Save
                </button>
                <button
                  type="button"
                  className="meBtn"
                  onClick={() => {
                    setEdit(false);
                    setMsg("");
                    const u = loadUser();
                    setForm({
                      id: u?.id || "",
                      fullName: u?.fullName || "",
                      email: u?.email || "",
                      birthDate: u?.birthDate || "",
                      phone: u?.phone || "",
                      password: u?.password || "",
                    });
                  }}
                >
                  Cancel
                </button>
              </>
            )}

            <button type="button" className="meBtn danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
