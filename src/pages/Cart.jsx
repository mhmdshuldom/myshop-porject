import { useNavigate } from "react-router-dom";
import "../styles/Store.css";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { items, inc, dec, removeFromCart, total } = useCart();

  return (
    <div className="storePage">
      <div className="storeHeader">
        <div>
          <h1 className="storeTitle">Cart</h1>
          <p className="storeSub">Review your items and quantities.</p>
        </div>

        <div className="topActions">
          <button className="btn" onClick={() => navigate(-1)}>🔙 Back</button>
          <button className="btn" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="btn btnPrimary" onClick={() => navigate("/products")}>🛒 Products</button>
        </div>
      </div>

      <div className="glassPanel">
        {items.length === 0 ? (
          <p className="muted">Your cart is empty.</p>
        ) : (
          <>
            <div className="cartList">
              {items.map((x) => (
                <div className="cartItem" key={x.id}>
                  <img className="cartImg" src={x.image} alt={x.title} />
                  <div className="cartInfo">
                    <h3 className="cardTitle">{x.title}</h3>
                    <p className="muted">${Number(x.price).toFixed(2)}</p>

                    <div className="cartActions">
                      <button className="btn" onClick={() => dec(x.id)}>-</button>
                      <span className="qty">{x.qty}</span>
                      <button className="btn" onClick={() => inc(x.id)}>+</button>
                      <button className="btn btnDanger" onClick={() => removeFromCart(x.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cartFooter">
              <div className="total">Total: ${Number(total).toFixed(2)}</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
