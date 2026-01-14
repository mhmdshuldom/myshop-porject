import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css";
import { getCategories } from "../services/api";

export default function Categories() {
  const navigate = useNavigate();
  const [cats, setCats] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    getCategories()
      .then(setCats)
      .catch(() => setErr("Failed to load categories."));
  }, []);

  return (
    <div className="storePage">
      <div className="storeHeader">
        <div>
          <h1 className="storeTitle">Categories</h1>
          <p className="storeSub">Pick a category to browse products.</p>
        </div>

        <div className="topActions">
          <button className="btn" onClick={() => navigate(-1)}>🔙 Back</button>
          <button className="btn btnPrimary" onClick={() => navigate("/")}>🏠 Home</button>
        </div>
      </div>

      <div className="glassPanel">
        {err && <p className="muted">{err}</p>}

        <div className="catGrid">
          {cats.map((c) => (
            <button
              key={c}
              className="catCard"
              onClick={() => navigate(`/products?cat=${encodeURIComponent(c)}`)}
              type="button"
            >
              <div className="catOverlay" />
              <div className="catTop">
                <span className="catPill">📦 {c}</span>
                <span className="catArrow">→</span>
              </div>
              <div className="catBottom">
                <h3 className="catTitle">{c}</h3>
                <p className="catDesc">Open to view products</p>
                <div className="catActionRow">
                  <span className="catHint">Tap to explore</span>
                  <span className="catActionBtn">Open</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
