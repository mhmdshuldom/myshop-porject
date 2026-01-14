import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ p }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  if (!p) return null;

  const imgSrc = p.image || (Array.isArray(p.images) ? p.images[0] : "");

  return (
    <div className="card">
      <img
        src={imgSrc}
        alt={p.title}
        className="productImg"
        style={{ cursor: "pointer" }}
        onClick={() => navigate(`/products/${p.id}`)}
      />

      <div className="cardBody">
        <h3
          className="cardTitle"
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/products/${p.id}`)}
          title="Open details"
        >
          {p.title}
        </h3>

        <span className="price">${Number(p.price || 0).toFixed(2)}</span>

        <div className="priceRow">
          <button className="btn" onClick={() => addToCart(p)} type="button">
            Add to Cart
          </button>
          <button
            className="btn btnPrimary"
            onClick={() => navigate(`/products/${p.id}`)}
            type="button"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
