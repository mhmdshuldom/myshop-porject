import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "../styles/Store.css";
import { getProducts, getProductsByCategory } from "../services/api";
import { useCart } from "../context/CartContext";

export default function Products() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");

  const cat = searchParams.get("cat") || "All";

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr("");

    const load = async () => {
      try {
        const data =
          cat && cat !== "All"
            ? await getProductsByCategory(cat)
            : await getProducts();

        if (!alive) return;
        setProducts(data);
      } catch {
        if (!alive) return;
        setErr("Failed to load products from API.");
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    };

    load();
    return () => {
      alive = false;
    };
  }, [cat]);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return products.filter((p) => {
      const title = String(p.title || "").toLowerCase();
      const matchesQ = qq ? title.includes(qq) : true;
      const matchesPrice = maxPrice ? Number(p.price) <= Number(maxPrice) : true;
      return matchesQ && matchesPrice;
    });
  }, [products, q, maxPrice]);

  function handleAdd(p) {
    addToCart(p);
    setToast("Added to cart.");
    window.clearTimeout(handleAdd._t);
    handleAdd._t = window.setTimeout(() => setToast(""), 1200);
  }

  return (
    <div className="storePage">
      <div className="storeHeader">
        <div>
          <h1 className="storeTitle">Products</h1>
          <p className="storeSub">
            {cat === "All" ? "All products" : `Category: ${cat}`}
          </p>
        </div>

        <div className="topActions">
          <button className="btn" onClick={() => navigate(-1)}>🔙 Back</button>
          <button className="btn" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="btn btnPrimary" onClick={() => navigate("/categories")}>📦 Categories</button>
          <button className="btn" onClick={() => navigate("/cart")}>🧺 Cart</button>
        </div>
      </div>

      <div className="glassPanel">
        {toast && <p className="muted" style={{ marginTop: 0 }}>{toast}</p>}
        <div className="filtersBar">
          <div className="inputBox" style={{ margin: 0 }}>
            <label>Search</label>
            <input className="input" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>

          <div className="inputBox" style={{ margin: 0 }}>
            <label>Max Price</label>
            <input
              className="input"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <button className="btn" onClick={() => { setQ(""); setMaxPrice(""); }}>
            Reset
          </button>
        </div>

        {loading && <p className="muted">Loading products...</p>}
        {err && <p className="muted">{err}</p>}

        {!loading && !err && (
          <div className="grid">
            {filtered.map((p) => {
              const imgSrc = p.image || (Array.isArray(p.images) ? p.images[0] : "");
              return (
                <div key={p.id} className="card">
                  <img
                    src={imgSrc}
                    className="productImg"
                    alt={p.title}
                    onClick={() => navigate(`/products/${p.id}`)}
                    style={{ cursor: "pointer" }}
                  />

                  <div className="cardBody">
                    <h3
                      className="cardTitle"
                      onClick={() => navigate(`/products/${p.id}`)}
                      style={{ cursor: "pointer" }}
                      title="Open details"
                    >
                      {p.title}
                    </h3>
                    <span className="price">${Number(p.price).toFixed(2)}</span>

                    <div className="priceRow">
                      <button className="btn" onClick={() => handleAdd(p)} type="button">Add to Cart</button>
                      <button className="btn btnPrimary" onClick={() => navigate(`/products/${p.id}`)}>
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {filtered.length === 0 && <p className="muted">No products match your filters.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
