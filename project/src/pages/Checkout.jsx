import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Store.css";

function luhnCheck(num) {
  const s = String(num).replace(/\s+/g, "");
  if (!/^\d{12,19}$/.test(s)) return false;
  let sum = 0, dbl = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = Number(s[i]);
    if (dbl) { d *= 2; if (d > 9) d -= 9; }
    sum += d; dbl = !dbl;
  }
  return sum % 10 === 0;
}

export default function Checkout() {
  const nav = useNavigate();
  const { items, total } = useCart();

  const [form, setForm] = useState({
    name: "",
    card: "",
    exp: "",
    cvv: "",
  });
  const [msg, setMsg] = useState("");

  const canPay = useMemo(() => items.length > 0, [items.length]);

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function validate() {
    if (!form.name.trim()) return "Card holder name is required.";
    if (!luhnCheck(form.card)) return "Invalid card number (demo).";
    if (!/^\d{2}\/\d{2}$/.test(form.exp)) return "Expiration must be MM/YY.";
    if (!/^\d{3,4}$/.test(form.cvv)) return "CVV must be 3-4 digits.";
    return "";
  }

  function handlePay(e) {
    e.preventDefault();
    const err = validate();
    if (err) return setMsg(err);

    setMsg("✅ Demo payment success (no real charge).");
    setTimeout(() => {
      nav("/products");
    }, 900);
  }

  return (
    <div className="storePage">
      <div className="storeHeader">
        <div>
          <h1 className="storeTitle">Checkout</h1>
          <p className="storeSub">Demo card form</p>
        </div>
        <div className="topActions">
          <button className="btn" onClick={() => nav("/cart")}>🧺 Cart</button>
          <button className="btn" onClick={() => nav("/")}>🏠 Home</button>
        </div>
      </div>

      <div className="glassPanel split">
        <div>
          <h3 className="cardTitle" style={{ fontSize: 20, marginTop: 0 }}>Order Summary</h3>
          <p className="muted">Items: {items.length}</p>
          <div className="kv">
            <b>Total</b> <span className="price">${Number(total).toFixed(2)}</span>
          </div>
          <p className="muted" style={{ marginTop: 10 }}>
            Do not enter real card data. This is a demo page.
          </p>
        </div>

        <div>
          <h3 className="cardTitle" style={{ fontSize: 20, marginTop: 0 }}>Card Details</h3>
          <form onSubmit={handlePay}>
            <div className="inputBox">
              <label>Card holder</label>
              <input className="input" name="name" value={form.name} onChange={onChange} placeholder="Name" />
            </div>

            <div className="inputBox">
              <label>Card number</label>
              <input className="input" name="card" value={form.card} onChange={onChange} placeholder="Demo card number" />
            </div>

            <div className="row2">
              <div className="inputBox">
                <label>Exp (MM/YY)</label>
                <input className="input" name="exp" value={form.exp} onChange={onChange} placeholder="12/30" />
              </div>
              <div className="inputBox">
                <label>CVV</label>
                <input className="input" name="cvv" value={form.cvv} onChange={onChange} placeholder="123" />
              </div>
            </div>

            <button className="btn btnPrimary" style={{ marginTop: 14 }} disabled={!canPay}>
              Pay (Demo)
            </button>

            {msg && <p className="muted" style={{ marginTop: 10 }}>{msg}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
