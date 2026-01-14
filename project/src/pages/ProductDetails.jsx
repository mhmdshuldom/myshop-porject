import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/Store.css";
import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();

  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr("");

    getProduct(id)
      .then((data) => {
        if (!alive) return;
        setP(data);
      })
      .catch(() => {
        if (!alive) return;
        setErr("Failed to load product.");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="storePage">
        <div className="glassPanel">
          <p className="muted">Loading...</p>
        </div>
      </div>
    );
  }

  if (err || !p) {
    return (
      <div className="storePage">
        <div className="glassPanel">
          <p className="muted">{err || "Product not found."}</p>
          <button className="btn" onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    );
  }

  const imgSrc = p.image || (Array.isArray(p.images) ? p.images[0] : "");

  function handleAdd() {
    addToCart(p);
    setToast("Added to cart.");
    window.clearTimeout(handleAdd._t);
    handleAdd._t = window.setTimeout(() => setToast(""), 1200);
  }

  return (
    <div className="storePage">
      <div className="storeHeader">
        <div>
          <h1 className="storeTitle">Product Details</h1>
          <p className="storeSub">#{p.id}</p>
        </div>

        <div className="topActions">
          <button className="btn" onClick={() => navigate(-1)}>🔙 Back</button>
          <button className="btn" onClick={() => navigate("/products")}>🛒 Products</button>
          <button className="btn" onClick={() => navigate("/cart")}>🧺 Cart</button>
        </div>
      </div>

      <div className="glassPanel">
        {toast && <p className="muted" style={{ marginTop: 0 }}>{toast}</p>}
        <div className="detailsLayout">
          <img className="detailsImg" src={imgSrc} alt={p.title} />

          <div>
            <h2 className="cardTitle" style={{ fontSize: 22 }}>{p.title}</h2>
            <p className="muted" style={{ marginTop: 6 }}>{p.description}</p>
            <div className="price" style={{ fontSize: 22, marginTop: 12 }}>
              ${Number(p.price).toFixed(2)}
            </div>

            <div className="priceRow" style={{ marginTop: 14 }}>
              <button className="btn btnPrimary" onClick={handleAdd}>
                Add to Cart
              </button>
              <button className="btn" onClick={() => navigate("/categories")}>
                Categories
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
